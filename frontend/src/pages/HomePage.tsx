import { useMemo } from 'react';
import {
  Container,
  Box,
  Typography,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Stack,
  Chip,
  alpha,
} from '@mui/material';
import {
  Folder,
  CheckCircle,
  Warning,
  Error as ErrorIcon,
  CloudUpload,
  FolderOpen,
  TrendingUp,
  ChevronRight,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';

const defaultRecentScans = [
  { name: 'MyApp.apk', status: 'safe', time: '2 min ago', size: '45 MB' },
  { name: 'GameApp.apk', status: 'risk', time: '1 hr ago', size: '78 MB' },
  { name: 'BankApp.apk', status: 'threat', time: '2 hrs ago', size: '23 MB' },
];

const getStatusConfig = (status: string) => {
  const configs: Record<
    string,
    {
      color: 'success' | 'warning' | 'error';
      hex: string;
      icon: React.ReactElement;
      label: string;
    }
  > = {
    safe: {
      color: 'success',
      hex: '#10b981',
      icon: <CheckCircle />,
      label: 'SAFE',
    },
    risk: {
      color: 'warning',
      hex: '#c9a24a',
      icon: <Warning />,
      label: 'RISK DETECTED',
    },
    threat: {
      color: 'error',
      hex: '#e0231c',
      icon: <ErrorIcon />,
      label: 'THREAT FOUND',
    },
  };
  return configs[status] || configs.safe;
};

const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export default function HomePage() {
  const navigate = useNavigate();
  const API_BASE = import.meta.env?.VITE_API_BASE_URL || 'http://localhost:8000';

  const recentScans = useMemo(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('scan_history') || 'null');
      if (Array.isArray(saved) && saved.length > 0) {
        return saved.slice(0, 4).map((item) => ({
          name: item.fileName || 'Unknown.apk',
          status:
            item.result === 'Malicious'
              ? 'threat'
              : item.result === 'Suspicious'
              ? 'risk'
              : 'safe',
          time: item.date || 'Recently',
          size: item.confidence || 'Scanned',
        }));
      }
    } catch {
      // ignore storage errors
    }
    return defaultRecentScans;
  }, []);

  const onDrop = async (acceptedFiles: File[]) => {
    if (!acceptedFiles || acceptedFiles.length === 0) return;
    const file = acceptedFiles[0];
    const formattedSize = formatFileSize(file.size);

    localStorage.setItem('scan_in_progress', 'true');
    localStorage.removeItem('last_scan_result');
    navigate('/loading');

    try {
      const form = new FormData();
      form.append('file', file, file.name);

      const res = await fetch(`${API_BASE.replace(/\/$/, '')}/predict_apk`, {
        method: 'POST',
        body: form,
      });

      if (!res.ok) {
        let detail = await res.text();
        try {
          const parsed = JSON.parse(detail);
          if (parsed?.detail) detail = parsed.detail;
        } catch {
          // keep raw text
        }
        localStorage.setItem(
          'last_scan_result',
          JSON.stringify({ error: detail, name: file.name, size: formattedSize })
        );
        localStorage.removeItem('scan_in_progress');
        return;
      }

      const data = await res.json();
      const resultPayload = {
        ...data,
        name: data.filename || file.name,
        size: formattedSize,
      };
      localStorage.setItem('last_scan_result', JSON.stringify(resultPayload));

      const isMalicious = Array.isArray(data.prediction)
        ? data.prediction[0] === 1 || data.prediction[0] === 'S'
        : data.prediction === 'malicious' || data.prediction === 1;
      try {
        const existing = JSON.parse(localStorage.getItem('scan_history') || '[]');
        const nextEntry = {
          id: Date.now(),
          fileName: resultPayload.name,
          date: new Date().toISOString().slice(0, 10),
          result: isMalicious ? 'Malicious' : 'Benign',
          confidence: data.confidence != null ? `${data.confidence}%` : 'N/A',
        };
        localStorage.setItem('scan_history', JSON.stringify([nextEntry, ...existing].slice(0, 50)));
      } catch {
        // ignore storage errors
      }
      localStorage.removeItem('scan_in_progress');
    } catch (err) {
      localStorage.setItem(
        'last_scan_result',
        JSON.stringify({ error: String(err), name: file.name, size: formattedSize })
      );
      localStorage.removeItem('scan_in_progress');
    }
  };

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    accept: { 'application/vnd.android.package-archive': ['.apk'] },
    maxSize: 100 * 1024 * 1024,
  });

  return (
    <Box sx={{ py: { xs: 3, sm: 5, md: 6 }, px: { xs: 2, sm: 3, md: 4 } }}>
      <Container maxWidth="lg">
        {/* Hero Section */}
        <Box sx={{ mb: { xs: 5, md: 7 }, maxWidth: 920 }}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
            <Box
              component="svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#06b6d4"
              strokeWidth="2"
              sx={{ width: 28, height: 28 }}
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
              <circle cx="11" cy="11" r="3" fill="#e0231c" stroke="none" />
            </Box>
            <Typography
              sx={{
                fontFamily: 'var(--display)',
                fontSize: { xs: '1.35rem', sm: '1.75rem', md: '2.15rem' },
                fontWeight: 700,
                letterSpacing: '-0.015em',
                color: 'var(--bone)',
              }}
            >
              Android Malware Detection
            </Typography>
          </Box>

          <Box className="cyber-eyebrow" sx={{ display: 'flex', mb: 2 }}>
            STATIC FEATURE EXTRACTION &amp; MACHINE LEARNING FORENSICS
          </Box>

          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.15rem', sm: '3.1rem', md: '4.1rem' },
              fontWeight: 600,
              lineHeight: 1.06,
              color: 'var(--bone)',
              mb: 2.5,
            }}
          >
            Secure Your Android Apps Before They Execute
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: '1rem', md: '1.15rem' },
              fontWeight: 300,
              lineHeight: 1.65,
              color: 'var(--bone-dim)',
              maxWidth: 680,
              mb: 3.5,
            }}
          >
            Analyze Android APK packages using static feature extraction, Relevance-Redundancy
            feature selection, and machine learning classifiers trained on Drebin &amp; CICAndMal2017.
          </Typography>

          <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ gap: 1, mb: 4 }}>
            <Chip
              label="98.1% Accuracy"
              size="small"
              sx={{
                bgcolor: 'rgba(16, 185, 129, 0.14)',
                color: '#10b981',
                border: '1px solid rgba(16, 185, 129, 0.35)',
              }}
            />
            <Chip
              label="Static Analysis"
              size="small"
              sx={{
                bgcolor: 'rgba(6, 182, 212, 0.1)',
                color: '#06b6d4',
                border: '1px solid rgba(6, 182, 212, 0.3)',
              }}
            />
            <Chip
              label="Up to 100MB APK"
              size="small"
              sx={{
                bgcolor: 'rgba(223, 231, 224, 0.06)',
                color: 'var(--bone-dim)',
                border: '1px solid var(--line)',
              }}
            />
          </Stack>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              endIcon={<ChevronRight />}
              onClick={open}
              sx={{ px: 3.5, py: 1.5 }}
            >
              Upload &amp; Scan APK
            </Button>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              onClick={() => navigate('/about')}
              sx={{ px: 3.25, py: 1.5 }}
            >
              Learn How It Works
            </Button>
          </Stack>
        </Box>

        {/* Upload Terminal Card */}
        <Box
          className="cyber-card"
          sx={{
            mb: { xs: 5, md: 6 },
            borderRadius: '12px',
            borderColor: 'rgba(6, 182, 212, 0.35)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 35px rgba(6, 182, 212, 0.14)',
          }}
        >
          {/* Terminal Window Header */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              px: 2.5,
              py: 1.5,
              borderBottom: '1px solid var(--line)',
              background: 'rgba(6, 182, 212, 0.04)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#ef4444' }} />
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#f59e0b' }} />
              <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#10b981' }} />
              <Typography
                sx={{
                  ml: 1.5,
                  fontFamily: 'var(--mono)',
                  fontSize: '0.72rem',
                  color: 'var(--bone-dim)',
                  letterSpacing: '0.06em',
                }}
              >
                SANDBOX_DROPZONE // STATIC_FEATURE_EXTRACTOR
              </Typography>
            </Box>
            <Box
              sx={{
                fontFamily: 'var(--mono)',
                fontSize: '0.65rem',
                fontWeight: 600,
                color: '#06b6d4',
                bgcolor: 'rgba(6, 182, 212, 0.12)',
                border: '1px solid rgba(6, 182, 212, 0.35)',
                px: 1,
                py: 0.35,
                borderRadius: '4px',
              }}
            >
              READY · MAX 100MB
            </Box>
          </Box>

          <Box sx={{ p: { xs: 2.5, sm: 3.5, md: 4.5 } }}>
            <Box
              {...getRootProps()}
              sx={{
                border: '2px dashed',
                borderColor: isDragActive ? 'var(--cyan)' : 'rgba(6, 182, 212, 0.32)',
                borderRadius: '8px',
                p: { xs: 3.5, sm: 5, md: 6 },
                textAlign: 'center',
                bgcolor: isDragActive ? 'rgba(6, 182, 212, 0.08)' : 'rgba(2, 6, 10, 0.65)',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.22, 0.61, 0.36, 1)',
                '&:hover': {
                  borderColor: 'var(--cyan)',
                  bgcolor: 'rgba(6, 182, 212, 0.06)',
                  boxShadow: '0 0 30px rgba(6, 182, 212, 0.15)',
                },
              }}
            >
              <input {...getInputProps()} />
              <CloudUpload
                sx={{
                  fontSize: { xs: 52, md: 68 },
                  color: isDragActive ? '#06b6d4' : '#9aa8a0',
                  mb: 2,
                  transition: 'color 0.25s ease',
                }}
              />
              <Typography
                variant="h5"
                sx={{
                  fontFamily: 'var(--serif)',
                  fontWeight: 600,
                  color: isDragActive ? '#06b6d4' : 'var(--bone)',
                  mb: 1,
                }}
              >
                {isDragActive ? 'Drop APK Payload Here' : 'Drop APK File Here'}
              </Typography>
              <Typography sx={{ color: 'var(--bone-dim)', fontSize: '0.95rem', mb: 2 }}>
                Drag &amp; drop your Android package or click to browse local storage
              </Typography>
              <Box
                component="span"
                sx={{
                  display: 'inline-block',
                  fontFamily: 'var(--mono)',
                  fontSize: '0.72rem',
                  color: '#06b6d4',
                  bgcolor: 'rgba(6, 182, 212, 0.08)',
                  border: '1px solid var(--line)',
                  px: 1.75,
                  py: 0.75,
                  borderRadius: '4px',
                }}
              >
                SUPPORTED: .APK • MAX SIZE: 100MB
              </Box>
            </Box>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              justifyContent="center"
              sx={{ mt: 3 }}
            >
              <Button
                variant="contained"
                color="primary"
                size="large"
                startIcon={<FolderOpen />}
                onClick={open}
              >
                Browse Files
              </Button>
              <Button
                variant="outlined"
                color="primary"
                size="large"
                disabled
                startIcon={<Folder />}
                onClick={open}
              >
                Batch Scan (Coming Soon)
              </Button>
            </Stack>
          </Box>
        </Box>

        {/* Recent Scans Terminal Stream */}
        <Box sx={{ mb: 4 }}>
          <Box className="cyber-eyebrow" sx={{ mb: 1.5 }}>
            RECENT TELEMETRY LOGS
          </Box>
          <Typography
            variant="h4"
            sx={{
              fontFamily: 'var(--serif)',
              color: 'var(--bone)',
              fontWeight: 600,
              mb: 3,
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
            }}
          >
            <TrendingUp sx={{ color: '#06b6d4' }} />
            Recent Scans
          </Typography>

          <Box className="cyber-card">
            <List sx={{ p: 1.5 }}>
              {recentScans.map((scan, index) => {
                const statusConfig = getStatusConfig(scan.status);
                return (
                  <ListItem
                    key={`${scan.name}-${index}`}
                    sx={{
                      py: 1.75,
                      px: 2,
                      mb: index < recentScans.length - 1 ? 0.75 : 0,
                      borderRadius: '4px',
                      borderLeft: '2px solid',
                      borderLeftColor: statusConfig.hex,
                      bgcolor:
                        scan.status === 'threat'
                          ? alpha('#e0231c', 0.1)
                          : 'rgba(6, 182, 212, 0.03)',
                      transition: 'background 0.2s ease, transform 0.2s ease',
                      '&:hover': {
                        bgcolor: 'rgba(6, 182, 212, 0.09)',
                        transform: 'translateX(4px)',
                      },
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: 'var(--mono)',
                        fontSize: '0.75rem',
                        color: 'var(--muted)',
                        minWidth: 36,
                      }}
                    >
                      #{String(index + 1).padStart(2, '0')}
                    </Typography>
                    <ListItemIcon
                      sx={{
                        color: statusConfig.hex,
                        minWidth: 40,
                      }}
                    >
                      {statusConfig.icon}
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography
                          sx={{
                            fontFamily: 'var(--mono)',
                            fontWeight: 500,
                            fontSize: '0.92rem',
                            color: '#ffffff',
                          }}
                        >
                          {scan.name}
                        </Typography>
                      }
                      secondary={
                        <Stack direction="row" spacing={1.25} alignItems="center" sx={{ mt: 0.5 }}>
                          <Chip
                            label={statusConfig.label}
                            size="small"
                            color={statusConfig.color}
                            sx={{
                              height: 20,
                              fontSize: '0.68rem',
                              fontWeight: 700,
                            }}
                          />
                          <Typography
                            variant="caption"
                            sx={{ fontFamily: 'var(--mono)', color: 'var(--bone-dim)' }}
                          >
                            {scan.size}
                          </Typography>
                        </Stack>
                      }
                      secondaryTypographyProps={{ component: 'div' }}
                    />
                    <Typography
                      sx={{
                        fontFamily: 'var(--mono)',
                        fontSize: '0.75rem',
                        color: 'var(--muted)',
                        textAlign: 'right',
                      }}
                    >
                      {scan.time}
                    </Typography>
                  </ListItem>
                );
              })}
            </List>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
