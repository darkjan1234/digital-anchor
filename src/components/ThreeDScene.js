import React, { useEffect, useRef } from 'react';

function ThreeDScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!window.THREE) return;

    const scene = new window.THREE.Scene();
    const camera = new window.THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new window.THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new window.THREE.AmbientLight(0x404040, 0.5);
    scene.add(ambientLight);

    const directionalLight = new window.THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 10, 5);
    scene.add(directionalLight);

    // Floating objects
    const geometry1 = new window.THREE.BoxGeometry(0.5, 0.5, 0.5);
    const material1 = new window.THREE.MeshStandardMaterial({ color: 0x00d4ff });
    const cube1 = new window.THREE.Mesh(geometry1, material1);
    cube1.position.set(-2, 1, -2);
    scene.add(cube1);

    const geometry2 = new window.THREE.SphereGeometry(0.4, 32, 32);
    const material2 = new window.THREE.MeshStandardMaterial({ color: 0xff6b6b });
    const sphere1 = new window.THREE.Mesh(geometry2, material2);
    sphere1.position.set(1, 2, -1);
    scene.add(sphere1);

    const geometry3 = new window.THREE.BoxGeometry(0.7, 0.7, 0.7);
    const material3 = new window.THREE.MeshStandardMaterial({ color: 0x8b5cf6 });
    const cube2 = new window.THREE.Mesh(geometry3, material3);
    cube2.position.set(2, -1, -3);
    scene.add(cube2);

    const geometry4 = new window.THREE.SphereGeometry(0.6, 32, 32);
    const material4 = new window.THREE.MeshStandardMaterial({ color: 0x4ecdc4 });
    const sphere2 = new window.THREE.Mesh(geometry4, material4);
    sphere2.position.set(-1, -2, -2);
    scene.add(sphere2);

    camera.position.z = 5;

    const animate = () => {
      requestAnimationFrame(animate);

      const time = Date.now() * 0.001;

      cube1.rotation.x = Math.sin(time) * 0.3;
      cube1.rotation.y = Math.sin(time * 0.8) * 0.2;
      cube1.position.y = 1 + Math.sin(time + cube1.position.x) * 0.5;

      sphere1.rotation.x = Math.sin(time * 0.5) * 0.2;
      sphere1.rotation.z = Math.sin(time * 1.2) * 0.3;
      sphere1.position.y = 2 + Math.sin(time * 0.7 + sphere1.position.x) * 0.3;

      cube2.rotation.x = Math.sin(time * 0.6) * 0.4;
      cube2.rotation.y = Math.sin(time * 1.1) * 0.3;
      cube2.position.y = -1 + Math.sin(time * 0.9 + cube2.position.x) * 0.4;

      sphere2.rotation.x = Math.sin(time * 0.4) * 0.2;
      sphere2.rotation.z = Math.sin(time * 0.9) * 0.3;
      sphere2.position.y = -2 + Math.sin(time * 0.8 + sphere2.position.x) * 0.3;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      mountRef.current.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: -1 }} />;
}

export default ThreeDScene;
