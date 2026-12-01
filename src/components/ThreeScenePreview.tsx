import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SceneType } from '../data/templates';

interface Props {
  sceneType: SceneType;
  title: string;
  cubeTint: number;
  onChangeCubeTint?: (hex: number) => void;
}

export default function ThreeScenePreview({ sceneType, cubeTint, onChangeCubeTint }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let rafId = 0;

    if (sceneType === 'cube' || sceneType === 'moon') {
      const w = canvas.clientWidth || 320;
      const h = canvas.clientHeight || 220;
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
      camera.position.z = 5.2;

      if (sceneType === 'cube') {
        const group = new THREE.Group();
        const mat = new THREE.MeshPhysicalMaterial({
          color: cubeTint,
          metalness: 0.15,
          roughness: 0.12,
          transparent: true,
          opacity: 0.85,
        });
        const wireMat = new THREE.MeshBasicMaterial({
          color: 0xffffff,
          wireframe: true,
          transparent: true,
          opacity: 0.35,
        });

        for (let x = -0.55; x <= 0.55; x += 0.55) {
          for (let y = -0.55; y <= 0.55; y += 0.55) {
            const box = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.46), mat);
            box.position.set(x, y, x * y * 0.4);
            group.add(box);
            const wBox = new THREE.Mesh(new THREE.BoxGeometry(0.47, 0.47, 0.47), wireMat);
            wBox.position.copy(box.position);
            group.add(wBox);
          }
        }
        group.position.y = 0.35;
        scene.add(group);

        const ped = new THREE.Mesh(
          new THREE.CylinderGeometry(1.35, 1.4, 0.28, 40),
          new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 })
        );
        ped.position.y = -1.25;
        scene.add(ped);

        const l1 = new THREE.DirectionalLight(0xffffff, 1.4);
        l1.position.set(3, 5, 4);
        scene.add(l1);
        const l2 = new THREE.PointLight(cubeTint, 2.2, 10);
        l2.position.set(-2, 1, 3);
        scene.add(l2);
        scene.add(new THREE.AmbientLight(0xffffff, 0.7));

        const anim = () => {
          rafId = requestAnimationFrame(anim);
          group.rotation.y += 0.008;
          group.rotation.x = Math.sin(Date.now() * 0.001) * 0.25 + 0.3;
          renderer.render(scene, camera);
        };
        anim();
      } else {
        const moon = new THREE.Mesh(
          new THREE.SphereGeometry(1.15, 32, 32),
          new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.85, metalness: 0.1 })
        );
        moon.position.set(0.45, 0.1, 0);
        scene.add(moon);

        const ringGeo = new THREE.BufferGeometry();
        const pts: number[] = [];
        for (let i = 0; i < 420; i++) {
          const a = Math.random() * Math.PI * 2;
          const r = 1.55 + Math.random() * 0.75;
          pts.push(Math.cos(a) * r + 0.45, (Math.random() - 0.5) * 0.18, Math.sin(a) * r);
        }
        ringGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
        const ring = new THREE.Points(ringGeo, new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.045 }));
        ring.rotation.x = 0.38;
        ring.rotation.z = -0.18;
        scene.add(ring);

        const rim = new THREE.DirectionalLight(0xf8fafc, 1.8);
        rim.position.set(-3, 2, 1);
        scene.add(rim);
        scene.add(new THREE.AmbientLight(0x1e293b, 0.6));

        const animMoon = () => {
          rafId = requestAnimationFrame(animMoon);
          moon.rotation.y += 0.003;
          ring.rotation.y += 0.004;
          renderer.render(scene, camera);
        };
        animMoon();
      }
      return () => {
        cancelAnimationFrame(rafId);
        renderer.dispose();
      };
    }

    if (sceneType === 'metaball' || sceneType === 'molten') {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const w = (canvas.width = canvas.clientWidth || 340);
      const h = (canvas.height = canvas.clientHeight || 240);
      let t = 0;
      let mx = w * 0.6;
      let my = h * 0.5;

      const onMove = (e: MouseEvent) => {
        const r = canvas.getBoundingClientRect();
        mx = ((e.clientX - r.left) / Math.max(1, r.width)) * w;
        my = ((e.clientY - r.top) / Math.max(1, r.height)) * h;
      };
      canvas.parentElement?.addEventListener('mousemove', onMove);

      const blobs = Array.from({ length: 5 }, (_, i) => ({
        x: w * (0.2 + 0.6 * Math.random()),
        y: h * (0.2 + 0.6 * Math.random()),
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.5) * 1.2,
        r: 36 + Math.random() * 24,
        hue:
          sceneType === 'molten'
            ? i % 2 === 0
              ? '251, 146, 60'
              : '244, 63, 94'
            : i % 2 === 0
            ? '99, 102, 241'
            : '34, 211, 238',
      }));

      const draw = () => {
        rafId = requestAnimationFrame(draw);
        t += 0.02;
        ctx.fillStyle = '#070609';
        ctx.fillRect(0, 0, w, h);
        ctx.save();
        ctx.filter = 'blur(15px) contrast(1.55)';
        blobs.forEach((b, idx) => {
          b.x += b.vx;
          b.y += b.vy;
          if (idx === 0) {
            b.x += (mx - b.x) * 0.04;
            b.y += (my - b.y) * 0.04;
          }
          if (b.x < b.r * 0.4 || b.x > w - b.r * 0.4) b.vx *= -1;
          if (b.y < b.r * 0.4 || b.y > h - b.r * 0.4) b.vy *= -1;
          const g = ctx.createRadialGradient(b.x, b.y, 4, b.x, b.y, b.r + Math.sin(t + idx) * 8);
          g.addColorStop(0, `rgba(${b.hue}, 0.95)`);
          g.addColorStop(1, `rgba(${b.hue}, 0)`);
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      };
      draw();
      return () => {
        cancelAnimationFrame(rafId);
        canvas.parentElement?.removeEventListener('mousemove', onMove);
      };
    }
  }, [sceneType, cubeTint]);

  if (sceneType === 'cube') {
    return (
      <div className="relative w-full h-full bg-gradient-to-b from-zinc-300 via-zinc-200 to-zinc-300 flex items-center justify-center">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div
          className="absolute bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-zinc-900/80 backdrop-blur border border-white/15 flex items-center gap-1.5"
          onClick={(e) => e.stopPropagation()}
        >
          {[0x38bdf8, 0x818cf8, 0x34d399, 0xf472b6].map((hex) => (
            <button
              key={hex}
              type="button"
              onClick={() => onChangeCubeTint?.(hex)}
              className="w-2.5 h-2.5 rounded-full hover:scale-125 transition"
              style={{ backgroundColor: `#${hex.toString(16).padStart(6, '0')}` }}
            />
          ))}
          <span className="text-[9px] text-zinc-200 ml-0.5">Aurora</span>
        </div>
      </div>
    );
  }

  if (sceneType === 'moon') {
    return (
      <div className="relative w-full h-full bg-black flex items-end p-4 overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
        <p className="relative z-10 text-xs sm:text-sm font-mono text-white leading-tight drop-shadow">
          Interfaces with
          <br />
          their own
          <br />
          gravity.
        </p>
      </div>
    );
  }

  if (sceneType === 'metaball' || sceneType === 'molten') {
    return (
      <div className="relative w-full h-full bg-[#070609] overflow-hidden flex items-end p-3">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
        <span className="relative z-10 text-[10px] font-mono px-2 py-0.5 rounded bg-black/60 text-zinc-200 border border-white/10">
          {sceneType === 'molten' ? 'WebGL Molten Ink' : 'Interactive Metaballs'}
        </span>
      </div>
    );
  }

  if (sceneType === 'folder') {
    return (
      <div className="folder-3d-wrap w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-950 to-slate-900 flex items-center justify-center p-6">
        <div className="folder-3d relative w-40 h-28 rounded-2xl bg-sky-400/20 backdrop-blur-xl border border-sky-300/35 shadow-2xl flex flex-col justify-between p-3">
          <div className="w-7 h-5 -mt-6 mx-auto rounded-t-md border-2 border-zinc-300 bg-zinc-400/30" />
          <div className="space-y-1.5">
            <div className="h-2 w-16 rounded bg-white/30" />
            <div className="h-2 w-24 rounded bg-white/15" />
          </div>
          <span className="text-[9px] font-mono text-sky-200/90">FILE 01 • 3D GLASS</span>
        </div>
      </div>
    );
  }

  if (sceneType === 'dash') {
    return (
      <div className="w-full h-full bg-zinc-100 text-zinc-900 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-bold">
          <span>Dashboard</span>
          <span className="px-2 py-0.5 rounded bg-emerald-600 text-white">+ Add Project</span>
        </div>
        <div className="grid grid-cols-3 gap-2 my-auto">
          <div className="rounded-lg bg-emerald-700 text-white p-2.5">
            <div className="text-[9px] opacity-80">Total</div>
            <div className="text-base font-extrabold">24</div>
          </div>
          <div className="rounded-lg bg-white p-2.5 border border-zinc-200">
            <div className="text-[9px] text-zinc-500">Ended</div>
            <div className="text-base font-extrabold">10</div>
          </div>
          <div className="rounded-lg bg-white p-2.5 border border-zinc-200">
            <div className="text-[9px] text-zinc-500">Active</div>
            <div className="text-base font-extrabold">12</div>
          </div>
        </div>
        <div className="h-6 rounded-md bg-emerald-100 border border-emerald-200 flex items-center px-2 text-[9px] text-emerald-800 font-semibold">
          Project Analytics • 94% on track
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-stone-50 text-stone-900 p-4 flex flex-col justify-between">
      <div className="flex justify-between text-[9px] uppercase tracking-widest text-stone-500">
        <span>Work</span>
        <span>About</span>
        <span>Journal</span>
      </div>
      <div className="text-center my-auto">
        <div className="text-3xl font-black tracking-tighter text-orange-600 leading-none">ELIAS</div>
        <div className="text-xs font-bold tracking-widest text-stone-800 mt-1">CREATIVE STUDIO</div>
      </div>
      <div className="text-[9px] text-stone-500 text-center">Minimalist editorial typography</div>
    </div>
  );
}
