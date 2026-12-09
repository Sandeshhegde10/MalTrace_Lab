import { useEffect, useState } from 'react';
import {
  Container,
  Box,
  Typography,
  LinearProgress,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { Check, Autorenew, HourglassEmpty, Cancel } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const processSteps = [
  { label: 'File validation complete' },
  { label: 'Extracting static features...' },
  { label: 'ML model classification' },
];

export default function LoadingPage() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (!localStorage.getItem('scan_in_progress') && !localStorage.getItem('last_scan_result')) {
      navigate('/home', { replace: true });
      return;
    }

    const progressTimer = setInterval(() => {
      setProgress((oldProgress) => {
        if (!localStorage.getItem('scan_in_progress') && localStorage.getItem('last_scan_result')) {
          return 100;
        }
        if (oldProgress >= 92) {
          return 92;
        }
        const diff = Math.random() * 10;
        return Math.min(oldProgress + diff, 92);
      });
    }, 300);

    const stepTimer1 = setTimeout(() => setCurrentStep(1), 1000);
    const stepTimer2 = setTimeout(() => setCurrentStep(2), 2500);

    const pollTimer = setInterval(() => {
      if (!localStorage.getItem('scan_in_progress') && localStorage.getItem('last_scan_result')) {
        setProgress(100);
        setCurrentStep(2);
        clearInterval(pollTimer);
        clearInterval(progressTimer);
        setTimeout(() => navigate('/results'), 300);
      }
    }, 250);

    return () => {
      clearInterval(progressTimer);
      clearInterval(pollTimer);
      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
    };
  }, [navigate]);

  return (
    <Box sx={{ py: { xs: 4, md: 6 }, px: { xs: 2, sm: 3, md: 4 } }}>
      <Container maxWidth="md" sx={{ textAlign: 'center' }}>
        <Box className="cyber-eyebrow" sx={{ justifyContent: 'center', mb: 2 }}>
          STATIC ANALYSIS PIPELINE ACTIVE
        </Box>
        <Typography
          variant="h2"
          sx={{
            fontFamily: 'var(--serif)',
            color: 'var(--bone)',
            fontWeight: 600,
            mb: 4,
            fontSize: { xs: '1.85rem', sm: '2.4rem', md: '3rem' },
          }}
        >
          Analyzing APK File
        </Typography>

        {/* Neural Scanner Core Ring */}
        <Box
          sx={{
            width: { xs: 110, md: 148 },
            height: { xs: 110, md: 148 },
            mx: 'auto',
            mb: 4,
            borderRadius: '50%',
            bgcolor: 'rgba(6, 182, 212, 0.08)',
            border: '1px solid rgba(6, 182, 212, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 36px rgba(6, 182, 212, 0.25)',
          }}
        >
          <Autorenew
            sx={{
              fontSize: { xs: 52, md: 68 },
              color: '#06b6d4',
              animation: 'spin 1.5s linear infinite',
              '@keyframes spin': {
                from: { transform: 'rotate(0deg)' },
                to: { transform: 'rotate(360deg)' },
              },
            }}
          />
        </Box>

        {/* Progress Bar */}
        <Box sx={{ maxWidth: 520, mx: 'auto', mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1, alignItems: 'center' }}>
            <Typography
              sx={{
                fontFamily: 'var(--mono)',
                fontSize: '0.8rem',
                color: 'var(--bone-dim)',
                letterSpacing: '0.08em',
              }}
            >
              {processSteps[currentStep]?.label.toUpperCase()}
            </Typography>
            <Typography
              sx={{
                fontFamily: 'var(--mono)',
                fontSize: '1.2rem',
                fontWeight: 700,
                color: '#06b6d4',
              }}
            >
              {Math.round(progress)}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 8,
              borderRadius: 4,
              bgcolor: 'rgba(6, 182, 212, 0.12)',
              '& .MuiLinearProgress-bar': {
                borderRadius: 4,
                background: 'linear-gradient(90deg, #06b6d4 0%, #3b82f6 100%)',
              },
            }}
          />
        </Box>

        <Typography
          sx={{
            fontFamily: 'var(--mono)',
            fontSize: '0.78rem',
            color: 'var(--muted)',
            mb: 4,
          }}
        >
          ESTIMATED REMAINING: {currentStep === 0 ? '20' : currentStep === 1 ? '10' : '5'}S
        </Typography>

        {/* Pipeline Step Terminal */}
        <Box className="cyber-card" sx={{ p: { xs: 2, sm: 3 }, mb: 4, textAlign: 'left' }}>
          <Typography
            sx={{
              fontFamily: 'var(--mono)',
              fontSize: '0.75rem',
              color: '#06b6d4',
              letterSpacing: '0.16em',
              mb: 2,
            }}
          >
            EXECUTION STAGES
          </Typography>
          <List sx={{ p: 0 }}>
            {processSteps.map((step, index) => {
              const isCompleted = index < currentStep;
              const isActive = index === currentStep;
              return (
                <ListItem
                  key={step.label}
                  sx={{
                    py: 1.5,
                    px: 2,
                    mb: index < processSteps.length - 1 ? 1 : 0,
                    borderRadius: '4px',
                    borderLeft: '2px solid',
                    borderLeftColor: isCompleted
                      ? '#10b981'
                      : isActive
                      ? '#06b6d4'
                      : 'rgba(223, 231, 224, 0.1)',
                    bgcolor: isActive ? 'rgba(6, 182, 212, 0.08)' : 'rgba(2, 6, 10, 0.5)',
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40 }}>
                    {isCompleted ? (
                      <Check sx={{ color: '#10b981' }} />
                    ) : isActive ? (
                      <Autorenew
                        sx={{
                          color: '#06b6d4',
                          animation: 'spin 1.5s linear infinite',
                        }}
                      />
                    ) : (
                      <HourglassEmpty sx={{ color: 'var(--muted)' }} />
                    )}
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Typography
                        sx={{
                          fontFamily: 'var(--mono)',
                          fontSize: '0.88rem',
                          fontWeight: isActive ? 600 : 400,
                          color: isCompleted
                            ? '#10b981'
                            : isActive
                            ? '#ffffff'
                            : 'var(--muted)',
                        }}
                      >
                        {step.label}
                      </Typography>
                    }
                  />
                </ListItem>
              );
            })}
          </List>
        </Box>

        <Button
          variant="contained"
          color="primary"
          size="large"
          startIcon={<Cancel />}
          onClick={() => {
            localStorage.removeItem('scan_in_progress');
            navigate('/home');
          }}
        >
          Cancel Scan
        </Button>
      </Container>
    </Box>
  );
}
