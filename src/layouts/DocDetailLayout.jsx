import { useState } from 'react';
import {
  Box, Button, Grid, Group, Paper, Select,
  Text, TextInput, Title, Badge, Tabs, Divider,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';

/* ─── Read-only field ────────────────────────────────────────────── */
function ReadField({ label, value, hint, required }) {
  return (
    <Box>
      <Text size="xs" fw={600} c="#374151" mb={4}>
        {label}{required && <Text span c="red"> *</Text>}
      </Text>
      <TextInput value={value} readOnly
        styles={{ input: { backgroundColor: '#f9fafb', borderColor: '#e5e7eb', color: '#374151', borderRadius: 6, height: 38, cursor: 'default' } }} />
      {hint && <Text size="11px" c="#9ca3af" mt={4}>{hint}</Text>}
    </Box>
  );
}

/* ─── Document preview panel ─────────────────────────────────────── */
function DocPreview() {
  return (
    <Box style={{ backgroundColor: '#f3f4f6', borderRadius: 8, border: '1px solid #e5e7eb', padding: 16, minHeight: 360, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      {/* Simulated document sheet */}
      <Box style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: 6, border: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', padding: 12, gap: 8 }}>
        {/* Title block lines */}
        <Box style={{ height: 10, width: '55%', backgroundColor: '#e5e7eb', borderRadius: 3 }} />
        <Box style={{ height: 8,  width: '35%', backgroundColor: '#f3f4f6', borderRadius: 3 }} />

        {/* Drawing area with cross-hair */}
        <Box style={{ flex: 1, border: '2px dashed #d1d5db', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '8px 0', position: 'relative', minHeight: 180 }}>
          {/* Crosshair */}
          <Box style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: 2, backgroundColor: '#22a648', transform: 'translateY(-50%)' }} />
          <Box style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: 2, backgroundColor: '#22a648', transform: 'translateX(-50%)' }} />
        </Box>

        {/* Footer lines */}
        <Box style={{ height: 8,  width: '70%', backgroundColor: '#e5e7eb', borderRadius: 3 }} />
        <Box style={{ height: 6,  width: '45%', backgroundColor: '#f3f4f6', borderRadius: 3 }} />
      </Box>

      {/* Zoom indicator */}
      <Box style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 8 }}>
        <Text size="xs" fw={600} c="#6b7280">100%</Text>
      </Box>
    </Box>
  );
}

/* ─── Overview tab ───────────────────────────────────────────────── */
function OverviewTab() {
  const [revSelector, setRevSelector] = useState('R02');
  const [view, setView]               = useState('Preview');

  return (
    <Grid gutter="md" align="flex-start">
      {/* Left: Record details */}
      <Grid.Col span={{ base: 12, md: 7 }}>
        <Paper p="lg" style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: 8 }}>
          {/* Panel header */}
          <Group justify="space-between" align="center" mb="md">
            <Title order={4} fw={700} fz={15} c="#111827">Record details</Title>
            <Badge size="sm" radius="sm"
              style={{ backgroundColor: '#e6fcf5', color: '#0ca678', fontWeight: 700, fontSize: 11, padding: '3px 12px', textTransform: 'none' }}>
              Authorised
            </Badge>
          </Group>

          <Grid gutter="md">
            {/* Document code */}
            <Grid.Col span={6}>
              <ReadField label="Document code" value="UNICEF-BO-EL-SLD-001"
                hint="Read-only · Controlled identity" required />
            </Grid.Col>

            {/* Current revision */}
            <Grid.Col span={6}>
              <ReadField label="Current revision" value="R02"
                hint="Read-only Badge · System derived" required />
            </Grid.Col>

            {/* Revision selector */}
            <Grid.Col span={6}>
              <Box>
                <Text size="xs" fw={600} c="#374151" mb={4}>Revision selector <Text span c="red">*</Text></Text>
                <Select data={['R02', 'R01', 'R00']} value={revSelector}
                  onChange={(v) => setRevSelector(v || 'R02')}
                  styles={{ input: { backgroundColor: '#ffffff', borderColor: '#d1d5db', borderRadius: 6, height: 38 } }} />
                <Text size="11px" c="#9ca3af" mt={4}>Select · All authorised revisions</Text>
              </Box>
            </Grid.Col>

            {/* View */}
            <Grid.Col span={6}>
              <Box>
                <Text size="xs" fw={600} c="#374151" mb={4}>View <Text span c="red">*</Text></Text>
                <Select data={['Preview', 'Revisions', 'Submissions', 'Audit']} value={view}
                  onChange={(v) => setView(v || 'Preview')}
                  styles={{ input: { backgroundColor: '#ffffff', borderColor: '#d1d5db', borderRadius: 6, height: 38 } }} />
                <Text size="11px" c="#9ca3af" mt={4}>Tabs · Preview / Revisions / Submissions / Audit</Text>
              </Box>
            </Grid.Col>
          </Grid>

          {/* Action buttons */}
          <Group mt="xl" gap="sm">
            <Button color="green"
              onClick={() => notifications.show({ title: 'Opening rendition', message: 'Opening current PDF review rendition.', color: 'green' })}
              style={{ backgroundColor: '#007336', fontWeight: 600, height: 38, borderRadius: 6 }}>
              Open current review rendition
            </Button>
            <Button variant="default"
              onClick={() => notifications.show({ title: 'Draft saved', message: 'Document detail saved as draft.', color: 'blue' })}
              style={{ borderColor: '#d1d5db', color: '#374151', fontWeight: 600, height: 38, borderRadius: 6 }}>
              Save draft
            </Button>
          </Group>
        </Paper>
      </Grid.Col>

      {/* Right: Document preview */}
      <Grid.Col span={{ base: 12, md: 5 }}>
        <Paper p="md" style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: 8 }}>
          <Title order={4} fw={700} fz={15} c="#111827" mb="sm">Current review rendition</Title>
          <Divider color="#f3f4f6" mb="sm" />
          <DocPreview />
        </Paper>
      </Grid.Col>
    </Grid>
  );
}

/* ─── Placeholder tab ────────────────────────────────────────────── */
function PlaceholderTab({ label }) {
  return (
    <Paper p="xl" style={{ border: '1px solid #e5e7eb', borderRadius: 8, textAlign: 'center' }}>
      <Text c="dimmed" size="sm">{label} content — controlled R1.0 pilot data.</Text>
    </Paper>
  );
}

/* ─── Main layout ────────────────────────────────────────────────── */
export default function DocDetailLayout() {
  const [activeTab, setActiveTab] = useState('overview');
  const tabStyle = (key) =>
    activeTab === key ? { color: '#007336', borderBottomColor: '#007336', fontWeight: 600 } : {};

  return (
    <Box>
      {/* Page header */}
      <Box mb="md">
        <Group justify="space-between" align="flex-start" wrap="wrap" gap="md">
          <Box style={{ flex: 1 }}>
            <Title order={1} fz={{ base: 20, sm: 24 }} fw={700} c="#111827">
              Document Detail and Revision History
            </Title>
            <Text size="sm" c="#6b7280" mt={4} maw={560}>
              Show the controlled document identity, current revision, all prior revisions, submission
              history, approval status and release inclusion.
            </Text>
          </Box>
          <Button color="green"
            onClick={() => notifications.show({ title: 'Opening rendition', message: 'Opening current PDF review rendition.', color: 'green' })}
            style={{ backgroundColor: '#007336', fontWeight: 600, height: 38, borderRadius: 6, paddingLeft: 20, paddingRight: 20, alignSelf: 'flex-start' }}>
            Open current review rendition
          </Button>
        </Group>
      </Box>

      {/* Tabs */}
      <Tabs value={activeTab} onChange={setActiveTab} mb="md">
        <Tabs.List style={{ borderBottom: '1px solid #e5e7eb', gap: 24 }}>
          <Tabs.Tab value="overview"  style={tabStyle('overview')}>Overview</Tabs.Tab>
          <Tabs.Tab value="evidence"  style={tabStyle('evidence')}>Evidence</Tabs.Tab>
          <Tabs.Tab value="history"   style={tabStyle('history')}>History</Tabs.Tab>
          <Tabs.Tab value="audit"     style={tabStyle('audit')}>Audit</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="overview" pt="md"><OverviewTab /></Tabs.Panel>
        <Tabs.Panel value="evidence" pt="md"><PlaceholderTab label="Evidence" /></Tabs.Panel>
        <Tabs.Panel value="history"  pt="md"><PlaceholderTab label="History" /></Tabs.Panel>
        <Tabs.Panel value="audit"    pt="md"><PlaceholderTab label="Audit" /></Tabs.Panel>
      </Tabs>
    </Box>
  );
}
