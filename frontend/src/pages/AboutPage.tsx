import { Container, Typography, Box, Stack, Chip } from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import SpeedIcon from '@mui/icons-material/Speed';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DevicesIcon from '@mui/icons-material/Devices';

export default function AboutPage() {
  const features = [
    {
      icon: <SecurityIcon sx={{ fontSize: 22, color: '#06b6d4' }} />,
      title: 'Static Analysis',
      description: 'Analyze APKs up to 100MB without execution',
    },
    {
      icon: <SpeedIcon sx={{ fontSize: 22, color: '#06b6d4' }} />,
      title: 'High Accuracy',
      description: 'Up to 98.1% F1-Score across multiple datasets',
    },
    {
      icon: <VisibilityIcon sx={{ fontSize: 22, color: '#06b6d4' }} />,
      title: 'Explainable AI',
      description: 'Interactive visualizations with SHAP/LIME',
    },
    {
      icon: <DevicesIcon sx={{ fontSize: 22, color: '#06b6d4' }} />,
      title: 'Responsive Design',
      description: 'Optimized for all devices and screen sizes',
    },
  ];

  return (
    <Box sx={{ py: { xs: 3, sm: 5 }, px: { xs: 2, sm: 3, md: 4 } }}>
      <Container maxWidth="lg">
        {/* Hero */}
        <Box sx={{ mb: 5, maxWidth: 880 }}>
          <Box className="cyber-eyebrow" sx={{ mb: 1.5 }}>
            RESEARCH FOUNDATION &amp; ARCHITECTURE
          </Box>
          <Typography
            variant="h2"
            sx={{
              fontFamily: 'var(--serif)',
              color: 'var(--bone)',
              fontWeight: 600,
              fontSize: { xs: '2rem', sm: '2.75rem', md: '3.5rem' },
              mb: 1.5,
            }}
          >
            Android Malware Detection
          </Typography>
          <Typography sx={{ color: 'var(--bone-dim)', fontSize: '1.1rem', mb: 3 }}>
            AI-Powered Security Analysis Platform
          </Typography>
          <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ gap: 1 }}>
            {['Machine Learning', 'React', 'Python'].map((tag) => (
              <Chip
                key={tag}
                label={tag}
                size="small"
                sx={{
                  bgcolor: 'rgba(6, 182, 212, 0.08)',
                  color: '#06b6d4',
                  border: '1px solid rgba(6, 182, 212, 0.3)',
                }}
              />
            ))}
            <Chip
              label="98.1% Accuracy"
              size="small"
              sx={{
                bgcolor: 'rgba(16, 185, 129, 0.14)',
                color: '#10b981',
                border: '1px solid rgba(16, 185, 129, 0.35)',
              }}
            />
          </Stack>
        </Box>

        {/* Split Editorial Overview */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 3,
            mb: 5,
          }}
        >
          <Box className="cyber-card cyber-card-red" sx={{ p: { xs: 3, md: 4 } }}>
            <Typography
              sx={{
                fontFamily: 'var(--mono)',
                fontSize: '0.7rem',
                color: '#e0231c',
                letterSpacing: '0.18em',
                mb: 1.5,
              }}
            >
              PROJECT ORIGIN
            </Typography>
            <Typography variant="h5" sx={{ fontFamily: 'var(--serif)', color: '#ffffff', mb: 2 }}>
              About the Project
            </Typography>
            <Typography sx={{ color: 'var(--bone-dim)', lineHeight: 1.75 }}>
              Welcome to the <strong style={{ color: '#fff' }}>Android Malware Detection</strong>{' '}
              platform, developed by{' '}
              <strong style={{ color: '#fff' }}>Team Limitless Legends</strong> —{' '}
              <strong style={{ color: '#fff' }}>Sandesh</strong>,{' '}
              <strong style={{ color: '#fff' }}>Likhit</strong>,{' '}
              <strong style={{ color: '#fff' }}>Amogh</strong>, and{' '}
              <strong style={{ color: '#fff' }}>Manomaya</strong> from{' '}
              <strong style={{ color: '#fff' }}>BMS College of Engineering</strong>. This
              application transforms machine learning malware research into an accessible,
              interactive security platform.
            </Typography>
          </Box>

          <Box className="cyber-card" sx={{ p: { xs: 3, md: 4 } }}>
            <Typography
              sx={{
                fontFamily: 'var(--mono)',
                fontSize: '0.7rem',
                color: '#06b6d4',
                letterSpacing: '0.18em',
                mb: 1.5,
              }}
            >
              ML STACK &amp; DATASETS
            </Typography>
            <Typography variant="h5" sx={{ fontFamily: 'var(--serif)', color: '#ffffff', mb: 2 }}>
              Detection Architecture
            </Typography>
            <Typography sx={{ color: 'var(--bone-dim)', lineHeight: 1.75 }}>
              Built with <strong style={{ color: '#fff' }}>React</strong> and{' '}
              <strong style={{ color: '#fff' }}>Material-UI</strong>, integrated with a{' '}
              <strong style={{ color: '#fff' }}>Python</strong> backend using{' '}
              <strong style={{ color: '#fff' }}>Scikit-learn</strong>,{' '}
              <strong style={{ color: '#fff' }}>XGBoost</strong>, and{' '}
              <strong style={{ color: '#fff' }}>Androguard</strong> to analyze APKs with{' '}
              <strong style={{ color: '#06b6d4' }}>up to 98.1% F1-Score</strong> across{' '}
              <strong style={{ color: '#fff' }}>Drebin</strong> (15K+ samples) and{' '}
              <strong style={{ color: '#fff' }}>CICAndMal2017</strong> (426K+ samples).
            </Typography>
          </Box>
        </Box>

        {/* Key Features Grid */}
        <Box sx={{ mb: 5 }}>
          <Box className="cyber-eyebrow" sx={{ mb: 1.5 }}>
            CORE CAPABILITIES
          </Box>
          <Typography
            variant="h4"
            sx={{ fontFamily: 'var(--serif)', color: 'var(--bone)', fontWeight: 600, mb: 3 }}
          >
            Key Features
          </Typography>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
              gap: 2.5,
            }}
          >
            {features.map((feature) => (
              <Box
                key={feature.title}
                className="cyber-card"
                sx={{
                  p: 3,
                  transition: 'transform 0.25s ease, border-color 0.25s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: 'var(--cyan)',
                  },
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '6px',
                    bgcolor: 'rgba(6, 182, 212, 0.1)',
                    border: '1px solid rgba(6, 182, 212, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  {feature.icon}
                </Box>
                <Typography sx={{ fontFamily: 'var(--display)', fontWeight: 600, color: '#fff', mb: 1 }}>
                  {feature.title}
                </Typography>
                <Typography sx={{ fontSize: '0.88rem', color: 'var(--bone-dim)' }}>
                  {feature.description}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

      </Container>
    </Box>
  );
}
