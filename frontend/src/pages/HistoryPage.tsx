import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Button,
  Chip,
  TableContainer,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import HomeIcon from '@mui/icons-material/Home';
import HistoryIcon from '@mui/icons-material/History';

const defaultHistory = [
  { id: 1, fileName: 'app1.apk', date: '2025-10-24', result: 'Benign', confidence: '95%' },
  { id: 2, fileName: 'app2.apk', date: '2025-10-23', result: 'Malicious', confidence: '98%' },
  { id: 3, fileName: 'game.apk', date: '2025-10-22', result: 'Benign', confidence: '92%' },
  { id: 4, fileName: 'utility.apk', date: '2025-10-21', result: 'Suspicious', confidence: '87%' },
];

export default function HistoryPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('scan_history') || 'null');
      if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {
      // fallback to defaults
    }
    return defaultHistory;
  });

  const getResultColor = (result: string): 'success' | 'error' | 'warning' | 'default' => {
    const colors: Record<string, 'success' | 'error' | 'warning'> = {
      Benign: 'success',
      Malicious: 'error',
      Suspicious: 'warning',
    };
    return colors[result] || 'default';
  };

  const getBorderHex = (result: string) =>
    result === 'Malicious' ? '#e0231c' : result === 'Suspicious' ? '#c9a24a' : '#10b981';

  return (
    <Box sx={{ py: { xs: 3, sm: 5 }, px: { xs: 2, sm: 3, md: 4 } }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box className="cyber-eyebrow" sx={{ mb: 1.5 }}>
            TELEMETRY ARCHIVE // AUDIT LOG
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontFamily: 'var(--serif)',
              color: 'var(--bone)',
              fontWeight: 600,
              fontSize: { xs: '2rem', sm: '2.75rem', md: '3.25rem' },
              mb: 1.5,
            }}
          >
            Scan History
          </Typography>
          <Stack direction="row" spacing={1.5} alignItems="center" flexWrap="wrap">
            <Typography sx={{ color: 'var(--bone-dim)' }}>
              Review your past Android APK malware detection scans
            </Typography>
            <Chip
              icon={<HistoryIcon sx={{ fontSize: 15 }} />}
              label={`${history.length} TOTAL SCANS`}
              size="small"
              sx={{
                bgcolor: 'rgba(6, 182, 212, 0.1)',
                color: '#06b6d4',
                border: '1px solid rgba(6, 182, 212, 0.3)',
              }}
            />
          </Stack>
        </Box>

        {/* Table Card */}
        <Box className="cyber-card" sx={{ mb: 4 }}>
          {history.length > 0 ? (
            <TableContainer>
              <Table sx={{ minWidth: { xs: 300, sm: 650 } }}>
                <TableHead>
                  <TableRow sx={{ bgcolor: 'rgba(6, 182, 212, 0.04)' }}>
                    {['FILE NAME', 'DATE', 'RESULT', 'CONFIDENCE'].map((col, idx) => (
                      <TableCell
                        key={col}
                        sx={{
                          fontFamily: 'var(--mono)',
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          letterSpacing: '0.14em',
                          color: '#06b6d4',
                          borderBottom: '1px solid var(--line)',
                          display:
                            idx === 1
                              ? { xs: 'none', sm: 'table-cell' }
                              : idx === 3
                              ? { xs: 'none', md: 'table-cell' }
                              : 'table-cell',
                        }}
                      >
                        {col}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {history.map((scan, index) => (
                    <TableRow
                      key={scan.id}
                      sx={{
                        borderLeft: `2px solid ${getBorderHex(scan.result)}`,
                        borderBottom:
                          index === history.length - 1 ? 'none' : '1px solid var(--line-soft)',
                        transition: 'background 0.2s ease',
                        '&:hover': {
                          bgcolor: 'rgba(6, 182, 212, 0.06)',
                        },
                      }}
                    >
                      <TableCell
                        sx={{
                          fontFamily: 'var(--mono)',
                          fontWeight: 500,
                          color: '#ffffff',
                          borderBottom: 'inherit',
                        }}
                      >
                        {scan.fileName}
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: 'var(--mono)',
                          color: 'var(--bone-dim)',
                          display: { xs: 'none', sm: 'table-cell' },
                          borderBottom: 'inherit',
                        }}
                      >
                        {scan.date}
                      </TableCell>
                      <TableCell sx={{ borderBottom: 'inherit' }}>
                        <Chip
                          label={scan.result.toUpperCase()}
                          color={getResultColor(scan.result)}
                          size="small"
                          sx={{ fontWeight: 700, fontSize: '0.7rem' }}
                        />
                      </TableCell>
                      <TableCell
                        sx={{
                          fontFamily: 'var(--mono)',
                          fontWeight: 600,
                          color: 'var(--bone)',
                          display: { xs: 'none', md: 'table-cell' },
                          borderBottom: 'inherit',
                        }}
                      >
                        {scan.confidence}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <Box sx={{ textAlign: 'center', py: 7, px: 3 }}>
              <HistoryIcon sx={{ fontSize: 64, color: 'var(--muted)', mb: 2 }} />
              <Typography variant="h6" sx={{ color: 'var(--bone)', mb: 1 }}>
                No scan history yet
              </Typography>
              <Typography sx={{ color: 'var(--bone-dim)', mb: 3 }}>
                Upload an APK file to start scanning
              </Typography>
              <Button
                variant="contained"
                color="primary"
                onClick={() => navigate('/home')}
                startIcon={<HomeIcon />}
              >
                Go to Home
              </Button>
            </Box>
          )}
        </Box>

        {/* Actions */}
        {history.length > 0 && (
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" sx={{ mb: 5 }}>
            <Button
              variant="contained"
              color="primary"
              startIcon={<DeleteOutlineIcon />}
              onClick={() => {
                localStorage.removeItem('scan_history');
                setHistory([]);
              }}
            >
              Clear History
            </Button>
            <Button
              variant="outlined"
              color="primary"
              startIcon={<HomeIcon />}
              onClick={() => navigate('/home')}
            >
              Back to Home
            </Button>
          </Stack>
        )}

      </Container>
    </Box>
  );
}
