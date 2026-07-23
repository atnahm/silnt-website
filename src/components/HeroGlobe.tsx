"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 2.8;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Dark Matte Globe
    const globeGeometry = new THREE.SphereGeometry(1, 64, 64);
    const globeMaterial = new THREE.MeshPhongMaterial({
      color: 0x050505, // Very dark
      emissive: 0x000000,
      specular: 0x222222,
      shininess: 15,
    });
    const globeMesh = new THREE.Mesh(globeGeometry, globeMaterial);
    globeGroup.add(globeMesh);

    // Glowing Nodes
    const nodeCount = 200;
    const nodeGeometry = new THREE.BufferGeometry();
    const nodePositions = new Float32Array(nodeCount * 3);

    for (let i = 0; i < nodeCount; i++) {
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      
      const r = 1.01 + Math.random() * 0.05; 
      
      nodePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      nodePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      nodePositions[i * 3 + 2] = r * Math.cos(phi);
    }

    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));

    const nodeMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.015,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });

    const nodes = new THREE.Points(nodeGeometry, nodeMaterial);
    globeGroup.add(nodes);

    // Connecting Lines for Sci-Fi look
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x555555,
      transparent: true,
      opacity: 0.2
    });

    const lineGeometry = new THREE.BufferGeometry();
    const linePositions = [];

    // Connect close nodes
    for (let i = 0; i < nodeCount; i++) {
        for (let j = i + 1; j < nodeCount; j++) {
            const dx = nodePositions[i*3] - nodePositions[j*3];
            const dy = nodePositions[i*3+1] - nodePositions[j*3+1];
            const dz = nodePositions[i*3+2] - nodePositions[j*3+2];
            const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
            
            if (dist < 0.35) {
                linePositions.push(
                    nodePositions[i*3], nodePositions[i*3+1], nodePositions[i*3+2],
                    nodePositions[j*3], nodePositions[j*3+1], nodePositions[j*3+2]
                );
            }
        }
    }

    lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    globeGroup.add(lines);
    
    // Satellites orbiting
    const satelliteGroup = new THREE.Group();
    scene.add(satelliteGroup);
    
    const numSatellites = 5;
    const satellites: { mesh: THREE.Mesh, speed: number, radius: number, angle: number, axis: THREE.Vector3 }[] = [];
    
    for (let i = 0; i < numSatellites; i++) {
        const satGeo = new THREE.OctahedronGeometry(0.03, 0);
        const satMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
        const satMesh = new THREE.Mesh(satGeo, satMat);
        
        satelliteGroup.add(satMesh);
        
        satellites.push({
            mesh: satMesh,
            speed: 0.002 + Math.random() * 0.004,
            radius: 1.2 + Math.random() * 0.5,
            angle: Math.random() * Math.PI * 2,
            axis: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize()
        });
    }

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 3, 5);
    scene.add(directionalLight);
    
    const backLight = new THREE.DirectionalLight(0xaaaaaa, 0.4);
    backLight.position.set(-5, -3, -5);
    scene.add(backLight);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Rotate Globe
      globeGroup.rotation.y += 0.002;
      globeGroup.rotation.x += 0.0005;
      
      // Orbit satellites
      satellites.forEach(sat => {
          sat.angle += sat.speed;
          
          const x = Math.cos(sat.angle) * sat.radius;
          const z = Math.sin(sat.angle) * sat.radius;
          
          const pos = new THREE.Vector3(x, 0, z);
          pos.applyAxisAngle(sat.axis, sat.angle * 0.5); 
          
          sat.mesh.position.copy(pos);
          sat.mesh.rotation.x += 0.01;
          sat.mesh.rotation.y += 0.02;
      });

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      globeGeometry.dispose();
      globeMaterial.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <div 
        ref={containerRef} 
        className="fixed inset-0 w-full h-full z-0 pointer-events-none opacity-50" 
      />
      <section className="relative min-h-screen flex flex-col items-center justify-center w-full px-margin-mobile md:px-margin-desktop pt-24 md:pt-32 pb-16 md:pb-24 overflow-hidden z-10">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6 md:gap-8 mt-12 md:mt-0">
          <p className="font-label-sm text-[10px] md:text-[11px] uppercase tracking-[0.3em] text-white/30">Sovereign Infrastructure</p>
          <h1 className="font-display-lg text-[32px] md:text-[56px] leading-[1.1] md:leading-[1.08] tracking-tight text-white max-w-4xl px-2 md:px-0">
            Building infrastructure for the systems that run the world.
          </h1>
          <p className="font-body-lg text-[16px] md:text-[22px] text-white/55 max-w-2xl leading-relaxed px-4 md:px-0">
            SILNT develops secure, compliant intelligence layers that bridge legacy enterprise systems without compromising safety.
          </p>
          <div className="mt-4 md:mt-6">
            <a className="inline-flex items-center justify-center font-label-sm text-[11px] md:text-[12px] uppercase tracking-[0.15em] text-white border border-white/20 bg-white/[0.04] backdrop-blur-sm px-6 md:px-8 py-3 md:py-4 hover:bg-white/10 hover:border-white/40 transition-all duration-300" href="/products">
              Explore Our Products and Offerings
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
