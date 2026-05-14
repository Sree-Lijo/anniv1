import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import * as THREE from 'three';
import './HeroSection.css';

/* ─── Three.js Scene ─────────────────────────────────────────── */
function initThreeScene(canvas) {
  const W = canvas.clientWidth, H = canvas.clientHeight;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(W, H);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ReinhardToneMapping;
  renderer.toneMappingExposure = 1.5;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0a0300, 0.035);

  const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 200);
  camera.position.set(0, 2, 14);
  camera.lookAt(0, 1, 0);

  /* ── Lights ─────────────────────────────────── */
  const ambient = new THREE.AmbientLight(0x1a0800, 0.8);
  scene.add(ambient);

  const fireLight = new THREE.PointLight(0xff6a00, 6, 20);
  fireLight.position.set(0, 3, 0);
  scene.add(fireLight);

  const rimLight = new THREE.DirectionalLight(0xffa040, 2);
  rimLight.position.set(-5, 8, -3);
  scene.add(rimLight);

  const fillLight = new THREE.PointLight(0xc9872a, 3, 18);
  fillLight.position.set(4, 0, 4);
  scene.add(fillLight);

  const underLight = new THREE.PointLight(0xff3300, 2, 10);
  underLight.position.set(0, -2, 0);
  scene.add(underLight);

  /* ── Pedestal ───────────────────────────────── */
  const pedestalGroup = new THREE.Group();

  const tierDefs = [
    { ry: 3.2, h: 0.35, y: -2.5 },
    { ry: 2.7, h: 0.45, y: -2.0 },
    { ry: 2.2, h: 0.5,  y: -1.4 },
    { ry: 1.8, h: 0.6,  y: -0.75 },
  ];

  const pedestalMat = new THREE.MeshStandardMaterial({
    color: 0x1a0f00,
    metalness: 0.8,
    roughness: 0.4,
    emissive: 0x200800,
    emissiveIntensity: 0.3,
  });
  const goldEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xc9872a,
    metalness: 1,
    roughness: 0.2,
    emissive: 0x7a4000,
    emissiveIntensity: 0.5,
  });

  tierDefs.forEach(({ ry, h, y }) => {
    const geo = new THREE.CylinderGeometry(ry, ry + 0.1, h, 64);
    const mesh = new THREE.Mesh(geo, pedestalMat);
    mesh.position.y = y;
    mesh.receiveShadow = true;
    pedestalGroup.add(mesh);

    const edgeGeo = new THREE.TorusGeometry(ry, 0.04, 8, 64);
    const edge = new THREE.Mesh(edgeGeo, goldEdgeMat);
    edge.rotation.x = Math.PI / 2;
    edge.position.y = y + h / 2;
    pedestalGroup.add(edge);
  });

  /* ── Rings on pedestal ──────────────────────── */
  for (let i = 0; i < 4; i++) {
    const r = 1.0 + i * 0.55;
    const ringGeo = new THREE.TorusGeometry(r, 0.015, 6, 64);
    const ring = new THREE.Mesh(ringGeo, goldEdgeMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -2.48;
    ring.userData.baseR = r;
    ring.userData.ringIndex = i;
    pedestalGroup.add(ring);
  }

  scene.add(pedestalGroup);

  /* ── "15" Digit Geometry ────────────────────── */
  const numberGroup = new THREE.Group();
  numberGroup.position.set(0, -0.5, 0.3);

  const numberMat = new THREE.MeshStandardMaterial({
    color: 0xd4a020,
    metalness: 1.0,
    roughness: 0.05,
    emissive: 0xb87000,
    emissiveIntensity: 1.2,
  });

  function makeDigitBlock(w, h, d, x, y) {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(g, numberMat);
    m.position.set(x, y, 0);
    m.castShadow = true;
    numberGroup.add(m);
  }

  // "1"
  makeDigitBlock(0.25, 2.2, 0.3, -1.4, 0.1);
  makeDigitBlock(0.5, 0.25, 0.3, -1.27, 1.15);

  // "5" — top horiz
  makeDigitBlock(0.85, 0.22, 0.3, -0.575, 1.1);
  // left top vert
  makeDigitBlock(0.22, 0.55, 0.3, -0.97, 0.73);
  // middle horiz
  makeDigitBlock(0.85, 0.22, 0.3, -0.575, 0.24);
  // right bottom vert
  makeDigitBlock(0.22, 0.55, 0.3, -0.18, -0.19);
  // bottom horiz
  makeDigitBlock(0.85, 0.22, 0.3, -0.575, -0.62);

  scene.add(numberGroup);

  /* ── "TH" superscript placeholder ──────────── */
  const thGeo = new THREE.BoxGeometry(0.5, 0.22, 0.15);
  const thMesh = new THREE.Mesh(thGeo, new THREE.MeshStandardMaterial({
    color: 0xf0c060, metalness: 1, roughness: 0.1, emissive: 0xc08000, emissiveIntensity: 0.8,
  }));
  thMesh.position.set(0.55, 1.3, 0.3);
  scene.add(thMesh);

  /* ── "ANNIVERSARY" plate ─────────────────────  */
  const plateMat = new THREE.MeshStandardMaterial({
    color: 0x0d0700, metalness: 0.6, roughness: 0.5,
    emissive: 0x1a0a00, emissiveIntensity: 0.4,
  });
  const plateGeo = new THREE.BoxGeometry(5.0, 0.55, 0.2);
  const plate = new THREE.Mesh(plateGeo, plateMat);
  plate.position.set(0, -2.15, 1.5);
  scene.add(plate);

  const plateEdge = new THREE.Mesh(
    new THREE.BoxGeometry(5.1, 0.65, 0.05),
    goldEdgeMat
  );
  plateEdge.position.set(0, -2.15, 1.62);
  scene.add(plateEdge);

  /* ── Phoenix Body (procedural) ─────────────── */
  const phoenixGroup = new THREE.Group();
  phoenixGroup.position.set(0, 2.2, 0);

  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0xcc3300,
    metalness: 0.3,
    roughness: 0.6,
    emissive: 0xff4400,
    emissiveIntensity: 0.7,
  });
  const wingMat = new THREE.MeshStandardMaterial({
    color: 0xee5500,
    metalness: 0.2,
    roughness: 0.7,
    emissive: 0xff6600,
    emissiveIntensity: 0.6,
    side: THREE.DoubleSide,
  });
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0xff2200,
    metalness: 0.1,
    roughness: 0.8,
    emissive: 0xff5500,
    emissiveIntensity: 0.8,
    side: THREE.DoubleSide,
  });

  // Body
  const bodyGeo = new THREE.SphereGeometry(0.55, 16, 12);
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.scale.set(1, 1.3, 0.9);
  phoenixGroup.add(body);

  // Head
  const headGeo = new THREE.SphereGeometry(0.3, 12, 10);
  const head = new THREE.Mesh(headGeo, bodyMat);
  head.position.set(0.45, 0.55, 0.1);
  head.scale.set(1, 1.1, 0.9);
  phoenixGroup.add(head);

  // Beak
  const beakGeo = new THREE.ConeGeometry(0.07, 0.3, 8);
  const beakMat = new THREE.MeshStandardMaterial({ color: 0xffcc00, metalness: 0.8, roughness: 0.2 });
  const beak = new THREE.Mesh(beakGeo, beakMat);
  beak.rotation.z = -Math.PI / 2;
  beak.position.set(0.78, 0.55, 0.1);
  phoenixGroup.add(beak);

  // Wings (left and right using custom shape)
  function makeWing(side) {
    const wingGroup = new THREE.Group();
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(1.2, 0.8, 2.5, 1.5, 3.5, 0.6);
    shape.bezierCurveTo(3.0, 0.2, 2.2, -0.5, 1.5, -0.8);
    shape.bezierCurveTo(1.0, -1.2, 0.4, -0.6, 0, 0);

    const geo = new THREE.ShapeGeometry(shape, 20);
    const wing = new THREE.Mesh(geo, wingMat);
    wing.position.set(0, 0.1, 0);

    // Wing feathers (thin quills)
    for (let f = 0; f < 6; f++) {
      const t = f / 5;
      const fGeo = new THREE.PlaneGeometry(0.08, 0.6 + t * 0.3);
      const feather = new THREE.Mesh(fGeo, new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(0.04 - t * 0.02, 1, 0.35 + t * 0.1),
        emissive: new THREE.Color().setHSL(0.05, 1, 0.2),
        emissiveIntensity: 0.6,
        side: THREE.DoubleSide,
      }));
      feather.position.set(0.6 + t * 2.2, -0.4 - t * 0.2, 0.02);
      feather.rotation.z = -0.3 + t * 0.15;
      wingGroup.add(feather);
    }

    wingGroup.add(wing);
    if (side === 'left') {
      wingGroup.scale.x = -1;
      wingGroup.position.set(-0.15, 0.1, 0);
    } else {
      wingGroup.position.set(0.15, 0.1, 0);
    }
    return wingGroup;
  }

  const rightWing = makeWing('right');
  const leftWing = makeWing('left');
  phoenixGroup.add(rightWing, leftWing);

  // Tail feathers
  function makeTailFeather(angle, length, color) {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.15, -length * 0.3, 0.2, -length * 0.7, 0.05, -length);
    shape.bezierCurveTo(-0.05, -length * 0.7, -0.15, -length * 0.3, 0, 0);
    const geo = new THREE.ShapeGeometry(shape, 12);
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
      color, emissive: color, emissiveIntensity: 0.5, side: THREE.DoubleSide,
    }));
    m.rotation.z = angle;
    m.position.set(-0.1, -0.5, 0);
    return m;
  }

  const tailGroup = new THREE.Group();
  tailGroup.position.set(-0.3, -0.2, 0);
  const tailColors = [0xff2200, 0xff4400, 0xff6600, 0xff8800, 0xffaa00];
  for (let i = 0; i < 7; i++) {
    const ang = (-0.6 + i * 0.2) - Math.PI / 2;
    const c = tailColors[Math.floor(Math.random() * tailColors.length)];
    tailGroup.add(makeTailFeather(ang, 1.2 + Math.random() * 0.6, c));
  }
  phoenixGroup.add(tailGroup);

  // Legs / talons
  function makeLeg(x) {
    const g = new THREE.Group();
    const legGeo = new THREE.CylinderGeometry(0.04, 0.035, 0.45, 6);
    const legMesh = new THREE.Mesh(legGeo, new THREE.MeshStandardMaterial({ color: 0x8b4513, roughness: 0.8 }));
    legMesh.position.y = -0.22;
    g.add(legMesh);
    for (let t = -1; t <= 1; t++) {
      const tGeo = new THREE.ConeGeometry(0.025, 0.25, 6);
      const toe = new THREE.Mesh(tGeo, beakMat);
      toe.rotation.z = Math.PI / 2 + t * 0.5;
      toe.position.set(t * 0.15, -0.42, 0.05);
      g.add(toe);
    }
    g.position.set(x, -0.6, 0.1);
    return g;
  }
  phoenixGroup.add(makeLeg(0.2), makeLeg(-0.2));

  scene.add(phoenixGroup);

  /* ── Fire Particles ──────────────────────────── */
  const particleCount = 1800;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);
  const velocities = new Float32Array(particleCount * 3);
  const lifetimes = new Float32Array(particleCount);

  const fireColors = [
    new THREE.Color(0xff4400),
    new THREE.Color(0xff7700),
    new THREE.Color(0xffcc00),
    new THREE.Color(0xff2200),
    new THREE.Color(0xffa500),
  ];

  function resetParticle(i) {
    const angle = Math.random() * Math.PI * 2;
    const radius = Math.random() * 2.5;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = -2.4 + Math.random() * 0.5;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
    velocities[i * 3] = (Math.random() - 0.5) * 0.04;
    velocities[i * 3 + 1] = 0.05 + Math.random() * 0.12;
    velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.04;
    const c = fireColors[Math.floor(Math.random() * fireColors.length)];
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    sizes[i] = 0.08 + Math.random() * 0.22;
    lifetimes[i] = Math.random();
  }

  for (let i = 0; i < particleCount; i++) resetParticle(i);

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  particleGeo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  const particleMat = new THREE.PointsMaterial({
    size: 0.18,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  /* ── Ember sparks (tiny, rise fast) ─────────── */
  const sparkCount = 400;
  const sparkPos = new Float32Array(sparkCount * 3);
  const sparkCol = new Float32Array(sparkCount * 3);
  const sparkVel = new Float32Array(sparkCount * 3);
  const sparkLife = new Float32Array(sparkCount);

  function resetSpark(i) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * 1.8;
    sparkPos[i * 3] = Math.cos(a) * r;
    sparkPos[i * 3 + 1] = -2.0 + Math.random() * 2;
    sparkPos[i * 3 + 2] = Math.sin(a) * r;
    sparkVel[i * 3] = (Math.random() - 0.5) * 0.08;
    sparkVel[i * 3 + 1] = 0.1 + Math.random() * 0.2;
    sparkVel[i * 3 + 2] = (Math.random() - 0.5) * 0.08;
    const bright = [0xffff00, 0xffa000, 0xff6000][Math.floor(Math.random() * 3)];
    const bc = new THREE.Color(bright);
    sparkCol[i * 3] = bc.r; sparkCol[i * 3 + 1] = bc.g; sparkCol[i * 3 + 2] = bc.b;
    sparkLife[i] = Math.random();
  }

  for (let i = 0; i < sparkCount; i++) resetSpark(i);

  const sparkGeo = new THREE.BufferGeometry();
  sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkCol, 3));

  const sparkMat = new THREE.PointsMaterial({
    size: 0.07,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });

  const sparks = new THREE.Points(sparkGeo, sparkMat);
  scene.add(sparks);

  /* ── Smoke wisps ─────────────────────────────── */
  const smokeCount = 120;
  const smokePos = new Float32Array(smokeCount * 3);
  const smokeVel = new Float32Array(smokeCount * 3);
  const smokeLife = new Float32Array(smokeCount);

  function resetSmoke(i) {
    const a = Math.random() * Math.PI * 2;
    smokePos[i * 3] = Math.cos(a) * 0.8;
    smokePos[i * 3 + 1] = 1 + Math.random();
    smokePos[i * 3 + 2] = Math.sin(a) * 0.8;
    smokeVel[i * 3] = (Math.random() - 0.5) * 0.02;
    smokeVel[i * 3 + 1] = 0.03 + Math.random() * 0.05;
    smokeVel[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    smokeLife[i] = Math.random();
  }

  for (let i = 0; i < smokeCount; i++) resetSmoke(i);

  const smokeGeo = new THREE.BufferGeometry();
  smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePos, 3));

  const smokeMat = new THREE.PointsMaterial({
    size: 0.6,
    color: 0x331100,
    transparent: true,
    opacity: 0.12,
    blending: THREE.NormalBlending,
    depthWrite: false,
  });

  const smoke = new THREE.Points(smokeGeo, smokeMat);
  scene.add(smoke);

  /* ── Ground glow plane ───────────────────────── */
  const glowGeo = new THREE.PlaneGeometry(14, 14, 1, 1);
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0x220800,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const glow = new THREE.Mesh(glowGeo, glowMat);
  glow.rotation.x = -Math.PI / 2;
  glow.position.y = -2.7;
  scene.add(glow);

  /* ── Candle torches (ambient) ────────────────── */
  function addTorch(x, z) {
    const g = new THREE.Group();
    const postGeo = new THREE.CylinderGeometry(0.06, 0.06, 1.5, 8);
    const post = new THREE.Mesh(postGeo, pedestalMat);
    post.position.y = -2.0;
    g.add(post);

    const flameGeo = new THREE.ConeGeometry(0.12, 0.4, 8);
    const flameMat = new THREE.MeshStandardMaterial({
      color: 0xff8800, emissive: 0xff6600, emissiveIntensity: 2,
      transparent: true, opacity: 0.85,
    });
    const flame = new THREE.Mesh(flameGeo, flameMat);
    flame.position.y = -1.05;
    flame.userData.isTorchFlame = true;
    g.add(flame);

    const tLight = new THREE.PointLight(0xff6600, 1.5, 5);
    tLight.position.y = -1.0;
    g.add(tLight);

    g.position.set(x, 0, z);
    scene.add(g);
    return { flame, tLight };
  }

  const torches = [
    addTorch(-4.5, -1), addTorch(4.5, -1),
    addTorch(-3.5, -2.5), addTorch(3.5, -2.5),
  ];

  /* ── Animation ───────────────────────────────── */
  let frame = 0;
  let animId;

  function animate() {
    animId = requestAnimationFrame(animate);
    frame++;
    const t = frame * 0.016;

    // Fire light flicker
    fireLight.intensity = 5 + Math.sin(t * 8) * 1.5 + Math.sin(t * 13) * 0.8;
    fireLight.position.x = Math.sin(t * 3) * 0.3;

    // Phoenix float and sway
    phoenixGroup.position.y = 2.2 + Math.sin(t * 0.8) * 0.18;
    phoenixGroup.rotation.y = Math.sin(t * 0.4) * 0.08;
    phoenixGroup.rotation.z = Math.sin(t * 0.6) * 0.03;

    // Wing flap
    rightWing.rotation.z = -0.15 + Math.sin(t * 1.5) * 0.25;
    leftWing.rotation.z = 0.15 - Math.sin(t * 1.5) * 0.25;

    // Pedestal slow rotation
    pedestalGroup.rotation.y = t * 0.08;

    // Number group glow pulse
    const gp = 1.2 + Math.sin(t * 2) * 0.4;
    numberMat.emissiveIntensity = gp;

    // Update fire particles
    for (let i = 0; i < particleCount; i++) {
      lifetimes[i] += 0.008 + Math.random() * 0.004;
      if (lifetimes[i] > 1) { resetParticle(i); continue; }
      positions[i * 3] += velocities[i * 3] + Math.sin(t * 2 + i) * 0.003;
      positions[i * 3 + 1] += velocities[i * 3 + 1];
      positions[i * 3 + 2] += velocities[i * 3 + 2];
      // Fade size
      sizes[i] = (1 - lifetimes[i]) * 0.25;
    }
    particleGeo.attributes.position.needsUpdate = true;
    particleGeo.attributes.size.needsUpdate = true;

    // Update sparks
    for (let i = 0; i < sparkCount; i++) {
      sparkLife[i] += 0.015;
      if (sparkLife[i] > 1) { resetSpark(i); continue; }
      sparkPos[i * 3] += sparkVel[i * 3];
      sparkPos[i * 3 + 1] += sparkVel[i * 3 + 1];
      sparkPos[i * 3 + 2] += sparkVel[i * 3 + 2];
      sparkVel[i * 3 + 1] *= 0.99;
    }
    sparkGeo.attributes.position.needsUpdate = true;

    // Update smoke
    for (let i = 0; i < smokeCount; i++) {
      smokeLife[i] += 0.005;
      if (smokeLife[i] > 1) { resetSmoke(i); continue; }
      smokePos[i * 3] += smokeVel[i * 3];
      smokePos[i * 3 + 1] += smokeVel[i * 3 + 1];
      smokePos[i * 3 + 2] += smokeVel[i * 3 + 2];
    }
    smokeGeo.attributes.position.needsUpdate = true;

    // Torch flame flicker
    torches.forEach(({ flame, tLight }, idx) => {
      flame.scale.y = 0.8 + Math.sin(t * 7 + idx * 2) * 0.3;
      flame.scale.x = 0.8 + Math.sin(t * 5 + idx) * 0.2;
      tLight.intensity = 1.2 + Math.sin(t * 9 + idx * 3) * 0.6;
    });

    // Camera subtle sway
    camera.position.x = Math.sin(t * 0.1) * 0.3;
    camera.position.y = 2 + Math.sin(t * 0.15) * 0.15;
    camera.lookAt(0, 1, 0);

    renderer.render(scene, camera);
  }

  animate();

  // Resize
  function onResize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', onResize);

  return () => {
    cancelAnimationFrame(animId);
    window.removeEventListener('resize', onResize);
    renderer.dispose();
  };
}

/* ─── React Component ─────────────────────────────────────────── */
export default function HeroSection() {
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const btnRef = useRef(null);
  const badgeRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const cleanup = initThreeScene(canvasRef.current);

    // GSAP entrance animations
    const tl = gsap.timeline({ delay: 0.8 });
    tl.fromTo(badgeRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    )
    .fromTo(titleRef.current.querySelectorAll('.hero-title-line'),
      { opacity: 0, y: 60 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', stagger: 0.15 }, '-=0.5'
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.9, ease: 'power2.out' }, '-=0.6'
    )
    .fromTo(btnRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5'
    );

    // Scroll bounce
    gsap.to(scrollRef.current, {
      y: 8,
      duration: 1.2,
      ease: 'power1.inOut',
      yoyo: true,
      repeat: -1,
    });

    return cleanup;
  }, []);

  return (
    <section className="hero" ref={heroRef} id="home">
      <canvas ref={canvasRef} className="hero-canvas" />

      {/* Dark vignette overlay */}
      <div className="hero-vignette" />

      {/* Left text content */}
      <div className="hero-content">
        <div ref={badgeRef} className="hero-badge">
          <span className="badge-inner">CELEBRATING</span>
        </div>

        <div ref={titleRef} className="hero-title">
          <div className="hero-title-line">15 YEARS</div>
        </div>

        <div className="gold-line" style={{ justifyContent: 'flex-start', margin: '1rem 0' }}>
          <div className="gold-dot" />
          <div style={{ flex: 1, maxWidth: 80, height: 1, background: 'linear-gradient(90deg,#c9872a,transparent)' }} />
        </div>

        <p ref={subtitleRef} className="hero-subtitle">
          A journey of passion, innovation and<br />
          dedication. Thank you for being a part of<br />
          our incredible story.
        </p>

        <div ref={btnRef} className="hero-btn-row">
          <button className="hero-btn">
            Explore Our Journey <span className="btn-arrow">→</span>
          </button>
        </div>
      </div>

      {/* Center bottom text */}
      <div className="hero-center-text">
        <div className="anniversary-label">— ANNIVERSARY —</div>
        <div className="hero-tagline">15 YEARS OF TRUST, EXCELLENCE &amp; GROWTH</div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} className="scroll-indicator">
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span className="scroll-label">SCROLL DOWN</span>
      </div>
    </section>
  );
}
