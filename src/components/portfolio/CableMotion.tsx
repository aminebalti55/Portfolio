"use client";

import { useEffect, useRef } from "react";

/** One indexed tube mesh: its surface, normals and UVs deform continuously. */
export function CableMotion({ progress }: { progress: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const destination = useRef(progress);
  const wake = useRef<() => void>(() => {});
  useEffect(() => { destination.current = progress; wake.current(); }, [progress]);

  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    let disposed = false, visible = false, initialized = false;
    let cleanup = () => {};

    async function initialize() {
      if (initialized) return;
      initialized = true;
      const [T, { RoundedBoxGeometry }, { RoomEnvironment }] = await Promise.all([
        import("three"), import("three/addons/geometries/RoundedBoxGeometry.js"), import("three/addons/environments/RoomEnvironment.js"),
      ]);
      if (disposed) return;
      let renderer: InstanceType<typeof T.WebGLRenderer>;
      try { renderer = new T.WebGLRenderer({ canvas: node!, alpha: true, antialias: true, powerPreference: "low-power" }); }
      catch { node!.dataset.unavailable = "true"; return; }
      renderer.setClearColor(0, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = .95;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = T.PCFSoftShadowMap;

      const scene = new T.Scene();
      const camera = new T.OrthographicCamera(-6, 6, 2.6, -2.6, .1, 40);
      camera.position.set(0, -.65, 14);
      camera.lookAt(0, 0, 0);
      const room = new RoomEnvironment();
      const pmrem = new T.PMREMGenerator(renderer);
      const environment = pmrem.fromScene(room, .06);
      scene.environment = environment.texture;
      scene.environmentIntensity = .5;
      room.dispose(); pmrem.dispose();
      scene.add(new T.HemisphereLight(0xffffff, 0x76838c, .8));
      const key = new T.DirectionalLight(0xfff1db, 2.4);
      key.position.set(-2, 3, 12); key.castShadow = true;
      key.shadow.mapSize.set(2048, 2048);
      key.shadow.camera.left = -7; key.shadow.camera.right = 7;
      key.shadow.camera.top = 4; key.shadow.camera.bottom = -4;
      key.shadow.normalBias = .035; key.shadow.bias = -.0002;
      key.shadow.radius = 3;
      scene.add(key);
      const rim = new T.DirectionalLight(0xd7eaff, 1.2);
      rim.position.set(4, -2, 5); scene.add(rim);

      // Seamless woven relief at material resolution, not enlarged photo pixels.
      const size = 512;
      const data = new Uint8Array(size * size * 4);
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const u = x / size * 8, v = y / size * 8;
        const diagonalA = (u + v) % 1, diagonalB = ((u - v) % 1 + 1) % 1;
        const a = Math.pow(Math.sin(diagonalA * Math.PI), .7);
        const b = Math.pow(Math.sin(diagonalB * Math.PI), .7);
        const over = (Math.floor(u + v) + Math.floor(u - v)) % 2 === 0;
        const fiber = Math.sin((u + (over ? v : -v)) * Math.PI * 12) * .035;
        const value = Math.round(255 * (.25 + .64 * (over ? a : b) + fiber));
        const i = (y * size + x) * 4;
        data[i] = data[i + 1] = data[i + 2] = value; data[i + 3] = 255;
      }
      const weave = new T.DataTexture(data, size, size, T.RGBAFormat);
      weave.wrapS = weave.wrapT = T.RepeatWrapping;
      weave.magFilter = T.LinearFilter; weave.minFilter = T.LinearMipmapLinearFilter;
      weave.generateMipmaps = true;
      weave.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      weave.needsUpdate = true;
      const braid = new T.MeshStandardMaterial({ color: 0xc9420b, roughness: .72, metalness: 0, bumpMap: weave, bumpScale: .045 });
      const rubber = new T.MeshStandardMaterial({ color: 0x252d32, roughness: .48, metalness: .08 });
      const metal = new T.MeshStandardMaterial({ color: 0xcbd0d2, metalness: .88, roughness: .25 });
      const dark = new T.MeshStandardMaterial({ color: 0x111820, roughness: .72 });
      const accent = new T.MeshStandardMaterial({ color: 0xbb481d, roughness: .5 });

      const segments = 360, rings = 28, radius = .14;
      const geometry = new T.BufferGeometry();
      const vertices = new Float32Array((segments + 1) * (rings + 1) * 3);
      const normals = new Float32Array(vertices.length);
      const uvs = new Float32Array((segments + 1) * (rings + 1) * 2);
      const indices: number[] = [];
      for (let i = 0; i < segments; i++) for (let j = 0; j < rings; j++) {
        const a = i * (rings + 1) + j, b = a + rings + 1;
        indices.push(a, a + 1, b, b, a + 1, b + 1);
      }
      geometry.setIndex(indices);
      geometry.setAttribute("position", new T.BufferAttribute(vertices, 3).setUsage(T.DynamicDrawUsage));
      geometry.setAttribute("normal", new T.BufferAttribute(normals, 3).setUsage(T.DynamicDrawUsage));
      geometry.setAttribute("uv", new T.BufferAttribute(uvs, 2).setUsage(T.DynamicDrawUsage));
      const cable = new T.Mesh(geometry, braid);
      cable.castShadow = true; cable.receiveShadow = true;
      cable.frustumCulled = false; scene.add(cable);

      const connectorGeometries: InstanceType<typeof T.BufferGeometry>[] = [];
      function block(w: number, h: number, d: number, rounding: number, material: InstanceType<typeof T.MeshStandardMaterial>) {
        const geo = new RoundedBoxGeometry(w, h, d, 4, rounding);
        connectorGeometries.push(geo);
        const mesh = new T.Mesh(geo, material); mesh.castShadow = true; mesh.receiveShadow = true;
        return mesh;
      }
      for (const direction of [-1, 1]) {
        const plug = new T.Group(); plug.position.x = direction * 4.1;
        if (direction < 0) plug.rotation.z = Math.PI;
        const collarGeo = new T.CylinderGeometry(.17, .17, .36, 36);
        connectorGeometries.push(collarGeo);
        const collar = new T.Mesh(collarGeo, rubber); collar.rotation.z = Math.PI / 2; collar.position.x = .08; collar.castShadow = true;
        plug.add(collar);
        const body = block(.72, .43, .28, .075, rubber); body.position.x = .51; plug.add(body);
        const seam = block(.025, .365, .245, .025, accent); seam.position.x = .82; plug.add(seam);
        const tip = block(.36, .32, .17, .055, metal); tip.position.x = 1.01; plug.add(tip);
        const opening = block(.012, .237, .095, .035, dark); opening.position.x = 1.195; plug.add(opening);
        scene.add(plug);
      }
      const floorGeo = new T.PlaneGeometry(40, 20);
      const floorMaterial = new T.ShadowMaterial({ color: 0x536b75, opacity: .095 });
      const floor = new T.Mesh(floorGeo, floorMaterial); floor.position.z = -1.0; floor.receiveShadow = true; scene.add(floor);

      const points = Array.from({ length: segments + 1 }, () => new T.Vector3());
      const knottedCurve = new T.CatmullRomCurve3([
        [-4.1,0,0],[-2.65,0,0],[-1.65,.25,.1],[-.9,1.4,.25],
        [1.05,1.25,.48],[1.3,-.8,.28],[-.5,-1.25,-.15],[-1.2,.35,-.4],
        [.15,1,-.45],[1.6,.1,-.3],[.15,-1.2,.28],[-1.25,-.6,.6],
        [-.8,.65,.65],[.85,.55,.15],[1.5,-.15,-.15],[2.65,0,0],[4.1,0,0],
      ].map(([x,y,z]) => new T.Vector3(x,y,z)), false, "centripetal");
      const knotPoints = Array.from({length: segments + 1}, (_, i) => knottedCurve.getPointAt(i / segments));
      const tangent = new T.Vector3(), normal = new T.Vector3(), binormal = new T.Vector3();
      function shape(progress: number) {
        const knot = Math.pow(1 - progress, 1.35);
        for (let i = 0; i <= segments; i++) {
          const t = i / segments, source = knotPoints[i];
          points[i].set(
            source.x * knot + (-4.1 + 8.2 * t) * (1 - knot),
            source.y * knot + .12 * Math.sin(t * Math.PI * 2) * (1 - knot),
            source.z * knot,
          );
        }
        let distance = 0;
        for (let i = 0; i <= segments; i++) {
          if (i) distance += points[i].distanceTo(points[i - 1]);
          tangent.subVectors(points[Math.min(segments, i + 1)], points[Math.max(0, i - 1)]).normalize();
          normal.set(tangent.y, -tangent.x, 0).normalize();
          binormal.crossVectors(tangent, normal).normalize();
          for (let j = 0; j <= rings; j++) {
            const angle = j / rings * Math.PI * 2, c = Math.cos(angle), s = Math.sin(angle);
            const nx = normal.x * c + binormal.x * s, ny = normal.y * c + binormal.y * s, nz = normal.z * c + binormal.z * s;
            const vertex = i * (rings + 1) + j, v = vertex * 3;
            vertices[v] = points[i].x + radius * nx; vertices[v + 1] = points[i].y + radius * ny; vertices[v + 2] = points[i].z + radius * nz;
            normals[v] = nx; normals[v + 1] = ny; normals[v + 2] = nz;
            uvs[vertex * 2] = distance * 1.8; uvs[vertex * 2 + 1] = j / rings;
          }
        }
        geometry.attributes.position.needsUpdate = true;
        geometry.attributes.normal.needsUpdate = true;
        geometry.attributes.uv.needsUpdate = true;
      }

      let current = destination.current, request = 0, lastTime = 0;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
      function render(time: number) {
        request = 0;
        if (disposed || !visible || document.hidden) return;
        const dt = Math.min(.05, (time - lastTime) / 1000 || .016); lastTime = time;
        current = reduced.matches ? destination.current : T.MathUtils.damp(current, destination.current, 8, dt);
        shape(T.MathUtils.clamp(current, 0, 1));
        renderer.render(scene, camera);
        if (Math.abs(current - destination.current) > .00005) request = requestAnimationFrame(render);
      }
      function start() { if (!request && visible && !document.hidden && !disposed) { lastTime = performance.now(); request = requestAnimationFrame(render); } }
      wake.current = start;
      function resize() {
        const { width, height } = node!.getBoundingClientRect();
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        const aspect = width / height;
        const halfWidth = Math.max(5.9, 2.35 * aspect);
        camera.left = -halfWidth; camera.right = halfWidth;
        camera.top = halfWidth / aspect; camera.bottom = -halfWidth / aspect;
        camera.updateProjectionMatrix(); start();
      }
      const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(node!);
      function visibility() { if (document.hidden) { cancelAnimationFrame(request); request = 0; } else start(); }
      document.addEventListener("visibilitychange", visibility);
      reduced.addEventListener("change", start);
      node!.dataset.ready = "true";
      resize();
      cleanup = () => {
        cancelAnimationFrame(request); resizeObserver.disconnect();
        document.removeEventListener("visibilitychange", visibility); reduced.removeEventListener("change", start);
        geometry.dispose(); connectorGeometries.forEach(g => g.dispose()); floorGeo.dispose();
        [braid, rubber, metal, dark, accent, floorMaterial].forEach(m => m.dispose());
        weave.dispose(); environment.dispose(); renderer.dispose();
      };
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) { void initialize(); wake.current(); }
    }, { rootMargin: "150px" });
    observer.observe(node);
    return () => { disposed = true; observer.disconnect(); wake.current = () => {}; cleanup(); };
  }, []);
  return <canvas ref={canvas} aria-hidden="true" />;
}
