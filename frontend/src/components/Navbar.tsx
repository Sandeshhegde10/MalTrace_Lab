import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { Home, History, Settings, Info, Assessment, Bolt } from '@mui/icons-material';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

const DOCK_VARIANTS = ['atd-sable', 'atd-modern', 'atd-glass', 'atd-retro'] as const;

const NAV_ITEMS = [
  { label: 'Home', path: '/home', icon: <Home sx={{ fontSize: 15 }} /> },
  { label: 'Results', path: '/results', icon: <Assessment sx={{ fontSize: 15 }} /> },
  { label: 'History', path: '/history', icon: <History sx={{ fontSize: 15 }} /> },
  { label: 'Settings', path: '/settings', icon: <Settings sx={{ fontSize: 15 }} /> },
  { label: 'About', path: '/about', icon: <Info sx={{ fontSize: 15 }} /> },
];

export default function Navbar({ darkMode: _darkMode, setDarkMode: _setDarkMode }: NavbarProps) {
  void _darkMode;
  void _setDarkMode;
  const navigate = useNavigate();
  const location = useLocation();
  const [variantIdx, setVariantIdx] = useState(0);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const physics = {
      proximity: 122,
      spring: 0.19,
      damping: 0.7,
      drop: 3.5,
    };

    const states = NAV_ITEMS.map((_, idx) => ({
      idx,
      curScale: 1,
      targetScale: 1,
      vel: 0,
      dropVal: 0,
    }));

    // Include CTA button in proximity animation
    states.push({
      idx: NAV_ITEMS.length,
      curScale: 1,
      targetScale: 1,
      vel: 0,
      dropVal: 0,
    });

    const handleMove = (e: MouseEvent) => {
      states.forEach((st) => {
        const el = itemRefs.current[st.idx];
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
        if (dist < physics.proximity) {
          const factor = 1 - dist / physics.proximity;
          st.targetScale = 1 + factor * 0.22;
          st.dropVal = factor * physics.drop;
        } else {
          st.targetScale = 1;
          st.dropVal = 0;
        }
      });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    let raf = 0;
    const tick = () => {
      raf = window.requestAnimationFrame(tick);
      states.forEach((st) => {
        const el = itemRefs.current[st.idx];
        if (!el) return;
        const force = (st.targetScale - st.curScale) * physics.spring;
        st.vel = st.vel * physics.damping + force;
        st.curScale += st.vel;
        el.style.transform = `scale(${st.curScale}) translateY(${st.dropVal}px)`;
      });
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  const currentVariant = DOCK_VARIANTS[variantIdx];

  return (
    <>
      <Box
        component="header"
        id="top-dock-wrapper"
        sx={{
          position: 'fixed',
          top: 16,
          left: 0,
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          zIndex: 90,
          pointerEvents: 'none',
          px: 1.5,
        }}
      >
        <Box
          component="nav"
          className={`top-dock-bar ${currentVariant}`}
          sx={{
            maxWidth: '100%',
            overflow: 'visible',
          }}
        >
          {NAV_ITEMS.map((item, idx) => {
            const isActive = location.pathname === item.path;
            return (
              <Box
                component="button"
                type="button"
                key={item.path}
                ref={(el: HTMLButtonElement | null) => {
                  itemRefs.current[idx] = el;
                }}
                onClick={() => navigate(item.path)}
                className={`dock-item ${isActive ? 'active' : ''}`}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: 40,
                  px: { xs: 1.25, sm: 1.5 },
                  borderRadius: '9999px',
                  border: 0,
                  background: isActive ? 'rgba(6, 182, 212, 0.14)' : 'transparent',
                  color: isActive ? '#ffffff' : 'var(--bone-dim)',
                  fontFamily: 'var(--display)',
                  fontSize: { xs: 11, sm: 12 },
                  fontWeight: 500,
                  letterSpacing: '0.05em',
                  whiteSpace: 'nowrap',
                  gap: 0.85,
                  cursor: 'pointer',
                  transition: 'color 0.15s, background-color 0.15s',
                  '&:hover': {
                    color: '#ffffff',
                    backgroundColor: 'rgba(6, 182, 212, 0.12)',
                  },
                }}
              >
                {item.icon}
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                  {item.label}
                </Box>
              </Box>
            );
          })}

          <Box
            component="button"
            type="button"
            ref={(el: HTMLButtonElement | null) => {
              itemRefs.current[NAV_ITEMS.length] = el;
            }}
            onClick={() => navigate('/home')}
            className="dock-item"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: 40,
              px: { xs: 1.5, sm: 2 },
              ml: 0.75,
              borderRadius: '9999px',
              border: 0,
              backgroundColor: 'var(--vermilion)',
              color: '#ffffff',
              fontFamily: 'var(--display)',
              fontSize: { xs: 11, sm: 12 },
              fontWeight: 600,
              letterSpacing: '0.06em',
              whiteSpace: 'nowrap',
              gap: 0.75,
              cursor: 'pointer',
              boxShadow: '0 2px 12px rgba(224, 35, 28, 0.5)',
              '&:hover': {
                backgroundColor: '#f02820',
              },
            }}
          >
            <Bolt sx={{ fontSize: 15 }} />
            <span>Scan APK</span>
          </Box>
        </Box>
      </Box>

      {/* Variant Switcher Pill */}
      <Box
        component="button"
        type="button"
        onClick={() => setVariantIdx((i) => (i + 1) % DOCK_VARIANTS.length)}
        title="Toggle Dock Theme (Sable, Modern, Glass, Retro)"
        sx={{
          position: 'fixed',
          top: 18,
          right: 24,
          zIndex: 92,
          display: { xs: 'none', md: 'flex' },
          alignItems: 'center',
          gap: 0.85,
          px: 1.25,
          py: 0.65,
          background: 'rgba(5, 11, 18, 0.8)',
          backdropFilter: 'blur(12px)',
          border: '1px solid var(--line)',
          borderRadius: '20px',
          fontFamily: 'var(--mono)',
          fontSize: 11,
          color: 'var(--bone-dim)',
          cursor: 'pointer',
          transition: 'all 0.2s',
          '&:hover': {
            borderColor: 'var(--cyan)',
            color: '#ffffff',
            boxShadow: '0 0 12px rgba(6, 182, 212, 0.2)',
          },
        }}
      >
        <Box
          component="span"
          sx={{
            width: 6,
            height: 6,
            borderRadius: '50%',
            backgroundColor: 'var(--cyan)',
            boxShadow: '0 0 6px var(--cyan)',
          }}
        />
        <span>THEME: {currentVariant.replace('atd-', '').toUpperCase()}</span>
      </Box>
    </>
  );
}
