import { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Tabs,
  Tab,
  Button,
  Chip,
  Stack,
  Alert,
  alpha,
} from '@mui/material';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import {
  Warning,
  LockOpen,
  Public,
  Assessment,
  CompareArrows,
  Home,
  Shield,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const defaultRiskData = {
  status: 'malicious',
  confidence: 94 as number | string,
  riskLevel: 'HIGH',
  scanned: 'Oct 10, 2025 at 2:30 PM',
  name: 'MyApp.apk',
  size: '45 MB',
};

const threats = [
  { label: 'Suspicious API calls', severity: 'critical', icon: <Warning sx={{ color: '#e0231c' }} /> },
  { label: 'Excessive permissions', severity: 'high', icon: <LockOpen sx={{ color: '#c9a24a' }} /> },
  { label: 'Network anomalies', severity: 'medium', icon: <Public sx={{ color: '#06b6d4' }} /> },
];

const featureData = {
  labels: ['API Calls', 'Permissions', 'Network', 'File Ops'],
  datasets: [
    {
      label: 'Risk Score (%)',
      data: [87, 75, 68, 54],
      backgroundColor: 'rgba(224, 35, 28, 0.72)',
      borderColor: '#ff5a3c',
      borderWidth: 2,
      borderRadius: 4,
      barThickness: 40,
    },
  ],
};

const getRiskHex = (status: string) =>
  status === 'malicious' ? '#e0231c' : status === 'warning' ? '#c9a24a' : '#10b981';

const getRiskMuiColor = (status: string): 'error' | 'warning' | 'success' =>
  status === 'malicious' ? 'error' : status === 'warning' ? 'warning' : 'success';

function TabPanel({
  children,
  value,
  index,
}: {
  children: React.ReactNode;
  value: number;
  index: number;
}) {
  return value === index ? <Box sx={{ p: { xs: 2, sm: 3 } }}>{children}</Box> : null;
}

export default function ResultsPage() {
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);

  let stored = null;
  try {
    const raw = localStorage.getItem('last_scan_result');
    if (raw) stored = JSON.parse(raw);
  } catch {
    stored = null;
  }

  const scanError = stored?.error || null;
  const isMaliciousPrediction =
    stored && !scanError
      ? Array.isArray(stored.prediction)
        ? stored.prediction[0] === 1 || stored.prediction[0] === '1' || stored.prediction[0] === 'S'
        : stored.prediction === 'malicious' || stored.prediction === 1 || stored.prediction === 'S'
      : false;

  const riskData =
    stored && !scanError
      ? {
          status: isMaliciousPrediction ? 'malicious' : 'safe',
          confidence: stored.confidence != null ? stored.confidence : 'N/A',
          riskLevel: stored.riskLevel || (isMaliciousPrediction ? 'HIGH' : 'LOW'),
          scanned: new Date().toLocaleString(),
          name: stored.name || stored.filename || defaultRiskData.name,
          size: stored.size || defaultRiskData.size,
        }
      : {
          ...defaultRiskData,
          name: stored?.name || defaultRiskData.name,
          size: stored?.size || defaultRiskData.size,
        };

  const accentHex = getRiskHex(riskData.status);

  return (
    <Box sx={{ py: { xs: 3, sm: 5 }, px: { xs: 2, sm: 3, md: 4 } }}>
      <Container maxWidth="lg">
        {scanError && (
          <Alert
            severity="error"
            sx={{
              mb: 4,
              borderRadius: '6px',
              bgcolor: 'rgba(224, 35, 28, 0.12)',
              border: '1px solid rgba(224, 35, 28, 0.45)',
              color: '#ffb9b4',
            }}
            action={
              <Button color="inherit" size="small" onClick={() => navigate('/home')}>
                Retry
              </Button>
            }
          >
            <strong>Scan failed for {riskData.name}:</strong> {scanError}
          </Alert>
        )}

        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box className="cyber-eyebrow" sx={{ mb: 1.5 }}>
            STATIC TELEMETRY VERDICT // ML CLASSIFICATION
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontFamily: 'var(--serif)',
              color: accentHex,
              fontWeight: 600,
              fontSize: { xs: '2rem', sm: '2.75rem', md: '3.25rem' },
              mb: 1,
            }}
          >
            Scan Results
          </Typography>
          <Typography
            sx={{
              fontFamily: 'var(--mono)',
              fontSize: '0.95rem',
              color: 'var(--bone-dim)',
            }}
          >
            TARGET PACKAGE: {riskData.name}
          </Typography>
        </Box>

        {/* Risk Overview Card */}
        <Box
          className={`cyber-card ${riskData.status === 'malicious' ? 'cyber-card-red' : ''}`}
          sx={{
            p: { xs: 2.5, sm: 3.5, md: 4 },
            mb: 4,
            borderColor: alpha(accentHex, 0.4),
            boxShadow: `0 20px 50px rgba(0,0,0,0.8), 0 0 32px ${alpha(accentHex, 0.16)}`,
          }}
        >
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
            <Shield sx={{ fontSize: 38, color: accentHex }} />
            <Typography
              variant="h4"
              sx={{
                fontFamily: 'var(--serif)',
                color: '#ffffff',
                fontWeight: 600,
                fontSize: { xs: '1.35rem', sm: '1.8rem' },
              }}
            >
              {riskData.status === 'malicious' ? 'MALICIOUS DETECTED' : 'SAFE / BENIGN'}
            </Typography>
          </Stack>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' },
              gap: 2.5,
              mb: 3,
            }}
          >
            <Box
              sx={{
                p: 2.25,
                borderRadius: '6px',
                bgcolor: 'rgba(6, 182, 212, 0.04)',
                border: '1px solid var(--line)',
              }}
            >
              <Typography
                sx={{
                  fontFamily: 'var(--mono)',
                  fontSize: '0.68rem',
                  color: '#06b6d4',
                  letterSpacing: '0.14em',
                  mb: 0.75,
                }}
              >
                CONFIDENCE
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  fontFamily: 'var(--mono)',
                  fontWeight: 700,
                  color: accentHex,
                }}
              >
                {typeof riskData.confidence === 'number'
                  ? `${riskData.confidence}%`
                  : riskData.confidence}
              </Typography>
            </Box>

            <Box
              sx={{
                p: 2.25,
                borderRadius: '6px',
                bgcolor: 'rgba(6, 182, 212, 0.04)',
                border: '1px solid var(--line)',
              }}
            >
              <Typography
                sx={{
                  fontFamily: 'var(--mono)',
                  fontSize: '0.68rem',
                  color: '#06b6d4',
                  letterSpacing: '0.14em',
                  mb: 0.75,
                }}
              >
                RISK LEVEL
              </Typography>
              <Chip
                label={riskData.riskLevel}
                color={getRiskMuiColor(riskData.status)}
                size="small"
                sx={{ fontWeight: 700, fontSize: '0.85rem' }}
              />
            </Box>

            <Box
              sx={{
                p: 2.25,
                borderRadius: '6px',
                bgcolor: 'rgba(6, 182, 212, 0.04)',
                border: '1px solid var(--line)',
              }}
            >
              <Typography
                sx={{
                  fontFamily: 'var(--mono)',
                  fontSize: '0.68rem',
                  color: '#06b6d4',
                  letterSpacing: '0.14em',
                  mb: 0.75,
                }}
              >
                FILE SIZE
              </Typography>
              <Typography
                variant="h6"
                sx={{ fontFamily: 'var(--mono)', fontWeight: 600, color: '#ffffff' }}
              >
                {riskData.size}
              </Typography>
            </Box>
          </Box>

          <Typography
            sx={{
              fontFamily: 'var(--mono)',
              fontSize: '0.75rem',
              color: 'var(--muted)',
            }}
          >
            TIMESTAMP: {riskData.scanned}
          </Typography>
        </Box>

        {/* Threats / Security Summary Card */}
        <Box className="cyber-card" sx={{ p: { xs: 2.5, sm: 3.5 }, mb: 4 }}>
          <Typography
            sx={{
              fontFamily: 'var(--mono)',
              fontSize: '0.75rem',
              color: riskData.status === 'malicious' ? '#e0231c' : '#10b981',
              letterSpacing: '0.16em',
              mb: 1,
            }}
          >
            {riskData.status === 'malicious' ? 'SIGNATURE & BEHAVIORAL FLAGS' : 'SECURITY SUMMARY'}
          </Typography>
          <Typography
            variant="h5"
            sx={{ fontFamily: 'var(--serif)', color: '#ffffff', fontWeight: 600, mb: 2 }}
          >
            {riskData.status === 'malicious' ? 'Top Threats Detected' : 'No Threats Detected'}
          </Typography>

          {riskData.status === 'malicious' ? (
            <List sx={{ p: 0 }}>
              {threats.map((threat, index) => (
                <ListItem
                  key={threat.label}
                  sx={{
                    py: 1.5,
                    px: 2,
                    mb: index < threats.length - 1 ? 1 : 0,
                    borderRadius: '4px',
                    borderLeft: '2px solid',
                    borderLeftColor:
                      threat.severity === 'critical'
                        ? '#e0231c'
                        : threat.severity === 'high'
                        ? '#c9a24a'
                        : '#06b6d4',
                    bgcolor: 'rgba(224, 35, 28, 0.08)',
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40 }}>{threat.icon}</ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography sx={{ fontFamily: 'var(--mono)', color: '#ffffff', fontSize: '0.9rem' }}>
                        {threat.label}
                      </Typography>
                    }
                    secondary={
                      <Chip
                        label={threat.severity.toUpperCase()}
                        size="small"
                        color={
                          threat.severity === 'critical'
                            ? 'error'
                            : threat.severity === 'high'
                            ? 'warning'
                            : 'info'
                        }
                        sx={{ mt: 0.5, height: 18, fontSize: '0.65rem', fontWeight: 700 }}
                      />
                    }
                    secondaryTypographyProps={{ component: 'div' }}
                  />
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography sx={{ color: 'var(--bone-dim)' }}>
              No malicious signatures or high-risk behavioral patterns were detected by the classifier.
            </Typography>
          )}
        </Box>

        {/* Analysis Details */}
        <Box className="cyber-card" sx={{ mb: 4 }}>
          <Tabs
            value={tabValue}
            onChange={(_, newValue: number) => setTabValue(newValue)}
            centered
            sx={{
              borderBottom: '1px solid var(--line)',
              bgcolor: 'rgba(6, 182, 212, 0.03)',
              '& .MuiTab-root': {
                fontFamily: 'var(--mono)',
                fontSize: '0.8rem',
                color: 'var(--bone-dim)',
                '&.Mui-selected': { color: '#06b6d4' },
              },
              '& .MuiTabs-indicator': { backgroundColor: '#06b6d4' },
            }}
          >
            <Tab label="Features" />
            <Tab label="Permissions" />
            <Tab label="ML Insights" />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            <Box
              sx={{
                maxWidth: 620,
                mx: 'auto',
                p: 2.5,
                bgcolor: 'rgba(2, 6, 10, 0.75)',
                border: '1px solid var(--line-soft)',
                borderRadius: '6px',
              }}
            >
              <Bar
                data={featureData}
                options={{
                  responsive: true,
                  maintainAspectRatio: true,
                  scales: {
                    y: {
                      beginAtZero: true,
                      max: 100,
                      grid: { color: 'rgba(6, 182, 212, 0.12)' },
                      ticks: { color: '#9aa8a0' },
                    },
                    x: {
                      grid: { display: false },
                      ticks: { color: '#9aa8a0' },
                    },
                  },
                  plugins: {
                    legend: { labels: { color: '#dfe7e0' } },
                    title: {
                      display: true,
                      text: 'Risk Score by Feature Category',
                      color: '#dfe7e0',
                    },
                  },
                }}
              />
            </Box>
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            <Typography variant="h6" sx={{ color: '#ffffff', mb: 1 }}>
              Detailed Permissions Analysis
            </Typography>
            <Typography sx={{ color: 'var(--bone-dim)', mb: 2 }}>
              High-risk Android permissions monitored during static feature extraction:
            </Typography>
            <List>
              <ListItem>
                <ListItemIcon>
                  <Warning sx={{ color: '#e0231c' }} />
                </ListItemIcon>
                <ListItemText
                  primary={<span style={{ fontFamily: 'var(--mono)', color: '#fff' }}>SEND_SMS</span>}
                  secondary="Allows the app to send SMS messages without confirmation."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <Warning sx={{ color: '#e0231c' }} />
                </ListItemIcon>
                <ListItemText
                  primary={<span style={{ fontFamily: 'var(--mono)', color: '#fff' }}>READ_CONTACTS</span>}
                  secondary="Allows the app to read stored contact records."
                />
              </ListItem>
              <ListItem>
                <ListItemIcon>
                  <LockOpen sx={{ color: '#c9a24a' }} />
                </ListItemIcon>
                <ListItemText
                  primary={
                    <span style={{ fontFamily: 'var(--mono)', color: '#fff' }}>
                      ACCESS_FINE_LOCATION
                    </span>
                  }
                  secondary="Allows precise device GPS tracking."
                />
              </ListItem>
            </List>
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            <Typography variant="h6" sx={{ color: '#ffffff', mb: 1 }}>
              Machine Learning Insights
            </Typography>
            <Typography sx={{ color: 'var(--bone-dim)', lineHeight: 1.7 }}>
              Static features extracted via Androguard (permissions, activities, services, receivers,
              providers, intent filters, and Dalvik API/class signatures) are mapped to the RRFS-selected
              feature space and evaluated by the trained scikit-learn classifier.
            </Typography>
          </TabPanel>
        </Box>

        {/* Action Buttons */}
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center">
          <Button
            variant="outlined"
            color="primary"
            startIcon={<Home />}
            onClick={() => navigate('/home')}
          >
            Back to Home
          </Button>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<CompareArrows />}
            onClick={() => navigate('/history')}
          >
            Scan History
          </Button>
          <Button
            variant="contained"
            color="primary"
            startIcon={<Assessment />}
            onClick={() => navigate('/home')}
          >
            New Scan
          </Button>
        </Stack>
      </Container>
    </Box>
  );
}
