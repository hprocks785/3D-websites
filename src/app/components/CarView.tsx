import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronRight, ArrowDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface HotspotData {
  id: string;
  position: THREE.Vector3;
  eyebrow: string;
  title: string;
  description: string;
  sectionId: string;
}

const HOTSPOTS: HotspotData[] = [
  {
    id: 'tyre',
    position: new THREE.Vector3(1.2, 0.4, 1.2),
    eyebrow: 'CS Foundation',
    title: 'Core Stack',
    description: 'B.Tech CSE at KIIT (9.21 CGPA) with strong command over Java, Python, C/C++, SQL, DSA, OS, DBMS, and Networks.',
    sectionId: 'skills'
  },
  {
    id: 'interior',
    position: new THREE.Vector3(0, 0.9, 0),
    eyebrow: 'Summer 2025',
    title: 'IIT (BHU) ML',
    description: '6-week Machine Learning Research Internship under Dr. Bidyut Kumar Patra focusing on Neural Networks, CNNs, and Transformers.',
    sectionId: 'experience'
  },
  {
    id: 'headlight',
    position: new THREE.Vector3(0.8, 0.6, 1.8),
    eyebrow: 'Engineering Builds',
    title: 'Projects',
    description: 'Academic Literature Synthesis Pipeline (UN SDG 5 & 10) via Crossref & Semantic Scholar APIs, plus MLSA Cyber Domain Project.',
    sectionId: 'projects'
  },
  {
    id: 'door',
    position: new THREE.Vector3(1.3, 0.8, -0.4),
    eyebrow: 'Community & Impact',
    title: 'Leadership',
    description: 'Co-Lead at GeeksforGeeks KIIT, POC at IoT Labs, MLSA Cyber Security Member, Cyber Peace Corps, and NSS Volunteer.',
    sectionId: 'leadership'
  }
];

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

export const CarView: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeHotspot, setActiveHotspot] = useState<HotspotData | null>(null);
  const materialsRef = useRef<{
    body?: THREE.MeshPhysicalMaterial;
    details?: THREE.MeshStandardMaterial;
    glass?: THREE.MeshPhysicalMaterial;
  }>({});

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2; // Increased exposure for more drama
    container.appendChild(renderer.domElement);

    // Camera
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(5, 2, -6); // Adjusted for a more cinematic angle

    // Scene
    const scene = new THREE.Scene();
    scene.background = null; // Background handled by CSS
    scene.fog = new THREE.Fog(0x000000, 15, 30);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.maxDistance = 12;
    controls.minDistance = 4;
    controls.maxPolarAngle = THREE.MathUtils.degToRad(85);
    controls.target.set(0, 0.5, 0);
    controls.enableDamping = true;
    controls.update();

    // Environment Lighting
    new RGBELoader()
      .setPath('https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/equirectangular/')
      .load('venice_sunset_1k.hdr', (texture) => {
        texture.mapping = THREE.EquirectangularReflectionMapping;
        scene.environment = texture;
        scene.environmentIntensity = 0.5; // Dimmer environment to let spotlights shine
      });

    // Lights
    const mainLight = new THREE.DirectionalLight(0xffffff, 2);
    mainLight.position.set(5, 10, 5);
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight(0xff0000, 4);
    rimLight.position.set(-5, 2, -5);
    scene.add(rimLight);

    const ambientLight = new THREE.AmbientLight(0x404040, 1);
    scene.add(ambientLight);

    // Road Setup
    const roadWidth = 10;
    const roadLength = 100;
    
    // Create road canvas texture
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = '#111111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Road lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 10;
    ctx.setLineDash([100, 100]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    
    // Side lines
    ctx.strokeStyle = 'rgba(255, 0, 0, 0.3)';
    ctx.lineWidth = 5;
    ctx.setLineDash([]);
    ctx.strokeRect(10, 0, 5, canvas.height);
    ctx.strokeRect(canvas.width - 15, 0, 5, canvas.height);

    const roadTexture = new THREE.CanvasTexture(canvas);
    roadTexture.wrapS = THREE.RepeatWrapping;
    roadTexture.wrapT = THREE.RepeatWrapping;
    roadTexture.repeat.set(1, 10);

    const roadGeo = new THREE.PlaneGeometry(roadWidth, roadLength);
    const roadMat = new THREE.MeshStandardMaterial({ 
      map: roadTexture, 
      roughness: 0.1, 
      metalness: 0.5,
      transparent: true,
      opacity: 0.8
    });
    const road = new THREE.Mesh(roadGeo, roadMat);
    road.rotation.x = -Math.PI / 2;
    road.position.z = 0;
    scene.add(road);

    // Deep Space Starfield
    const starfieldCount = 5000;
    const starfieldGeo = new THREE.BufferGeometry();
    const starfieldPos = new Float32Array(starfieldCount * 3);
    const starfieldColors = new Float32Array(starfieldCount * 3);
    for (let i = 0; i < starfieldCount; i++) {
      const i3 = i * 3;
      const r = 50 + Math.random() * 50;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      
      starfieldPos[i3] = r * Math.sin(phi) * Math.cos(theta);
      starfieldPos[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starfieldPos[i3 + 2] = r * Math.cos(phi);

      const color = new THREE.Color().setHSL(Math.random() * 0.1 + 0.6, 0.8, 0.8); // Slight blue/purple tints
      starfieldColors[i3] = color.r;
      starfieldColors[i3 + 1] = color.g;
      starfieldColors[i3 + 2] = color.b;
    }
    starfieldGeo.setAttribute('position', new THREE.BufferAttribute(starfieldPos, 3));
    starfieldGeo.setAttribute('color', new THREE.BufferAttribute(starfieldColors, 3));
    const starfieldMat = new THREE.PointsMaterial({ 
      size: 0.1, 
      vertexColors: true, 
      transparent: true, 
      opacity: 0.8,
      sizeAttenuation: true
    });
    const starfield = new THREE.Points(starfieldGeo, starfieldMat);
    scene.add(starfield);

    // Galaxy/Nebula Clouds (Procedural)
    const createNebula = (color: number, x: number, y: number, z: number) => {
      const nebulaCount = 800;
      const nebulaGeo = new THREE.BufferGeometry();
      const nebulaPos = new Float32Array(nebulaCount * 3);
      for (let i = 0; i < nebulaCount; i++) {
        const i3 = i * 3;
        nebulaPos[i3] = (Math.random() - 0.5) * 15 + x;
        nebulaPos[i3 + 1] = (Math.random() - 0.5) * 10 + y;
        nebulaPos[i3 + 2] = (Math.random() - 0.5) * 15 + z;
      }
      nebulaGeo.setAttribute('position', new THREE.BufferAttribute(nebulaPos, 3));
      const nebulaMat = new THREE.PointsMaterial({ 
        color: color, 
        size: 0.3, 
        transparent: true, 
        opacity: 0.1, 
        blending: THREE.AdditiveBlending 
      });
      return new THREE.Points(nebulaGeo, nebulaMat);
    };

    const nebula1 = createNebula(0x8800ff, -15, 5, -10);
    const nebula2 = createNebula(0xff0044, 15, -5, -20);
    scene.add(nebula1, nebula2);

    // Star/Speed particles
    const starCount = 1000;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) {
      starPos[i] = (Math.random() - 0.5) * 100;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.05, transparent: true, opacity: 0.5 });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    // Materials
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: '#ff0000', metalness: 1.0, roughness: 0.3, clearcoat: 1.0, clearcoatRoughness: 0.02
    });
    const detailsMaterial = new THREE.MeshStandardMaterial({
      color: '#ffffff', metalness: 1.0, roughness: 0.2
    });
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: '#ffffff', metalness: 0.1, roughness: 0, transmission: 1.0, transparent: true
    });

    materialsRef.current = { body: bodyMaterial, details: detailsMaterial, glass: glassMaterial };

    // Load Car
    const wheels: THREE.Object3D[] = [];
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');

    const loader = new GLTFLoader();
    loader.setDRACOLoader(dracoLoader);

    const assetPath = 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/';
    
    loader.load(`${assetPath}ferrari.glb`, (gltf) => {
      const carModel = gltf.scene.children[0];

      carModel.getObjectByName('body')!.material = bodyMaterial;
      carModel.getObjectByName('rim_fl')!.material = detailsMaterial;
      carModel.getObjectByName('rim_fr')!.material = detailsMaterial;
      carModel.getObjectByName('rim_rr')!.material = detailsMaterial;
      carModel.getObjectByName('rim_rl')!.material = detailsMaterial;
      carModel.getObjectByName('trim')!.material = detailsMaterial;
      carModel.getObjectByName('glass')!.material = glassMaterial;

      wheels.push(
        carModel.getObjectByName('wheel_fl')!,
        carModel.getObjectByName('wheel_fr')!,
        carModel.getObjectByName('wheel_rl')!,
        carModel.getObjectByName('wheel_rr')!
      );

      // Shadow
      const shadowTexture = new THREE.TextureLoader().load(`${assetPath}ferrari_ao.png`);
      const shadowMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.655 * 4, 1.3 * 4),
        new THREE.MeshBasicMaterial({
          map: shadowTexture, blending: THREE.MultiplyBlending, toneMapped: false, transparent: true, premultipliedAlpha: true
        })
      );
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.position.y = 0.01;
      shadowMesh.renderOrder = 2;
      carModel.add(shadowMesh);

      scene.add(carModel);
    });

    // Hotspots Setup
    const hotspotGroup = new THREE.Group();
    scene.add(hotspotGroup);
    const hotspotMeshes: THREE.Mesh[] = [];

    HOTSPOTS.forEach((data) => {
      const geometry = new THREE.SphereGeometry(0.08, 32, 32);
      const material = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.copy(data.position);
      mesh.userData = { hotspot: data };
      hotspotGroup.add(mesh);
      hotspotMeshes.push(mesh);

      const ringGeo = new THREE.RingGeometry(0.1, 0.12, 32);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0xff0000, side: THREE.DoubleSide, transparent: true, opacity: 0.6 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      mesh.add(ring);
    });

    // Interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const mouseMovement = { x: 0, y: 0 };

    const handleMouseMove = (event: MouseEvent) => {
      mouseMovement.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouseMovement.y = (event.clientY / window.innerHeight) * 2 - 1;

      const rect = container.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(hotspotMeshes);

      hotspotMeshes.forEach((mesh) => {
        if (intersects.length > 0 && intersects[0].object === mesh) {
          mesh.scale.set(1.5, 1.5, 1.5);
          (mesh.material as THREE.MeshBasicMaterial).color.set(0xff0000);
        } else {
          mesh.scale.set(1, 1, 1);
          (mesh.material as THREE.MeshBasicMaterial).color.set(0xffffff);
        }
      });
    };

    const handleMouseClick = (event: MouseEvent) => {
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(hotspotMeshes);
      if (intersects.length > 0) {
        const hotspot = intersects[0].object.userData.hotspot as HotspotData;
        setActiveHotspot(hotspot);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('click', handleMouseClick);

    // Animation loop
    let animationId: number;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      const time = performance.now() / 1000;
      
      // Rotate wheels based on speed
      const speed = 2.0;
      for (let i = 0; i < wheels.length; i++) {
        wheels[i].rotation.x = -time * speed * Math.PI * 2;
      }

      // Animate road
      roadTexture.offset.y = (time * speed * 0.5) % 1;

      // Move stars
      stars.position.z = (time * speed * 2) % 10;
      
      // Rotate static starfield slowly
      starfield.rotation.y = time * 0.01;
      nebula1.rotation.y = time * 0.02;
      nebula2.rotation.y = -time * 0.015;

      // Pulse hotspots
      hotspotMeshes.forEach((mesh, i) => {
        const pulse = 1 + Math.sin(time * 4 + i) * 0.15;
        const ring = mesh.children[0] as THREE.Mesh;
        ring.scale.set(pulse, pulse, pulse);
        ring.lookAt(camera.position);
      });

      // Mouse rotation with inertia
      const targetRotationY = mouseMovement.x * 0.2;
      const targetRotationX = mouseMovement.y * 0.1;
      scene.rotation.y += (targetRotationY - scene.rotation.y) * 0.05;
      scene.rotation.x += (targetRotationX - scene.rotation.x) * 0.05;

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // Resize
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('click', handleMouseClick);
      renderer.dispose();
    };
  }, []);

  const titleWords = PROFILE.name.split(" ");

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Experience', id: 'experience' },
    { label: 'Projects', id: 'projects' },
    { label: 'Skills', id: 'skills' },
    { label: 'Leadership', id: 'leadership' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#000000]">
      {/* Background Gradient Layer */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(153,0,0,0.2)_0%,_transparent_70%)] pointer-events-none" />
      
      {/* Animated Scanline Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] z-10 pointer-events-none bg-[length:100%_4px,3px_100%]" />

      <div ref={containerRef} className="w-full h-full cursor-crosshair relative z-0" />

      {/* Main Title Overlay */}
      <div className="absolute top-16 left-0 w-full flex flex-col items-center pointer-events-none z-20">
        <div className="flex gap-4 mb-2">
          {titleWords.map((word, wordIndex) => (
            <div key={wordIndex} className="flex">
              {word.split("").map((char, charIndex) => (
                <motion.span
                  key={charIndex}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: (wordIndex * 0.2) + (charIndex * 0.05),
                    ease: [0.33, 1, 0.68, 1]
                  }}
                  className="text-white text-5xl md:text-7xl font-black italic uppercase tracking-tighter drop-shadow-[0_0_15px_rgba(255,0,0,0.3)]"
                  style={{ fontFamily: "'Syncopate', sans-serif" }}
                >
                  {char}
                </motion.span>
              ))}
            </div>
          ))}
        </div>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.75, y: 0 }}
          transition={{ duration: 1, delay: 1.0 }}
          className="text-white text-[10px] md:text-xs tracking-[0.45em] md:tracking-[0.65em] uppercase font-light text-center px-6"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          {PROFILE.tagline}
        </motion.p>
      </div>

      {/* Bottom Navigation */}
      <div className="absolute bottom-8 md:bottom-12 left-0 w-full flex justify-center px-4 md:px-10 z-20">
        <div className="w-full max-w-5xl border-t border-white/10 pt-6 md:pt-8 flex flex-wrap items-center justify-between gap-4">
          {/* Monogram on the left */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 group cursor-pointer outline-none"
            aria-label="Harsh Pal Home"
          >
            <div
              className="h-10 w-10 rounded-xl border border-red-600/40 bg-white/5 flex items-center justify-center text-white font-black italic text-sm tracking-tighter group-hover:border-red-600 group-hover:bg-red-600/20 transition-all"
              style={{ fontFamily: "'Syncopate', sans-serif" }}
            >
              HP
            </div>
            <span className="hidden lg:inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.3em] text-white/50 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
              {PROFILE.roleBadge}
            </span>
          </button>

          {/* Centered Navigation */}
          <nav className="flex flex-wrap gap-4 md:gap-8 justify-center">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                whileHover={{ opacity: 1, scale: 1.05, color: '#ff0000' }}
                className="text-white opacity-50 text-[10px] md:text-xs font-bold uppercase tracking-[0.25em] md:tracking-[0.35em] transition-all cursor-pointer outline-none"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {item.label}
              </motion.button>
            ))}
          </nav>

          {/* Scroll indicator */}
          <motion.button
            onClick={() => scrollToSection('about')}
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50 hover:text-red-500 transition-colors cursor-pointer"
          >
            <span>Explore</span>
            <ArrowDown className="w-3.5 h-3.5 text-red-600" />
          </motion.button>
        </div>
      </div>

      {/* Tooltip Modal */}
      <AnimatePresence>
        {activeHotspot && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center p-6 z-50 bg-black/80 backdrop-blur-xl"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-zinc-950 border border-red-600/20 p-10 rounded-[2.5rem] max-w-lg w-full shadow-[0_0_80px_rgba(255,0,0,0.15)] relative"
            >
              <button 
                onClick={() => setActiveHotspot(null)}
                className="absolute top-8 right-8 p-3 rounded-full hover:bg-white/10 transition-colors text-white/50 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-px bg-red-600" />
                  <span className="text-red-600 font-bold uppercase tracking-[0.5em] text-[10px]">
                    {activeHotspot.eyebrow}
                  </span>
                </div>
                
                <h2 
                  className="text-4xl font-black text-white italic uppercase tracking-tighter"
                  style={{ fontFamily: "'Syncopate', sans-serif" }}
                >
                  {activeHotspot.title}
                </h2>
                
                <p className="text-gray-400 text-lg leading-relaxed font-light">
                  {activeHotspot.description}
                </p>
                
                <div className="pt-8">
                  <button
                    onClick={() => {
                      const target = activeHotspot.sectionId;
                      setActiveHotspot(null);
                      setTimeout(() => scrollToSection(target), 150);
                    }}
                    className="w-full group bg-white text-black font-black py-5 rounded-2xl hover:bg-red-600 hover:text-white transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs cursor-pointer"
                  >
                    Explore Section
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative Elements */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 flex flex-col gap-8 opacity-20 pointer-events-none">
        <div className="w-px h-32 bg-gradient-to-b from-transparent via-red-600 to-transparent" />
        <span className="text-white text-[10px] uppercase tracking-[1em] rotate-90 whitespace-nowrap">PORTFOLIO v2.6 · KIIT CSE</span>
        <div className="w-px h-32 bg-gradient-to-b from-transparent via-red-600 to-transparent" />
      </div>
    </div>
  );
};
