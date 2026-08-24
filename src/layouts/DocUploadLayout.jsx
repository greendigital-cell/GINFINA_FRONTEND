import { useState } from 'react';
import {
  Box, Button, Grid, Group, Paper, Select, Textarea,
  Text, TextInput, Title, Stack, Divider,
} from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { notifications } from '@mantine/notifications';

/* ─── Steps ──────────────────────────────────────────────────────── */
const STEPS = [
  { number: 1, label: 'Context' },
  { number: 2, label: 'Details' },
  { number: 3, label: 'Review'  },
  { number: 4, label: 'Confirm' },
];

/* ─── Custom stepper ─────────────────────────────────────────────── */
function DocStepper({ active }) {
  return (
    <Box mb="lg" style={{ position: 'relative' }}>
      <Box style={{ position: 'absolute', top: 19, left: '12.5%', right: '12.5%', height: 2, backgroundColor: '#e5e7eb', zIndex: 0 }} />
      <Box style={{ position: 'absolute', top: 19, left: '12.5%', width: `${((active - 1) / (STEPS.length - 1)) * 75}%`, height: 2, backgroundColor: '#22a648', zIndex: 1, transition: 'width 300ms ease' }} />
      <Group justify="space-around" align="flex-start" style={{ position: 'relative', zIndex: 2 }}>
        {STEPS.map((s) => {
          const done = s.number < active;
          const current = s.number === active;
          return (
            <Box key={s.number} style={{ textAlign: 'center', width: 64 }}>
              <Box style={{ width: 38, height: 38, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 6px', backgroundColor: done || current ? '#22a648' : '#ffffff', border: `2px solid ${done || current ? '#22a648' : '#d1d5db'}`, color: done || current ? '#ffffff' : '#9ca3af', fontWeight: 700, fontSize: 15, transition: 'all 200ms ease' }}>
                {s.number}
              </Box>
              <Text size="xs" fw={current ? 700 : 500} c={current ? '#111827' : '#9ca3af'}>{s.label}</Text>
            </Box>
          );
        })}
      </Group>
    </Box>
  );
}

/* ─── Gate badge ─────────────────────────────────────────────────── */
function GateBadge({ status }) {
  const cfg = { Pass: { bg: '#d3f9d8', color: '#007336' }, Check: { bg: '#fff3cd', color: '#d97706' }, Valid: { bg: '#d3f9d8', color: '#007336' } }[status] || { bg: '#f1f3f5', color: '#495057' };
  return (
    <Text size="xs" fw={700} style={{ backgroundColor: cfg.bg, color: cfg.color, borderRadius: 4, padding: '2px 10px', display: 'inline-block', minWidth: 46, textAlign: 'center' }}>{status}</Text>
  );
}

/* ─── Right gate panel ───────────────────────────────────────────── */
function GatePanel() {
  const gates = [
    { label: 'Engineering scope',  sub: 'Complete',                    status: 'Pass'  },
    { label: 'Required evidence',  sub: '1 item requires confirmation', status: 'Check' },
    { label: 'Authority',          sub: 'Engineering Manager',          status: 'Valid' },
  ];
  return (
    <Paper p="md" style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: 8 }}>
      <Title order={4} fw={700} fz={15} c="#111827" mb="sm">Review and gate conditions</Title>
      <Box p="sm" mb="md" style={{ backgroundColor: '#f2fbf5', borderLeft: '3px solid #22a648', borderRadius: '0 6px 6px 0' }}>
        <Text size="xs" c="#182b23" lh={1.5}>Baseline fields are versioned when the controlled action is confirmed.</Text>
      </Box>
      <Stack gap="sm">
        {gates.map((g) => (
          <Box key={g.label}>
            <Group justify="space-between" align="center">
              <Box>
                <Text size="sm" fw={600} c="#111827">{g.label}</Text>
                <Text size="11px" c="#9ca3af">{g.sub}</Text>
              </Box>
              <GateBadge status={g.status} />
            </Group>
            <Divider mt="xs" color="#f3f4f6" />
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}

/* ─── Shared style ───────────────────────────────────────────────── */
const inputSt = { input: { backgroundColor: '#ffffff', borderColor: '#d1d5db', borderRadius: 6, height: 38 } };
const areaSt  = { input: { backgroundColor: '#ffffff', borderColor: '#d1d5db', borderRadius: 6 } };
const roSt    = { input: { backgroundColor: '#f9fafb', borderColor: '#e5e7eb', borderRadius: 6, height: 38, cursor: 'default' } };
const L = ({ children, required }) => (
  <Text size="xs" fw={600} c="#374151" mb={4}>{children}{required && <Text span c="red"> *</Text>}</Text>
);
const H = ({ children }) => <Text size="11px" c="#9ca3af" mt={4}>{children}</Text>;

/* ─── Step 1: Context ────────────────────────────────────────────── */
function StepContext({ form, onChange }) {
  return (
    <Box>
      <Title order={4} fw={700} fz={15} c="#111827" mb="md">Controlled details</Title>
      <Grid gutter="md">
        <Grid.Col span={6}>
          <Box><L required>EWP reference</L>
            <Select data={['UNI-BOR-ELE-001', 'UNI-BOR-STR-001']} value={form.ewpRef} onChange={(v) => onChange('ewpRef', v || '')} styles={inputSt} />
            <H>Select · Must be in design state</H></Box>
        </Grid.Col>
        <Grid.Col span={6}>
          <Box><L required>Document code</L>
            <TextInput value={form.docCode} onChange={(e) => onChange('docCode', e.target.value)} styles={inputSt} />
            <H>TextInput · Unique within EWP</H></Box>
        </Grid.Col>
        <Grid.Col span={6}>
          <Box><L required>Document title</L>
            <TextInput value={form.docTitle} onChange={(e) => onChange('docTitle', e.target.value)} styles={inputSt} />
            <H>TextInput · Descriptive, unique within discipline</H></Box>
        </Grid.Col>
        <Grid.Col span={6}>
          <Box><L required>Discipline</L>
            <TextInput value={form.discipline} readOnly styles={roSt} />
            <H>Read-only · Derived from EWP</H></Box>
        </Grid.Col>
      </Grid>
    </Box>
  );
}

/* ─── Step 2: Details ────────────────────────────────────────────── */
function StepDetails({ form, onChange }) {
  return (
    <Box>
      <Title order={4} fw={700} fz={15} c="#111827" mb="md">Controlled details</Title>
      <Grid gutter="md">
        {/* Deliverable */}
        <Grid.Col span={6}>
          <Box><L required>Deliverable</L>
            <TextInput value={form.deliverable} onChange={(e) => onChange('deliverable', e.target.value)} styles={inputSt} />
            <H>Select · Must belong to EWP</H></Box>
        </Grid.Col>
        {/* Native file */}
        <Grid.Col span={6}>
          <Box><L required>Native file</L>
            <TextInput value={form.nativeFile} onChange={(e) => onChange('nativeFile', e.target.value)} styles={inputSt} />
            <H>Dropzone · Allowed type, size, virus scan</H></Box>
        </Grid.Col>
        {/* PDF review rendition */}
        <Grid.Col span={6}>
          <Box><L required>PDF review rendition</L>
            <TextInput value={form.pdfRendition} onChange={(e) => onChange('pdfRendition', e.target.value)} styles={inputSt} />
            <H>Dropzone · Mandatory for review in R1.0</H></Box>
        </Grid.Col>
        {/* Revision code */}
        <Grid.Col span={6}>
          <Box><L required>Revision code</L>
            <TextInput value={form.revCode} onChange={(e) => onChange('revCode', e.target.value)} styles={inputSt} />
            <H>TextInput · Unique within document</H></Box>
        </Grid.Col>
        {/* Revision purpose */}
        <Grid.Col span={6}>
          <Box><L required>Revision purpose</L>
            <Select data={['For Review', 'For Construction', 'For Approval', 'As Built']}
              value={form.revPurpose} onChange={(v) => onChange('revPurpose', v || '')} styles={inputSt} />
            <H>Select · Controlled purpose</H></Box>
        </Grid.Col>
        {/* Revision notes */}
        <Grid.Col span={6}>
          <Box><L required>Revision notes</L>
            <Textarea value={form.revNotes} onChange={(e) => onChange('revNotes', e.target.value)} minRows={4} styles={areaSt} />
            <H>Textarea · Meaningful delta required</H></Box>
        </Grid.Col>
      </Grid>
    </Box>
  );
}

/* ─── Step 3: Review ─────────────────────────────────────────────── */
function StepReview({ form }) {
  const Row = ({ label, value }) => (
    <Group justify="space-between" py={7} style={{ borderBottom: '1px solid #f3f4f6' }}>
      <Text size="sm" c="#6b7280">{label}</Text>
      <Text size="sm" fw={600} c="#111827">{value || '—'}</Text>
    </Group>
  );
  return (
    <Box>
      <Title order={4} fw={700} fz={15} c="#111827" mb="md">Review upload details</Title>
      <Row label="EWP reference"       value={form.ewpRef} />
      <Row label="Deliverable"         value={form.deliverable} />
      <Row label="Native file"         value={form.nativeFile} />
      <Row label="PDF review rendition" value={form.pdfRendition} />
      <Row label="Revision code"       value={form.revCode} />
      <Row label="Revision purpose"    value={form.revPurpose} />
      <Row label="Revision notes"      value={form.revNotes} />
    </Box>
  );
}

/* ─── Step 4: Confirm ────────────────────────────────────────────── */
function StepConfirm() {
  return (
    <Box>
      <Title order={4} fw={700} fz={15} c="#111827" mb="sm">Confirm revision registration</Title>
      <Box p="md" style={{ backgroundColor: '#f2fbf5', borderLeft: '4px solid #007336', borderRadius: '0 6px 6px 0' }}>
        <Text size="sm" c="#182b23" lh={1.6}>
          Clicking <Text span fw={700}>Register revision</Text> will create an immutable, audited document revision.
          The prior revision is preserved as evidence. Files are virus-scanned and hash-verified before storage.
          Demo mode does not write to backend services.
        </Text>
      </Box>
    </Box>
  );
}

/* ─── Main layout ────────────────────────────────────────────────── */
export default function DocUploadLayout() {
  const navigate = useNavigate();
  // Start on step 2 to match the screenshot
  const [step, setStep] = useState(2);
  const [form, setForm] = useState({
    ewpRef:       'UNI-BOR-ELE-001',
    docCode:      'ELE-SLD-001',
    docTitle:     'Single Line Diagram',
    discipline:   'Electrical',
    deliverable:  'Single Line Diagram',
    nativeFile:   'SLD_R01.dwg',
    pdfRendition: 'SLD_R01.pdf',
    revCode:      'R01',
    revPurpose:   'For Review',
    revNotes:     'Updated cable sizes',
  });

  const onChange = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleNext = () => {
    if (step < 4) { setStep((s) => s + 1); return; }
    notifications.show({ title: 'Revision registered', message: 'Document revision has been registered successfully.', color: 'green' });
    navigate(-1);
  };

  const handleBack = () => {
    if (step === 1) { navigate(-1); return; }
    setStep((s) => s - 1);
  };

  return (
    <Box>
      {/* Page header */}
      <Box mb="md">
        <Group justify="space-between" align="flex-start" wrap="wrap" gap="md">
          <Box style={{ flex: 1 }}>
            <Title order={1} fz={{ base: 20, sm: 24 }} fw={700} c="#111827">
              Document Upload and Revision Registration
            </Title>
            <Text size="sm" c="#6b7280" mt={4} maw={620}>
              Upload a native engineering file and mandatory review rendition, capture metadata, scan
              the file and create a controlled revision without overwriting prior evidence.
            </Text>
          </Box>
          <Button color="green" onClick={handleNext}
            style={{ backgroundColor: '#007336', fontWeight: 600, height: 38, borderRadius: 6, paddingLeft: 20, paddingRight: 20, alignSelf: 'flex-start' }}>
            Register revision
          </Button>
        </Group>
      </Box>

      {/* Stepper */}
      <DocStepper active={step} />

      {/* Two-column body */}
      <Grid gutter="md" align="flex-start">
        {/* Left: form */}
        <Grid.Col span={{ base: 12, md: 8.5 }}>
          <Paper p="lg" style={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: 8 }}>
            {step === 1 && <StepContext  form={form} onChange={onChange} />}
            {step === 2 && <StepDetails  form={form} onChange={onChange} />}
            {step === 3 && <StepReview   form={form} />}
            {step === 4 && <StepConfirm />}

            <Group mt="xl" gap="sm">
              <Button variant="default" onClick={handleBack}
                style={{ borderColor: '#d1d5db', color: '#374151', fontWeight: 600, height: 38, borderRadius: 6 }}>
                Back
              </Button>
              <Button color="green" onClick={handleNext}
                style={{ backgroundColor: '#007336', fontWeight: 600, height: 38, borderRadius: 6 }}>
                {step === 4 ? 'Register revision' : 'Continue'}
              </Button>
            </Group>
          </Paper>
        </Grid.Col>

        {/* Right: gate conditions */}
        <Grid.Col span={{ base: 12, md: 3.5 }}>
          <GatePanel />
        </Grid.Col>
      </Grid>
    </Box>
  );
}
