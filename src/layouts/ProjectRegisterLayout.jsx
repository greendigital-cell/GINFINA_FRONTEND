import { useState, useEffect, useMemo } from 'react';
import { 
  Box, 
  Button, 
  Grid, 
  Group, 
  Paper, 
  Select, 
  Table, 
  Text, 
  TextInput, 
  Title, 
  Badge, 
  ScrollArea, 
  LoadingOverlay,
  Stack
} from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { notifications } from '@mantine/notifications';

export default function ProjectRegisterLayout({ spec }) {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  // Top filter states
  const [topSearch, setTopSearch] = useState('');
  const [topStatus, setTopStatus] = useState('Active / Open');
  const [savedView, setSavedView] = useState('My Priority Work');

  // Left panel filter states
  const [leftSearch, setLeftSearch] = useState('UNICEF');
  const [leftStatus, setLeftStatus] = useState('Active');
  const [leftCountry, setLeftCountry] = useState('Papua New Guinea');

  // Fetch projects strictly from API
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    fetch('http://127.0.0.1:8001/api/projects', { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (json && json.data && Array.isArray(json.data.project_list)) {
          const list = json.data.project_list;
          setProjects(list);
          if (list.length > 0) {
            setSelectedProjectId(list[0].id);
          }
        } else {
          setProjects([]);
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          console.error('Failed to fetch projects from API:', err);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  // Filtered project list based on API data only
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const q = (topSearch || '').trim().toLowerCase();
      if (q) {
        const matchesTop = 
          (p.project_name || '').toLowerCase().includes(q) ||
          (p.project_code || '').toLowerCase().includes(q) ||
          (p.customer || '').toLowerCase().includes(q) ||
          (p.location || '').toLowerCase().includes(q) ||
          (p.manager || '').toLowerCase().includes(q);
        if (!matchesTop) return false;
      }

      // Top status filter
      if (topStatus && topStatus !== 'All' && topStatus !== 'Active / Open') {
        const pStatus = (p.engineering_status || p.project_status || '').toLowerCase();
        if (!pStatus.includes(topStatus.toLowerCase())) return false;
      }

      return true;
    });
  }, [projects, topSearch, topStatus]);

  const selectedProject = projects.find(p => p.id === selectedProjectId) || filteredProjects[0] || projects[0] || null;

  const getStatusBadgeProps = (status) => {
    const s = (status || '').toLowerCase();
    if (s.includes('active')) {
      return { bg: '#eaf5ef', color: '#007336', label: status || 'Active' };
    }
    if (s.includes('exec')) {
      return { bg: '#fff4e6', color: '#d9480f', label: status || 'Execution' };
    }
    if (s.includes('plan')) {
      return { bg: '#fff4e6', color: '#d9480f', label: status || 'Planning' };
    }
    if (s.includes('review')) {
      return { bg: '#fff9db', color: '#f08c00', label: status || 'Review' };
    }
    if (s.includes('progress')) {
      return { bg: '#e7f5ff', color: '#1971c2', label: status || 'In Progress' };
    }
    return { bg: '#f1f3f5', color: '#495057', label: status || 'Active' };
  };

  const handleOpenProject = () => {
    const targetId = selectedProject ? selectedProject.id : 1;
    navigate(`/ginfina/projects/${targetId}`);
  };

  const handleExport = () => {
    notifications.show({
      title: 'Export initiated',
      message: `Exporting ${filteredProjects.length} projects from API...`,
      color: 'green'
    });
  };

  return (
    <Box>
      {/* Top Header */}
      <Box mb="lg">
        <Title order={1} fz={{ base: 22, sm: 26 }} fw={700} c="#111827">
          Project Register
        </Title>
        <Text size="sm" c="#6b7280" mt={4}>
          Browse GPROPEL-authoritative projects available to GINFINA and enter the controlled engineering workspace for a selected project.
        </Text>
      </Box>

      {/* Top Action / Filter Bar */}
      <Box mb="lg">
        <Group justify="space-between" align="flex-end" wrap="wrap" gap="md">
          <Group align="flex-end" gap="md" style={{ flex: 1, minWidth: 300 }}>
            <Box style={{ flex: 1, minWidth: 180 }}>
              <Text size="xs" fw={600} c="#374151" mb={4}>Search</Text>
              <TextInput
                placeholder="Search records..."
                value={topSearch}
                onChange={(e) => setTopSearch(e.target.value)}
                styles={{
                  input: {
                    backgroundColor: '#ffffff',
                    borderColor: '#d1d5db',
                    height: 38,
                    borderRadius: 6
                  }
                }}
              />
            </Box>
            <Box style={{ width: 170 }}>
              <Text size="xs" fw={600} c="#374151" mb={4}>Status</Text>
              <Select
                data={['Active / Open', 'All', 'Active', 'Execution', 'Planning', 'Review']}
                value={topStatus}
                onChange={(val) => setTopStatus(val || 'Active / Open')}
                styles={{
                  input: {
                    backgroundColor: '#ffffff',
                    borderColor: '#d1d5db',
                    height: 38,
                    borderRadius: 6
                  }
                }}
              />
            </Box>
            <Box style={{ width: 190 }}>
              <Text size="xs" fw={600} c="#374151" mb={4}>Saved view</Text>
              <Select
                data={['My Priority Work', 'All Projects', 'Engineering Review']}
                value={savedView}
                onChange={(val) => setSavedView(val || 'My Priority Work')}
                styles={{
                  input: {
                    backgroundColor: '#ffffff',
                    borderColor: '#d1d5db',
                    height: 38,
                    borderRadius: 6
                  }
                }}
              />
            </Box>
          </Group>

          <Group gap="sm">
            <Button
              variant="default"
              onClick={handleExport}
              style={{
                borderColor: '#d1d5db',
                color: '#374151',
                fontWeight: 600,
                height: 38,
                borderRadius: 6,
                paddingLeft: 18,
                paddingRight: 18
              }}
            >
              Export
            </Button>
            <Button
              color="green"
              onClick={handleOpenProject}
              style={{
                backgroundColor: '#007336',
                color: '#ffffff',
                fontWeight: 600,
                height: 38,
                borderRadius: 6,
                paddingLeft: 18,
                paddingRight: 18
              }}
            >
              Open project
            </Button>
          </Group>
        </Group>
      </Box>

      {/* Main 2-Column Section */}
      <Grid gutter="md">
        {/* Left Column: Filters and controlled inputs */}
        <Grid.Col span={{ base: 12, md: 3.8, lg: 3.5 }}>
          <Paper 
            p="md" 
            style={{ 
              backgroundColor: '#ffffff', 
              border: '1px solid #e5e7eb', 
              borderRadius: 8,
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <Box>
              <Title order={4} fw={700} fz={15} c="#111827" mb="md">
                Filters and controlled inputs
              </Title>

              <Stack gap="md">
                <Box>
                  <Text size="xs" fw={600} c="#374151" mb={4}>Search</Text>
                  <TextInput
                    value={leftSearch}
                    onChange={(e) => setLeftSearch(e.target.value)}
                    styles={{
                      input: {
                        borderColor: '#d1d5db',
                        borderRadius: 6,
                        height: 38
                      }
                    }}
                  />
                  <Text size="11px" c="#9ca3af" mt={4}>
                    TextInput · Project code/title/client
                  </Text>
                </Box>

                <Box>
                  <Text size="xs" fw={600} c="#374151" mb={4}>Project status</Text>
                  <Select
                    data={['Active', 'Execution', 'Planning', 'Review', 'All']}
                    value={leftStatus}
                    onChange={(val) => setLeftStatus(val || 'Active')}
                    styles={{
                      input: {
                        borderColor: '#d1d5db',
                        borderRadius: 6,
                        height: 38
                      }
                    }}
                  />
                  <Text size="11px" c="#9ca3af" mt={4}>
                    MultiSelect · GPROPEL derived
                  </Text>
                </Box>

                <Box>
                  <Text size="xs" fw={600} c="#374151" mb={4}>Country</Text>
                  <Select
                    data={['Papua New Guinea', 'Solomon Islands', 'Vanuatu', 'Fiji']}
                    value={leftCountry}
                    onChange={(val) => setLeftCountry(val || 'Papua New Guinea')}
                    styles={{
                      input: {
                        borderColor: '#d1d5db',
                        borderRadius: 6,
                        height: 38
                      }
                    }}
                  />
                  <Text size="11px" c="#9ca3af" mt={4}>
                    Select · Controlled geography
                  </Text>
                </Box>
              </Stack>
            </Box>

            {/* Bottom Callout Notice */}
            <Box
              mt="xl"
              p="sm"
              style={{
                backgroundColor: '#f2fbf5',
                borderLeft: '4px solid #007336',
                borderRadius: '0 6px 6px 0'
              }}
            >
              <Text size="xs" c="#182b23" lh={1.5}>
                Role and object scope are applied server-side. Current project: <Text span fw={600}>{selectedProject?.project_name || 'None selected'}.</Text>
              </Text>
            </Box>
          </Paper>
        </Grid.Col>

        {/* Right Column: Project Register Table */}
        <Grid.Col span={{ base: 12, md: 8.2, lg: 8.5 }}>
          <Paper 
            p="md" 
            style={{ 
              backgroundColor: '#ffffff', 
              border: '1px solid #e5e7eb', 
              borderRadius: 8,
              position: 'relative',
              minHeight: 380,
              display: 'flex',
              flexDirection: 'column'
            }}
          >
            <LoadingOverlay visible={loading} overlayProps={{ blur: 1 }} />

            <Group justify="space-between" align="center" mb="sm">
              <Title order={4} fw={700} fz={15} c="#111827">
                Project Register
              </Title>
              <Badge 
                size="sm" 
                radius="xl"
                style={{
                  backgroundColor: '#e6fcf5',
                  color: '#0ca678',
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: 11,
                  padding: '4px 10px'
                }}
              >
                Current
              </Badge>
            </Group>

            <ScrollArea style={{ flex: 1 }}>
              <Table 
                verticalSpacing="sm" 
                horizontalSpacing="md" 
                style={{ minWidth: 600, borderCollapse: 'separate', borderSpacing: '0 2px' }}
              >
                <Table.Thead>
                  <Table.Tr style={{ borderBottom: '1px solid #e5e7eb' }}>
                    <Table.Th style={{ color: '#374151', fontSize: 13, fontWeight: 700, paddingBottom: 10 }}>Record</Table.Th>
                    <Table.Th style={{ color: '#374151', fontSize: 13, fontWeight: 700, paddingBottom: 10 }}>Location</Table.Th>
                    <Table.Th style={{ color: '#374151', fontSize: 13, fontWeight: 700, paddingBottom: 10 }}>Status</Table.Th>
                    <Table.Th style={{ color: '#374151', fontSize: 13, fontWeight: 700, paddingBottom: 10 }}>Engineering</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {filteredProjects.map((project) => {
                    const isSelected = selectedProject?.id === project.id;
                    const statusText = project.engineering_status || project.project_status || 'Active';
                    const badge = getStatusBadgeProps(statusText);

                    // Format backend engineering field (e.g. "6ewps" -> "6 EWPs")
                    let engineeringDisplay = project.engineering || '';
                    if (engineeringDisplay.toLowerCase().endsWith('ewps')) {
                      const num = engineeringDisplay.slice(0, -4);
                      engineeringDisplay = `${num} EWPs`;
                    } else if (!engineeringDisplay) {
                      engineeringDisplay = '0 EWPs';
                    }

                    return (
                      <Table.Tr 
                        key={project.id}
                        onClick={() => setSelectedProjectId(project.id)}
                        style={{
                          backgroundColor: isSelected ? '#ebfbee' : 'transparent',
                          cursor: 'pointer',
                          transition: 'background-color 150ms ease',
                          borderRadius: 4
                        }}
                      >
                        <Table.Td style={{ padding: '12px 14px' }}>
                          <Text 
                            size="sm" 
                            fw={isSelected ? 700 : 500} 
                            c={isSelected ? '#007336' : '#374151'}
                          >
                            {project.project_name}
                          </Text>
                        </Table.Td>

                        <Table.Td style={{ padding: '12px 14px' }}>
                          <Text size="xs" c="#6b7280">
                            {project.location || project.country || '-'}
                          </Text>
                        </Table.Td>

                        <Table.Td style={{ padding: '12px 14px' }}>
                          <Badge
                            size="sm"
                            radius="xl"
                            style={{
                              backgroundColor: badge.bg,
                              color: badge.color,
                              textTransform: 'none',
                              fontWeight: 600,
                              fontSize: 11,
                              padding: '2px 10px',
                              border: 'none'
                            }}
                          >
                            {badge.label}
                          </Badge>
                        </Table.Td>

                        <Table.Td style={{ padding: '12px 14px' }}>
                          <Text size="xs" c="#4b5563">
                            {engineeringDisplay}
                          </Text>
                        </Table.Td>
                      </Table.Tr>
                    );
                  })}

                  {filteredProjects.length === 0 && !loading && (
                    <Table.Tr>
                      <Table.Td colSpan={4} style={{ textAlign: 'center', padding: '30px 0' }}>
                        <Text size="sm" c="dimmed">No projects found from API.</Text>
                      </Table.Td>
                    </Table.Tr>
                  )}
                </Table.Tbody>
              </Table>
            </ScrollArea>

            {/* Table Footer */}
            <Group justify="space-between" align="center" mt="auto" pt="md" style={{ borderTop: '1px solid #f3f4f6' }}>
              <Text size="11px" c="#9ca3af">
                Showing authoritative API data
              </Text>
              <Text size="11px" c="#9ca3af">
                {projects.length > 0 ? `1-${filteredProjects.length} of ${projects.length}` : '0 of 0'}
              </Text>
            </Group>
          </Paper>
        </Grid.Col>
      </Grid>
    </Box>
  );
}
