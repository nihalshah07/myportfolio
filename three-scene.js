/**
 * 3D Interactive WebGL Scene for Nihal Shah Corporate Portfolio
 * Built with Three.js (Navy Blue, Soft White, and Silver / Platinum Theme)
 * Features:
 * - 3D Floating Enterprise Cloud & Network Core (Navy & Silver wireframe)
 * - 3D Orbiting Data Nodes with dynamic silver/navy connecting laser lines
 * - 3D Wave Particle Cloud Field responding to mouse position & scroll
 * - Smooth inertia drag & orbit controls
 */

(function () {
    const container = document.getElementById('three-hero-container');
    if (!container || typeof THREE === 'undefined') return;

    let scene, camera, renderer;
    let coreGroup, particles, nodesGroup, connectingLines;
    let mouseX = 0, mouseY = 0;
    let targetRotX = 0, targetRotY = 0;
    let isDragging = false, prevMousePos = { x: 0, y: 0 };
    let winHalfX = window.innerWidth / 2;
    let winHalfY = window.innerHeight / 2;
    const clock = new THREE.Clock();

    function init() {
        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || window.innerHeight;

        // 1. Scene & Atmospheric Fog (Soft White & Silver)
        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0xF8FAFC, 0.0017);

        // 2. Camera
        camera = new THREE.PerspectiveCamera(50, width / height, 1, 2000);
        camera.position.set(0, 15, 400);

        // 3. Lighting
        const ambLight = new THREE.AmbientLight(0xFFFFFF, 0.95);
        scene.add(ambLight);

        const dirLight1 = new THREE.DirectionalLight(0x0F2744, 1.8);
        dirLight1.position.set(200, 300, 200);
        scene.add(dirLight1);

        const dirLight2 = new THREE.DirectionalLight(0x94A3B8, 1.4);
        dirLight2.position.set(-200, -200, 150);
        scene.add(dirLight2);

        // 4. Main 3D Enterprise Architecture Core Group
        coreGroup = new THREE.Group();

        // Faceted Wireframe Icosahedron (Navy Blue & Silver)
        const icoGeo = new THREE.IcosahedronGeometry(75, 2);
        const icoMat = new THREE.MeshPhongMaterial({
            color: 0x0A192F,
            wireframe: true,
            transparent: true,
            opacity: 0.45,
            shininess: 95
        });
        const icoMesh = new THREE.Mesh(icoGeo, icoMat);
        coreGroup.add(icoMesh);

        // Translucent Inner Core (Silver/Platinum)
        const innerGeo = new THREE.IcosahedronGeometry(58, 1);
        const innerMat = new THREE.MeshPhongMaterial({
            color: 0xE2E8F0,
            transparent: true,
            opacity: 0.3,
            flatShading: true,
            shininess: 100
        });
        const innerMesh = new THREE.Mesh(innerGeo, innerMat);
        coreGroup.add(innerMesh);

        // Orbiting Torus Rings (Navy & Silver)
        const ringGeo1 = new THREE.TorusGeometry(108, 1.2, 16, 90);
        const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x16365C, transparent: true, opacity: 0.4 });
        const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
        ring1.rotation.x = Math.PI / 3;
        coreGroup.add(ring1);

        const ringGeo2 = new THREE.TorusGeometry(128, 0.9, 16, 90);
        const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x94A3B8, transparent: true, opacity: 0.35 });
        const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
        ring2.rotation.y = Math.PI / 4;
        ring2.rotation.x = Math.PI / 6;
        coreGroup.add(ring2);

        // Orbiting Satellite Data Nodes
        nodesGroup = new THREE.Group();
        const nodeCount = 14;
        const sphereGeo = new THREE.SphereGeometry(3.2, 16, 16);
        const sphereMats = [
            new THREE.MeshStandardMaterial({ color: 0x0A192F, metalness: 0.8, roughness: 0.2 }),
            new THREE.MeshStandardMaterial({ color: 0x1E4675, metalness: 0.9, roughness: 0.1 }),
            new THREE.MeshStandardMaterial({ color: 0x64748B, metalness: 0.7, roughness: 0.3 })
        ];

        const nodeData = [];
        for (let i = 0; i < nodeCount; i++) {
            const mesh = new THREE.Mesh(sphereGeo, sphereMats[i % sphereMats.length]);
            const radius = 100 + (i % 3) * 26;
            const speed = 0.38 + (i % 3) * 0.2;
            const offset = (i / nodeCount) * Math.PI * 2;
            const inclination = (Math.random() - 0.5) * Math.PI * 0.7;

            nodeData.push({ radius, speed, offset, inclination, mesh });
            nodesGroup.add(mesh);
        }
        nodesGroup.userData = { nodeData };
        coreGroup.add(nodesGroup);

        scene.add(coreGroup);

        // 5. Dynamic Laser Connection Lines
        const maxLines = 36;
        const lineGeo = new THREE.BufferGeometry();
        const linePositions = new Float32Array(maxLines * 2 * 3);
        lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

        const lineMat = new THREE.LineBasicMaterial({
            color: 0x1E4675,
            transparent: true,
            opacity: 0.3,
            linewidth: 1
        });
        connectingLines = new THREE.LineSegments(lineGeo, lineMat);
        scene.add(connectingLines);

        // 6. Ambient Particle Wave Field (Navy & Silver)
        const pCount = 450;
        const pGeo = new THREE.BufferGeometry();
        const positions = new Float32Array(pCount * 3);
        const colors = new Float32Array(pCount * 3);

        const colA = new THREE.Color(0x0A192F);
        const colB = new THREE.Color(0x64748B);
        const colC = new THREE.Color(0xCBD5E1);

        for (let i = 0; i < pCount; i++) {
            const idx = i * 3;
            positions[idx] = (Math.random() - 0.5) * 1200;
            positions[idx + 1] = (Math.random() - 0.5) * 750;
            positions[idx + 2] = (Math.random() - 0.5) * 750;

            const c = i % 3 === 0 ? colA : (i % 3 === 1 ? colB : colC);
            colors[idx] = c.r;
            colors[idx + 1] = c.g;
            colors[idx + 2] = c.b;
        }

        pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const pTex = createRoundTexture();
        const pMat = new THREE.PointsMaterial({
            size: 5.5,
            map: pTex,
            vertexColors: true,
            transparent: true,
            opacity: 0.45,
            depthWrite: false
        });

        particles = new THREE.Points(pGeo, pMat);
        scene.add(particles);

        // 7. WebGL Renderer
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(width, height);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setClearColor(0xF8FAFC, 0);

        container.appendChild(renderer.domElement);

        // Listeners
        window.addEventListener('resize', onResize);
        document.addEventListener('mousemove', onMouseMove, { passive: true });

        container.addEventListener('mousedown', onMouseDown);
        document.addEventListener('mouseup', onMouseUp);
        document.addEventListener('mousemove', onMouseDrag);

        container.addEventListener('touchstart', onTouchStart, { passive: true });
        document.addEventListener('touchend', onTouchEnd);
        document.addEventListener('touchmove', onTouchMove, { passive: true });

        window.addEventListener('scroll', onScroll, { passive: true });

        animate();
    }

    function createRoundTexture() {
        const c = document.createElement('canvas');
        c.width = 64;
        c.height = 64;
        const ctx = c.getContext('2d');
        const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 30);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.4, 'rgba(255,255,255,0.7)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(32, 32, 30, 0, Math.PI * 2);
        ctx.fill();
        return new THREE.CanvasTexture(c);
    }

    function onResize() {
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        winHalfX = w / 2;
        winHalfY = h / 2;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    }

    function onMouseMove(e) {
        mouseX = (e.clientX - winHalfX) * 0.0009;
        mouseY = (e.clientY - winHalfY) * 0.0009;
    }

    function onMouseDown(e) {
        isDragging = true;
        prevMousePos = { x: e.clientX, y: e.clientY };
    }

    function onMouseUp() {
        isDragging = false;
    }

    function onMouseDrag(e) {
        if (!isDragging) return;
        const dx = e.clientX - prevMousePos.x;
        const dy = e.clientY - prevMousePos.y;
        targetRotY += dx * 0.005;
        targetRotX += dy * 0.005;
        prevMousePos = { x: e.clientX, y: e.clientY };
    }

    function onTouchStart(e) {
        if (e.touches.length === 1) {
            isDragging = true;
            prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
    }

    function onTouchEnd() {
        isDragging = false;
    }

    function onTouchMove(e) {
        if (isDragging && e.touches.length === 1) {
            const dx = e.touches[0].clientX - prevMousePos.x;
            const dy = e.touches[0].clientY - prevMousePos.y;
            targetRotY += dx * 0.006;
            targetRotX += dy * 0.006;
            prevMousePos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
    }

    function onScroll() {
        const scroll = window.scrollY;
        camera.position.y = 15 - scroll * 0.16;
        coreGroup.rotation.y = scroll * 0.001;
    }

    function animate() {
        requestAnimationFrame(animate);

        const delta = clock.getElapsedTime();

        // 1. Organic Core Motion
        coreGroup.rotation.y += 0.003;
        coreGroup.rotation.x = Math.sin(delta * 0.5) * 0.07;
        coreGroup.position.y = Math.sin(delta * 1.1) * 8;

        // Apply interactive user inertia
        coreGroup.rotation.y += targetRotY * 0.06;
        coreGroup.rotation.x += targetRotX * 0.06;
        targetRotX *= 0.92;
        targetRotY *= 0.92;

        // 2. Camera Follows Cursor Smoothly
        camera.position.x += (mouseX * 140 - camera.position.x) * 0.04;
        camera.position.y += (-mouseY * 90 + 15 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);

        // 3. Orbiting Data Nodes & Laser Line Updates
        const nodeData = nodesGroup.userData.nodeData;
        if (nodeData) {
            const linePositions = connectingLines.geometry.attributes.position.array;
            let lineIdx = 0;

            for (let i = 0; i < nodeData.length; i++) {
                const node = nodeData[i];
                const angle = delta * node.speed + node.offset;

                const x = Math.cos(angle) * node.radius;
                const z = Math.sin(angle) * node.radius;
                const y = Math.sin(angle * 1.4 + node.inclination) * (node.radius * 0.28);

                node.mesh.position.set(x, y, z);

                if (i > 0 && lineIdx < linePositions.length - 6) {
                    const prevNode = nodeData[i - 1];
                    linePositions[lineIdx++] = node.mesh.position.x;
                    linePositions[lineIdx++] = node.mesh.position.y;
                    linePositions[lineIdx++] = node.mesh.position.z;

                    linePositions[lineIdx++] = prevNode.mesh.position.x;
                    linePositions[lineIdx++] = prevNode.mesh.position.y;
                    linePositions[lineIdx++] = prevNode.mesh.position.z;
                }
            }
            connectingLines.geometry.attributes.position.needsUpdate = true;
        }

        // 4. Ambient Wave Drift
        particles.rotation.y = delta * 0.012;
        particles.rotation.x = Math.sin(delta * 0.03) * 0.05;

        renderer.render(scene, camera);
    }

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
        init();
    } else {
        document.addEventListener('DOMContentLoaded', init);
    }
})();
