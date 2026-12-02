import { Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { playChime } from '../utils/sound';

export function ThreeNeuralOrb({ fxEnabled, soundEnabled }) {
  const mountRef = useRef(null);
  const pulseRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [pulseCount, setPulseCount] = useState(0);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 380;
    const height = container.clientHeight || 355;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4.4;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Group holding all 3D geometry
    const orbGroup = new THREE.Group();
    scene.add(orbGroup);

    // Outer icosahedron wireframe (#A9AE91)
    const wireGeo = new THREE.IcosahedronGeometry(1.18, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0xdccbfa,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    orbGroup.add(wireMesh);

    // Inner glowing crystal (#858B68)
    const coreGeo = new THREE.OctahedronGeometry(0.66, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xf49b91,
      emissive: 0xe2705f,
      emissiveIntensity: 0.9,
      roughness: 0.25,
      metalness: 0.65,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    orbGroup.add(coreMesh);

    // Orbital accent ring (#626C49)
    const ringGeo = new THREE.TorusGeometry(1.52, 0.018, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xe2705f,
      transparent: true,
      opacity: 0.6,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = Math.PI / 8;
    orbGroup.add(ringMesh);

    // Floating particle halo
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const c1 = new THREE.Color(0xf49b91);
    const c2 = new THREE.Color(0xdccbfa);
    const c3 = new THREE.Color(0xe2705f);
    const palette = [c1, c2, c3];

    for (let i = 0; i < particleCount; i++) {
      const r = 1.55 + Math.random() * 0.75;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const chosen = palette[i % palette.length];
      colors[i * 3] = chosen.r;
      colors[i * 3 + 1] = chosen.g;
      colors[i * 3 + 2] = chosen.b;
    }

    const ptsGeo = new THREE.BufferGeometry();
    ptsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    ptsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const ptsMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
    });
    const points = new THREE.Points(ptsGeo, ptsMat);
    orbGroup.add(points);

    // Lighting
    const ambient = new THREE.AmbientLight(0xfff6ec, 1.4);
    const pointPurple = new THREE.PointLight(0xf49b91, 6, 12);
    pointPurple.position.set(2.5, 2.2, 3);
    const pointPink = new THREE.PointLight(0xdccbfa, 5, 12);
    pointPink.position.set(-2.5, -2.0, 2.4);
    scene.add(ambient, pointPurple, pointPink);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 355;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const observer = new ResizeObserver(handleResize);
    observer.observe(container);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const delta = clock.getDelta();
      const speed = fxEnabled ? 1 : 0.25;

      pulseRef.current = Math.max(0, pulseRef.current - delta * 2.2);
      const boost = 1 + pulseRef.current * 0.22;

      orbGroup.scale.setScalar(boost);
      wireMesh.rotation.y += delta * (0.28 + pulseRef.current * 1.4) * speed;
      wireMesh.rotation.x += delta * 0.14 * speed;

      coreMesh.rotation.y -= delta * (0.55 + pulseRef.current * 2.0) * speed;
      coreMesh.rotation.z += delta * 0.22 * speed;

      ringMesh.rotation.z += delta * 0.35 * speed;
      points.rotation.y += delta * 0.12 * speed;

      // Subtle pointer follow
      orbGroup.rotation.x += (pointerRef.current.y * 0.35 - orbGroup.rotation.x) * 0.06;
      orbGroup.rotation.y += (pointerRef.current.x * 0.45 - orbGroup.rotation.y) * 0.06;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      wireGeo.dispose();
      wireMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ptsGeo.dispose();
      ptsMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [fxEnabled]);

  const triggerPulse = () => {
    pulseRef.current = 1;
    setPulseCount((c) => {
      const next = c + 1;
      playChime(soundEnabled, 587.33 + (next % 4) * 55);
      return next;
    });
  };

  if (webglError) {
    return (
      <div className="code-dna-box" style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <p style={{ color: 'var(--secondary)' }}>3D WebGL preview unavailable on this device.</p>
      </div>
    );
  }

  return (
    <div
      style={{ position: 'relative', width: '100%', height: '100%' }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointerRef.current = {
          x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
          y: -(((e.clientY - rect.top) / rect.height) * 2 - 1),
        };
      }}
      onMouseLeave={() => {
        pointerRef.current = { x: 0, y: 0 };
      }}
      onClick={triggerPulse}
    >
      <div ref={mountRef} style={{ width: '100%', height: '100%', cursor: 'pointer' }} />

      <div className="sandbox-overlay-top">
        <span className="sandbox-chip">Three.js WebGL · Move &amp; Click</span>
        <span className="sandbox-chip" style={{ color: 'var(--accent)', borderColor: 'rgba(217, 203, 179,0.28)' }}>
          Pulses: {pulseCount}
        </span>
      </div>

      <div className="sandbox-overlay-bottom">
        <span className="sandbox-chip">Interactive 3D Core</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            triggerPulse();
          }}
          className="btn-primary"
          style={{ padding: '0.45rem 0.85rem', fontSize: '0.75rem', borderRadius: '0.75rem' }}
        >
          <Sparkles size={14} />
          <span>Pulse 3D Core</span>
        </button>
      </div>
    </div>
  );
}
