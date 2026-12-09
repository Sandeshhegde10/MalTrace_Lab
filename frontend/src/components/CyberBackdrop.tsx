import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function mulberry32(seed: number) {
  let a = seed;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function normalFromHeight(hCanvas: HTMLCanvasElement, strength = 2.0) {
  const W = hCanvas.width;
  const H = hCanvas.height;
  const hCtx = hCanvas.getContext('2d');
  const out = makeCanvas(W, H);
  if (!hCtx) return out;
  const imgData = hCtx.getImageData(0, 0, W, H).data;
  const oCtx = out.getContext('2d');
  if (!oCtx) return out;
  const outImg = oCtx.createImageData(W, H);
  const outData = outImg.data;
  const hAt = (x: number, y: number) =>
    imgData[(((y + H) % H) * W + ((x + W) % W)) * 4] / 255;

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const dx = (hAt(x + 1, y) - hAt(x - 1, y)) * strength;
      const dy = (hAt(x, y + 1) - hAt(x, y - 1)) * strength;
      let nx = -dx;
      let ny = -dy;
      let nz = 1;
      const len = Math.hypot(nx, ny, nz);
      nx /= len;
      ny /= len;
      nz /= len;
      const idx = (y * W + x) * 4;
      outData[idx] = Math.floor((nx * 0.5 + 0.5) * 255);
      outData[idx + 1] = Math.floor((ny * 0.5 + 0.5) * 255);
      outData[idx + 2] = Math.floor((nz * 0.5 + 0.5) * 255);
      outData[idx + 3] = 255;
    }
  }
  oCtx.putImageData(outImg, 0, 0);
  return out;
}

function texCyberGrid() {
  const W = 512;
  const H = 512;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  if (!x) return { map: c, normal: c };

  x.fillStyle = '#020508';
  x.fillRect(0, 0, W, H);

  x.strokeStyle = 'rgba(6, 182, 212, 0.08)';
  x.lineWidth = 1;
  for (let i = 0; i <= W; i += 16) {
    x.beginPath();
    x.moveTo(i, 0);
    x.lineTo(i, H);
    x.stroke();
    x.beginPath();
    x.moveTo(0, i);
    x.lineTo(W, i);
    x.stroke();
  }

  x.strokeStyle = 'rgba(6, 182, 212, 0.28)';
  x.lineWidth = 2;
  for (let i = 0; i <= W; i += 64) {
    x.beginPath();
    x.moveTo(i, 0);
    x.lineTo(i, H);
    x.stroke();
    x.beginPath();
    x.moveTo(0, i);
    x.lineTo(W, i);
    x.stroke();
  }

  x.fillStyle = '#06b6d4';
  for (let i = 0; i <= W; i += 64) {
    for (let j = 0; j <= H; j += 64) {
      x.beginPath();
      x.arc(i, j, 3, 0, Math.PI * 2);
      x.fill();
    }
  }

  x.strokeStyle = 'rgba(59, 130, 246, 0.35)';
  x.lineWidth = 2;
  x.beginPath();
  x.moveTo(64, 128);
  x.lineTo(192, 128);
  x.lineTo(256, 192);
  x.lineTo(384, 192);
  x.moveTo(128, 384);
  x.lineTo(256, 384);
  x.lineTo(320, 320);
  x.lineTo(448, 320);
  x.stroke();

  return { map: c, normal: normalFromHeight(c, 1.8) };
}

function texServerRack() {
  const W = 256;
  const H = 512;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  if (!x) return { map: c, normal: c };

  x.fillStyle = '#060a10';
  x.fillRect(0, 0, W, H);
  const bladeH = 32;
  const rnd = mulberry32(88);
  for (let y = 0; y < H; y += bladeH) {
    x.fillStyle = '#09111c';
    x.fillRect(8, y + 2, W - 16, bladeH - 4);
    x.strokeStyle = 'rgba(6, 182, 212, 0.15)';
    x.strokeRect(8, y + 2, W - 16, bladeH - 4);

    x.fillStyle = '#020508';
    for (let gx = 24; gx < 120; gx += 8) {
      for (let gy = y + 8; gy < y + bladeH - 6; gy += 6) {
        x.fillRect(gx, gy, 3, 2);
      }
    }

    for (let i = 0; i < 4; i++) {
      const rVal = rnd();
      x.fillStyle = rVal > 0.85 ? '#e0231c' : rVal > 0.4 ? '#10b981' : '#06b6d4';
      x.beginPath();
      x.arc(W - 40 + i * 8, y + bladeH / 2, 2, 0, Math.PI * 2);
      x.fill();
    }
  }
  return { map: c, normal: normalFromHeight(c, 1.4) };
}

function texNeuralCore() {
  const S = 512;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  if (!x) return c;

  x.fillStyle = '#040810';
  x.fillRect(0, 0, S, S);
  const cx = S / 2;
  const cy = S / 2;

  x.strokeStyle = 'rgba(6, 182, 212, 0.4)';
  x.lineWidth = 2;
  [60, 110, 160, 210, 240].forEach((r) => {
    x.beginPath();
    x.arc(cx, cy, r, 0, Math.PI * 2);
    x.stroke();
  });

  x.strokeStyle = 'rgba(6, 182, 212, 0.6)';
  x.lineWidth = 1.5;
  x.beginPath();
  x.moveTo(cx - 245, cy);
  x.lineTo(cx + 245, cy);
  x.moveTo(cx, cy - 245);
  x.lineTo(cx, cy + 245);
  x.stroke();

  const grad = x.createRadialGradient(cx, cy, 10, cx, cy, 210);
  grad.addColorStop(0, 'rgba(224, 35, 28, 0.7)');
  grad.addColorStop(1, 'rgba(224, 35, 28, 0.0)');
  x.fillStyle = grad;
  x.beginPath();
  x.moveTo(cx, cy);
  x.arc(cx, cy, 210, -Math.PI / 6, Math.PI / 6);
  x.closePath();
  x.fill();

  x.fillStyle = '#ffffff';
  x.font = '11px monospace';
  x.fillText('AMD // STATIC APK SCANNER', cx - 80, cy - 120);
  x.fillStyle = '#e0231c';
  x.fillText('CLASSIFIER // DREBIN ML CORE', cx - 95, cy + 130);
  x.fillStyle = '#06b6d4';
  x.fillText('TELEMETRY STATUS: ONLINE', cx - 75, cy + 145);
  return c;
}

function texCyberSky() {
  const W = 512;
  const H = 512;
  const c = makeCanvas(W, H);
  const x = c.getContext('2d');
  if (!x) return c;

  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#010306');
  g.addColorStop(0.5, '#030812');
  g.addColorStop(0.85, '#05111e');
  g.addColorStop(1, '#081a2e');
  x.fillStyle = g;
  x.fillRect(0, 0, W, H);

  const rnd = mulberry32(404);
  x.fillStyle = 'rgba(6, 182, 212, 0.6)';
  for (let i = 0; i < 90; i++) {
    const px = rnd() * W;
    const py = rnd() * (H * 0.7);
    x.beginPath();
    x.arc(px, py, rnd() * 1.5, 0, Math.PI * 2);
    x.fill();
  }
  return c;
}

function texGlow(inner: string, outer: string) {
  const S = 256;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  if (!x) return c;

  const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, inner);
  g.addColorStop(0.3, outer);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  return c;
}

function texWisp() {
  const S = 64;
  const c = makeCanvas(S, S);
  const x = c.getContext('2d');
  if (!x) return c;

  const g = x.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.2, '#06b6d4');
  g.addColorStop(0.6, 'rgba(6, 182, 212, 0.4)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g;
  x.fillRect(0, 0, S, S);
  return c;
}

function makeTex(c: HTMLCanvasElement, repeat?: [number, number]) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) {
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  return t;
}

export default function CyberBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [preDone, setPreDone] = useState(false);
  const [prePct, setPrePct] = useState(0);
  const [preMsg, setPreMsg] = useState('INITIALIZING ML TELEMETRY...');

  useEffect(() => {
    const steps = [
      { p: 30, s: 'CONSTRUCTING 3D CYBER NETWORK GRAPH...' },
      { p: 65, s: 'LOADING STATIC APK FEATURE MATRIX...' },
      { p: 100, s: 'SECURITY ENGINE ONLINE' },
    ];
    let idx = 0;
    const timer = window.setInterval(() => {
      if (idx < steps.length) {
        setPrePct(steps[idx].p);
        setPreMsg(steps[idx].s);
        idx += 1;
      } else {
        window.clearInterval(timer);
        window.setTimeout(() => setPreDone(true), 220);
      }
    }, 110);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    document.body.classList.add('cyber-cursor-active');

    let curX = window.innerWidth / 2;
    let curY = window.innerHeight / 2;
    let ringX = curX;
    let ringY = curY;
    let mouseNormX = 0;
    let mouseNormY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      curX = e.clientX;
      curY = e.clientY;
      mouseNormX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseNormY = -(e.clientY / window.innerHeight) * 2 + 1;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${curX - 2.5}px, ${curY - 2.5}px)`;
      }
      const target = e.target as HTMLElement | null;
      if (target && target.closest('a, button, [role="button"], .MuiCard-root, .MuiListItem-root')) {
        document.body.classList.add('cur-hover');
      } else {
        document.body.classList.remove('cur-hover');
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    let renderer: THREE.WebGLRenderer | null = null;
    let animId = 0;

    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: false,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x020508, 0.015);
      scene.background = new THREE.Color(0x020508);

      const camera = new THREE.PerspectiveCamera(
        36,
        window.innerWidth / window.innerHeight,
        0.35,
        250
      );
      scene.add(camera);

      scene.add(new THREE.AmbientLight(0x0a1828, 1.2));
      const cyberSpot = new THREE.SpotLight(0x06b6d4, 3.5, 120, Math.PI / 4, 0.4);
      cyberSpot.position.set(0, 35, 5);
      cyberSpot.target.position.set(0, 5, -45);
      scene.add(cyberSpot);
      scene.add(cyberSpot.target);

      const threatAlertLight = new THREE.PointLight(0xe0231c, 2.2, 55);
      threatAlertLight.position.set(0, 16, -55);
      scene.add(threatAlertLight);

      const sky = new THREE.Mesh(
        new THREE.PlaneGeometry(360, 190),
        new THREE.MeshBasicMaterial({ map: makeTex(texCyberSky()), depthWrite: false, fog: false })
      );
      sky.position.set(0, 62, -110);
      scene.add(sky);

      const gridT = texCyberGrid();
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(90, 140),
        new THREE.MeshStandardMaterial({
          map: makeTex(gridT.map, [16, 24]),
          normalMap: makeTex(gridT.normal, [16, 24]),
          roughness: 0.25,
          metalness: 0.85,
        })
      );
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, 0, -25);
      scene.add(floor);

      const trussMat = new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true });
      for (let z = 0; z > -70; z -= 14) {
        const arch = new THREE.Mesh(new THREE.TorusGeometry(12, 0.15, 6, 24, Math.PI), trussMat);
        arch.position.set(0, 0, z);
        arch.rotation.z = Math.PI;
        scene.add(arch);
      }

      // Server monoliths
      const rackT = texServerRack();
      const rackMat = new THREE.MeshStandardMaterial({
        map: makeTex(rackT.map, [1, 2]),
        normalMap: makeTex(rackT.normal, [1, 2]),
        roughness: 0.55,
        metalness: 0.65,
      });
      [-9.5, 9.5].forEach((x, cIdx) => {
        [-10, -22, -34, -46, -58].forEach((z) => {
          const m = new THREE.Group();
          const body = new THREE.Mesh(new THREE.BoxGeometry(2.4, 12, 3.2), rackMat);
          body.position.y = 6;
          m.add(body);
          const railMat = new THREE.MeshBasicMaterial({ color: cIdx === 0 ? 0x06b6d4 : 0x3b82f6 });
          const leftRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 12.1, 0.08), railMat);
          leftRail.position.set(-1.21, 6, 1.61);
          m.add(leftRail);
          const rightRail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 12.1, 0.08), railMat);
          rightRail.position.set(1.21, 6, 1.61);
          m.add(rightRail);
          m.position.set(x, 0, z);
          scene.add(m);
        });
      });

      // Neural graph nodes
      const graphNodes: Array<{
        mesh: THREE.Mesh;
        cage: THREE.Mesh;
        baseY: number;
        phase: number;
      }> = [];
      const nodeGeo = new THREE.SphereGeometry(0.32, 16, 16);
      const nodeMatCyan = new THREE.MeshBasicMaterial({ color: 0x06b6d4 });
      const nodeMatRed = new THREE.MeshBasicMaterial({ color: 0xe0231c });
      const rnd = mulberry32(1337);
      const positions: THREE.Vector3[] = [];
      for (let i = 0; i < 36; i++) {
        const x = (rnd() - 0.5) * 14;
        const y = 3 + rnd() * 8;
        const z = -15 - rnd() * 35;
        positions.push(new THREE.Vector3(x, y, z));
        const isMal = i % 7 === 0;
        const node = new THREE.Mesh(nodeGeo, isMal ? nodeMatRed : nodeMatCyan);
        node.position.set(x, y, z);
        const cage = new THREE.Mesh(
          new THREE.IcosahedronGeometry(0.55, 1),
          new THREE.MeshBasicMaterial({ color: isMal ? 0xff5a3c : 0x3b82f6, wireframe: true })
        );
        node.add(cage);
        scene.add(node);
        graphNodes.push({ mesh: node, cage, baseY: y, phase: rnd() * Math.PI * 2 });
      }
      const linePositions: number[] = [];
      for (let i = 0; i < 36; i++) {
        for (let j = i + 1; j < 36; j++) {
          if (positions[i].distanceTo(positions[j]) < 8.5) {
            linePositions.push(
              positions[i].x,
              positions[i].y,
              positions[i].z,
              positions[j].x,
              positions[j].y,
              positions[j].z
            );
          }
        }
      }
      const lineGeo = new THREE.BufferGeometry();
      lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      scene.add(
        new THREE.LineSegments(
          lineGeo,
          new THREE.LineBasicMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.28 })
        )
      );

      // Threat core
      const coreGroup = new THREE.Group();
      coreGroup.position.set(0, 16, -55);
      const coreSphere = new THREE.Mesh(
        new THREE.SphereGeometry(6.2, 32, 32),
        new THREE.MeshBasicMaterial({ map: makeTex(texNeuralCore()), transparent: true, opacity: 0.95 })
      );
      coreGroup.add(coreSphere);
      const coreRing1 = new THREE.Mesh(
        new THREE.TorusGeometry(8.2, 0.12, 8, 48),
        new THREE.MeshBasicMaterial({ color: 0x06b6d4, wireframe: true })
      );
      coreGroup.add(coreRing1);
      const coreRing2 = new THREE.Mesh(
        new THREE.TorusGeometry(8.8, 0.12, 8, 48),
        new THREE.MeshBasicMaterial({ color: 0xe0231c, wireframe: true })
      );
      coreRing2.rotation.x = Math.PI / 2;
      coreGroup.add(coreRing2);
      const coreShield = new THREE.Mesh(
        new THREE.IcosahedronGeometry(9.6, 2),
        new THREE.MeshBasicMaterial({
          color: 0x3b82f6,
          wireframe: true,
          transparent: true,
          opacity: 0.45,
        })
      );
      coreGroup.add(coreShield);
      const halo = new THREE.Mesh(
        new THREE.PlaneGeometry(36, 36),
        new THREE.MeshBasicMaterial({
          map: makeTex(texGlow('rgba(6,182,212,0.85)', 'rgba(224,35,28,0.3)')),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          opacity: 0.55,
        })
      );
      halo.position.z = -0.5;
      coreGroup.add(halo);
      scene.add(coreGroup);

      // Data packets
      const N = 360;
      const packetPos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        packetPos[i * 3] = (Math.random() - 0.5) * 32;
        packetPos[i * 3 + 1] = Math.random() * 14;
        packetPos[i * 3 + 2] = -60 + Math.random() * 65;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(packetPos, 3));
      const dataPackets = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({
          size: 0.32,
          map: makeTex(texWisp()),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      scene.add(dataPackets);

      const scanPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(16, 1.2),
        new THREE.MeshBasicMaterial({
          map: makeTex(texGlow('rgba(6,182,212,0.85)', 'rgba(6,182,212,0.05)')),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      scanPlane.rotation.x = -Math.PI / 2;
      scanPlane.position.set(0, 0.25, -20);
      scene.add(scanPlane);

      const currentCamPos = new THREE.Vector3(0, 3.2, 12);
      const currentLookAt = new THREE.Vector3(0, 5.0, -45);
      const targetCamPos = new THREE.Vector3(0, 3.2, 12);
      const targetLookAt = new THREE.Vector3(0, 5.0, -45);

      const handleResize = () => {
        if (!renderer) return;
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener('resize', handleResize);

      let lastTime = performance.now();
      const animate = (now: number) => {
        animId = window.requestAnimationFrame(animate);
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;
        const t = now * 0.001;

        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const scrollProgress = Math.max(0, Math.min(1, window.scrollY / maxScroll));

        targetCamPos.set(
          mouseNormX * 0.55,
          3.2 + scrollProgress * 4.5 + mouseNormY * 0.3,
          12 - scrollProgress * 34
        );
        targetLookAt.set(
          mouseNormX * 0.35,
          5.0 + scrollProgress * 6.5 + mouseNormY * 0.25,
          -45 - scrollProgress * 10
        );

        currentCamPos.lerp(targetCamPos, 0.06);
        currentLookAt.lerp(targetLookAt, 0.06);
        camera.position.copy(currentCamPos);
        camera.lookAt(currentLookAt);

        ringX += (curX - ringX) * 0.18;
        ringY += (curY - ringY) * 0.18;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
        }

        coreSphere.rotation.y = t * 0.25;
        coreRing1.rotation.z = t * 0.4;
        coreRing1.rotation.x = Math.sin(t * 0.3) * 0.2;
        coreRing2.rotation.y = -t * 0.35;
        coreShield.rotation.y = -t * 0.15;
        coreShield.rotation.x = t * 0.1;
        threatAlertLight.intensity = 1.8 + Math.sin(t * 4.0) * 0.5;

        graphNodes.forEach((gn) => {
          gn.mesh.position.y = gn.baseY + Math.sin(t * 1.5 + gn.phase) * 0.25;
          gn.cage.rotation.x = t * 0.6 + gn.phase;
          gn.cage.rotation.y = t * 0.4;
        });

        scanPlane.position.z = -35 + Math.sin(t * 0.6) * 25;

        const pArr = dataPackets.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < N; i++) {
          pArr[i * 3 + 2] += dt * 7.5;
          if (pArr[i * 3 + 2] > 15) {
            pArr[i * 3 + 2] = -65;
            pArr[i * 3] = (Math.random() - 0.5) * 32;
            pArr[i * 3 + 1] = Math.random() * 14;
          }
        }
        dataPackets.geometry.attributes.position.needsUpdate = true;

        renderer?.render(scene, camera);
      };
      animId = window.requestAnimationFrame(animate);

      return () => {
        window.cancelAnimationFrame(animId);
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('mousemove', handleMouseMove);
        document.body.classList.remove('cyber-cursor-active');
        document.body.classList.remove('cur-hover');
        renderer?.dispose();
      };
    } catch {
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        document.body.classList.remove('cyber-cursor-active');
      };
    }
  }, []);

  return (
    <>
      <div id="preloader" className={preDone ? 'is-hidden' : ''}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <span
            style={{
              fontFamily: 'var(--display)',
              fontSize: 14,
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--bone)',
            }}
          >
            ANDROID MALWARE DETECTION · ML SECURITY
          </span>
          <span
            style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              color: 'var(--cyan)',
              letterSpacing: '0.1em',
            }}
          >
            [ STATIC APK ANALYSIS CORE ]
          </span>
        </div>
        <div style={{ maxWidth: 620 }}>
          <div
            style={{
              fontFamily: 'var(--serif)',
              fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: 500,
              lineHeight: 1.15,
              color: 'var(--bone)',
              marginBottom: 16,
            }}
          >
            Static APK analysis down to the exact feature.
          </div>
          <div style={{ fontSize: 14, color: 'var(--bone-dim)', lineHeight: 1.6 }}>
            Initializing machine learning classifier pipeline and 3D telemetry workspace.
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            borderTop: '1px solid var(--line)',
            paddingTop: 20,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--mono)',
              fontSize: 11,
              color: 'var(--muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
            }}
          >
            {preMsg}
          </span>
          <span
            style={{
              fontFamily: 'var(--display)',
              fontSize: 32,
              fontWeight: 600,
              color: 'var(--cyan)',
            }}
          >
            {String(prePct).padStart(2, '0')}%
          </span>
        </div>
      </div>

      <div id="cur-dot" ref={dotRef} />
      <div id="cur-ring" ref={ringRef} />
      <canvas id="gl" ref={canvasRef} />
      <div id="grain" />
      <div id="vignette" />
    </>
  );
}
