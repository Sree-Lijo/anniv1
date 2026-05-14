# 🔥 15th Anniversary Website — React + Three.js

A stunning 3D-animated anniversary website inspired by the phoenix design, built with React, Three.js, and GSAP.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm start

# 3. Open http://localhost:3000
```

---

## 📦 Tech Stack

| Library | Version | Purpose |
|---|---|---|
| React | 18.x | UI framework |
| Three.js | 0.162 | 3D scene, particles, procedural phoenix |
| GSAP + ScrollTrigger | 3.12 | Entrance animations, scroll effects |
| Framer Motion | 11.x | Additional UI motion |
| Google Fonts | — | Cinzel (display) + Cormorant Garamond (body) |

---

## 🦅 3D Phoenix Model — Sketchfab Links

The hero section uses a **procedurally generated phoenix** built in Three.js (no external GLB needed). However, if you want to swap in a real downloaded GLB model, here are the best free options:

### Recommended Free GLB Models on Sketchfab:

1. **Phoenix Bird** by various creators  
   🔗 https://sketchfab.com/search?q=phoenix+bird&type=models&features=downloadable  
   Filter by: Free + Downloadable

2. **Top picks to search:**
   - "Fantasy Phoenix" — search: `phoenix fire bird fantasy`
   - "Phoenix Mythical Bird" — search: `phoenix mythical animated`
   - "Fire Bird GLB" — search: `fire phoenix glb free`

3. **Direct good options:**
   - https://sketchfab.com/3d-models/phoenix-bird-3d-model
   - https://sketchfab.com/3d-models/phoenix-fire-bird

### How to download from Sketchfab:
1. Create a free Sketchfab account
2. Find model → click **Download**
3. Choose format: **GLB** (Auto quality)
4. Place file in `src/assets/phoenix.glb`

---

## 🔧 Adding a Real GLB Phoenix Model

Once you have `phoenix.glb`, replace the procedural phoenix in `HeroSection.js`:

```jsx
// Install loader
npm install @react-three/fiber @react-three/drei

// In HeroSection.js, replace the procedural phoenix section with:
import { useGLTF } from '@react-three/drei';

function PhoenixModel() {
  const { scene, animations } = useGLTF('/phoenix.glb');
  // Add AnimationMixer for wing flap animations
  const mixer = new THREE.AnimationMixer(scene);
  animations.forEach(clip => mixer.clipAction(clip).play());
  return <primitive object={scene} scale={[2, 2, 2]} position={[0, 1, 0]} />;
}
```

Or using pure Three.js GLTFLoader:

```js
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader';

const loader = new GLTFLoader();
const draco = new DRACOLoader();
draco.setDecoderPath('https://www.gstatic.com/draco/v1/decoders/');
loader.setDRACOLoader(draco);

loader.load('/phoenix.glb', (gltf) => {
  const model = gltf.scene;
  model.scale.set(2, 2, 2);
  model.position.set(0, 0, 0);
  scene.add(model);

  // Animate
  const mixer = new THREE.AnimationMixer(model);
  gltf.animations.forEach(clip => mixer.clipAction(clip).play());

  // In animate loop: mixer.update(delta);
});
```

---

## 📁 Project Structure

```
src/
├── App.js                    # Root component
├── index.js                  # React entry
├── styles/
│   └── global.css            # CSS variables, fonts, shared styles
└── components/
    ├── Navbar.js / .css       # Fixed nav with gold styling
    ├── HeroSection.js / .css  # Three.js 3D scene (MAIN PIECE)
    ├── MilestonesSection.js / .css  # Interactive 3D-tilt cards
    ├── StatsSection.js / .css       # Animated count-up stats
    ├── GallerySection.js / .css     # Masonry gallery grid
    ├── ContactSection.js / .css     # Contact form
    └── Footer.js / .css             # Full footer
```

---

## 🎨 Design System

```css
--gold:       #c9872a   /* Primary gold */
--gold-light: #f0c060   /* Bright gold */
--gold-bright:#ffd700   /* Pure gold */
--ember:      #ff4500   /* Fire orange-red */
--cream:      #f5e6c8   /* Text cream */
--dark:       #0a0602   /* Near black */
```

**Fonts:**
- Display: `Cinzel` (serif, Roman-inspired)
- Body: `Cormorant Garamond` (elegant editorial)

---

## ✨ Features

- **Procedural 3D Phoenix** — wings, body, tail feathers, talons built in Three.js geometry
- **1800 fire particles** with realistic ember physics and lifetime cycling
- **400 spark particles** with additive blending for glow effect
- **Animated 3D pedestal** with rotating tiers and gold edge rings
- **"15" 3D numeral** built from box geometry with metallic gold material
- **Point lights** that flicker like real fire (sinusoidal intensity animation)
- **4 animated torch flames** on pedestals
- **GSAP ScrollTrigger** on all below-fold sections
- **3D card tilt** on milestone cards (mouse-tracking perspective)
- **Count-up animation** on stats (triggered on scroll)
- **Responsive** — works on mobile/tablet/desktop

---

## 🌐 Deployment

```bash
npm run build
# Deploy /build folder to Netlify, Vercel, or any static host
```

---

## 🔗 Useful Resources

- Three.js docs: https://threejs.org/docs/
- GSAP ScrollTrigger: https://gsap.com/docs/v3/Plugins/ScrollTrigger/
- Sketchfab free models: https://sketchfab.com/features/free-3d-models
- Cinzel font: https://fonts.google.com/specimen/Cinzel
