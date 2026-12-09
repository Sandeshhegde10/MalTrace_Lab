import { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Stack,
  Switch,
  Button,
  Divider,
  Chip,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import NotificationsIcon from '@mui/icons-material/Notifications';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import InfoIcon from '@mui/icons-material/Info';

export default function SettingsPage() {
  const navigate = useNavigate();
  const [autoScan, setAutoScan] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [backendStatus, setBackendStatus] = useState<'checking' | 'connected' | 'disconnected'>(
    'checking'
  );

  useEffect(() => {
    const apiBase = import.meta.env?.VITE_API_BASE_URL || 'http://localhost:8000';
    fetch(`${apiBase.replace(/\/$/, '')}/health`)
      .then((res) => (res.ok ? setBackendStatus('connected') : setBackendStatus('disconnected')))
      .catch(() => setBackendStatus('disconnected'));
  }, []);

  return (
    <Box sx={{ py: { xs: 3, sm: 5 }, px: { xs: 2, sm: 3, md: 4 } }}>
      <Container maxWidth="md">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box className="cyber-eyebrow" sx={{ mb: 1.5 }}>
            SYSTEM CONFIGURATION
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontFamily: 'var(--serif)',
              color: 'var(--bone)',
              fontWeight: 600,
              fontSize: { xs: '2rem', sm: '2.75rem', md: '3.25rem' },
              mb: 1,
            }}
          >
            Settings
          </Typography>
          <Typography sx={{ color: 'var(--bone-dim)' }}>
            Customize your malware detection experience and inspect backend status
          </Typography>
        </Box>

        {/* Scan Preferences */}
        <Box className="cyber-card" sx={{ p: { xs: 2.5, sm: 3.5 }, mb: 3 }}>
          <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 2.5 }}>
            <FlashOnIcon sx={{ color: '#06b6d4' }} />
            <Typography variant="h5" sx={{ color: '#ffffff', fontWeight: 600 }}>
              Scan Preferences
            </Typography>
          </Stack>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
              p: 2,
              borderRadius: '6px',
              bgcolor: 'rgba(6, 182, 212, 0.04)',
              border: '1px solid var(--line-soft)',
            }}
          >
            <Box>
              <Typography sx={{ fontWeight: 600, color: '#ffffff' }}>Auto-scan on upload</Typography>
              <Typography variant="caption" sx={{ color: 'var(--bone-dim)' }}>
                Automatically analyze APK files immediately after upload
              </Typography>
            </Box>
            <Switch
              checked={autoScan}
              onChange={() => setAutoScan(!autoScan)}
              color="primary"
            />
          </Box>
        </Box>

        {/* Notifications */}
        <Box className="cyber-card" sx={{ p: { xs: 2.5, sm: 3.5 }, mb: 3 }}>
          <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 2.5 }}>
            <NotificationsIcon sx={{ color: '#06b6d4' }} />
            <Typography variant="h5" sx={{ color: '#ffffff', fontWeight: 600 }}>
              Notifications
            </Typography>
          </Stack>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 2,
              p: 2,
              borderRadius: '6px',
              bgcolor: 'rgba(6, 182, 212, 0.04)',
              border: '1px solid var(--line-soft)',
            }}
          >
            <Box>
              <Typography sx={{ fontWeight: 600, color: '#ffffff' }}>Scan result alerts</Typography>
              <Typography variant="caption" sx={{ color: 'var(--bone-dim)' }}>
                Get notified when static analysis completes
              </Typography>
            </Box>
            <Switch
              checked={notifications}
              onChange={() => setNotifications(!notifications)}
              color="primary"
            />
          </Box>
        </Box>

        {/* System Information */}
        <Box className="cyber-card" sx={{ p: { xs: 2.5, sm: 3.5 }, mb: 4 }}>
          <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mb: 2.5 }}>
            <InfoIcon sx={{ color: '#06b6d4' }} />
            <Typography variant="h5" sx={{ color: '#ffffff', fontWeight: 600 }}>
              System Information
            </Typography>
          </Stack>

          <Stack spacing={1.5}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 1.75,
                borderRadius: '6px',
                bgcolor: 'rgba(6, 182, 212, 0.03)',
              }}
            >
              <Typography sx={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: 'var(--bone-dim)' }}>
                App Version
              </Typography>
              <Chip
                label="1.0.0"
                size="small"
                sx={{
                  bgcolor: 'rgba(6, 182, 212, 0.12)',
                  color: '#06b6d4',
                  border: '1px solid rgba(6, 182, 212, 0.35)',
                }}
              />
            </Box>
            <Divider />
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 1.75,
                borderRadius: '6px',
                bgcolor: 'rgba(6, 182, 212, 0.03)',
              }}
            >
              <Typography sx={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: 'var(--bone-dim)' }}>
                Last Update
              </Typography>
              <Typography sx={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: '#ffffff' }}>
                December 8, 2026
              </Typography>
            </Box>
            <Divider />
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 1.75,
                borderRadius: '6px',
                bgcolor: 'rgba(6, 182, 212, 0.03)',
              }}
            >
              <Typography sx={{ fontFamily: 'var(--mono)', fontSize: '0.82rem', color: 'var(--bone-dim)' }}>
                Backend Status
              </Typography>
              <Chip
                label={
                  backendStatus === 'connected'
                    ? 'Connected'
                    : backendStatus === 'checking'
                    ? 'Checking...'
                    : 'Disconnected'
                }
                size="small"
                color={
                  backendStatus === 'connected'
                    ? 'success'
                    : backendStatus === 'checking'
                    ? 'warning'
                    : 'error'
                }
              />
            </Box>
          </Stack>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button
            variant="outlined"
            color="primary"
            size="large"
            startIcon={<HomeIcon />}
            onClick={() => navigate('/home')}
          >
            Back to Home
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
