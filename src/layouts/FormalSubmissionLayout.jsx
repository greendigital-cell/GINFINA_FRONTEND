import { useState } from 'react';
import {
  Box, Button, Grid, Group, Paper, Select, MultiSelect, Textarea,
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
function SubmissionStepper({ active }) {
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
          <Box><L required>Originator</L>
            <TextInput value={form.originator} onChange={(e) => onChange('originator', e.target.value)} styles={inputSt} />
            <H>TextInput · Authorised submitter</H></Box>
        </Grid.Col>
        <Grid.Col span={6}>
          <Box><L required>Project / Site</L>
            <TextInput value={form.project} readOnly styles={roSt} />
            <H>Read-only · Derived from EWP</H></Box>
        </Grid.Col>
        <Grid.Col span={6}>
          <Box><L required>Target Review Due Date</L>
            <TextInput value={form.targetDate} onChange={(e) => onChange('targetDate', e.target.value)} styles={inputSt} />
            <H>DatePickerInput · SLA validated</H></Box>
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
        {/* Submission type */}
        <Grid.Col span={6}>
          <Box>
            <L required>Submission type</L>
            <Select
              data={['For Review', 'For Approval', 'For Construction', 'For Information']}
              value={form.submissionType}
              onChange={(v) => onChange('submissionType', v || '')}
              styles={inputSt}
            />
            <H>Select · Controlled type</H>
          </Box>
        </Grid.Col>

        {/* Included revisions */}
        <Grid.Col span={6}>
          <Box>
            <L required>Included revisions</L>
            <TextInput
              value={form.includedRevisions}
              onChange={(e) => onChange('includedRevisions', e.target.value)}
              styles={inputSt}
            />
            <H>MultiSelect / manifest grid · Exact revision IDs</H>
          </Box>
        </Grid.Col>

        {/* Purpose */}
        <Grid.Col span={6}>
          <Box>
            <L required>Purpose</L>
            <Textarea
              value={form.purpose}
              onChange={(e) => onChange('purpose', e.target.value)}
              minRows={4}
              styles={areaSt}
            />
            <H>Textarea · Required</H>
          </Box>
        </Grid.Col>

        {/* Transmittal note */}
        <Grid.Col span={6}>
          <Box>
            <L>Transmittal note</L>
            <Textarea
              value={form.transmittalNote}
              onChange={(e) => onChange('transmittalNote', e.target.value)}
              minRows={4}
              styles={areaSt}
            />
            <H>Textarea · Optional but audited</H>
          </Box>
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
      <Title order={4} fw={700} fz={15} c="#111827" mb="md">Review submission details</Title>
      <Row label="Submission type"     value={form.submissionType} />
      <Row label="Included revisions"  value={form.includedRevisions} />
      <Row label="Purpose"             value={form.purpose} />
      <Row label="Transmittal note"    value={form.transmittalNote} />
    </Box>
  );
}

/* ─── Step 4: Confirm ────────────────────────────────────────────── */
function StepConfirm() {
  return (
    <Box>
      <Title order={4} fw={700} fz={15} c="#111827" mb="sm">Confirm formal submission</Title>
      <Box p="md" style={{ backgroundColor: '#f2fbf5', borderLeft: '4px solid #007336', borderRadius: '0 6px 6px 0' }}>
        <Text size="sm" c="#182b23" lh={1.6}>
          Clicking <Text span fw={700}>Submit formal transmittal</Text> will freeze the selected revisions and
          create an immutable transmittal record for review. Automated hash checks and virus scans are audited.
          Demo mode does not write to backend services.
        </Text>
      </Box>
    </Box>
  );
}

/* ─── Main layout ────────────────────────────────────────────────── */
export default function FormalSubmissionLayout() {
  const navigate = useNavigate();
  // Start on step 2 to match the screenshot
  const [step, setStep] = useState(2);
  const [form, setForm] = useState({
    ewpRef:            'UNI-BOR-ELE-001',
    originator:        'ABC Engineering',
    project:           'UNICEF > Boregaina',
    targetDate:        '21 Aug 2026',
    submissionType:    'For Review',
    includedRevisions: 'SLD R01; Cable schedule R01',
    purpose:           'IFR multidisciplinary review',
    transmittalNote:   'Please review by 21 Aug',
  });

  const onChange = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleNext = () => {
    if (step < 4) { setStep((s) => s + 1); return; }
    notifications.show({ title: 'Submission sent', message: 'Formal transmittal has been submitted for review.', color: 'green' });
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
              Formal Submission and Transmittal
            </Title>
            <Text size="sm" c="#6b7280" mt={4} maw={640}>
              Create an immutable submission manifest containing exact document revision IDs, purpose,
              notes and transmittal evidence for formal review.
            </Text>
          </Box>
          <Button color="green" onClick={handleNext}
            style={{ backgroundColor: '#007336', fontWeight: 600, height: 38, borderRadius: 6, paddingLeft: 20, paddingRight: 20, alignSelf: 'flex-start' }}>
            Submit formal transmittal
          </Button>
        </Group>
      </Box>

      {/* Stepper */}
      <SubmissionStepper active={step} />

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
                {step === 4 ? 'Submit formal transmittal' : 'Continue'}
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
