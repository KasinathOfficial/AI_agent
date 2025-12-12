class Scene3D {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.container = document.querySelector('.canvas-container');
        
        // Initialize Three.js
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0xE8F4F8);
        
        // Camera setup
        this.camera = new THREE.PerspectiveCamera(
            75,
            this.container.clientWidth / this.container.clientHeight,
            0.1,
            1000
        );
        this.camera.position.set(0, 0.5, 4);
        this.camera.lookAt(0, 0.5, 0);
        
        // Renderer setup
        this.renderer = new THREE.WebGLRenderer({ 
            canvas: this.canvas, 
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowShadowMap;
        
        // Add lights
        this.setupLights();
        
        // Create lion
        this.lion = new Lion(this.scene);
        
        // Add ground
        this.addGround();
        
        // Handle window resize
        window.addEventListener('resize', () => this.onWindowResize());
        
        // Start animation loop
        this.animate();
        
        // Hide loading text
        document.getElementById('loadingText').style.display = 'none';
    }

    setupLights() {
        // Ambient light for overall illumination
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);

        // Main directional light (sun-like)
        this.mainLight = new THREE.DirectionalLight(0xffffff, 0.8);
        this.mainLight.position.set(5, 10, 5);
        this.mainLight.target.position.set(0, 0, 0);
        this.mainLight.castShadow = true;
        
        this.mainLight.shadow.mapSize.width = 2048;
        this.mainLight.shadow.mapSize.height = 2048;
        this.mainLight.shadow.camera.near = 0.5;
        this.mainLight.shadow.camera.far = 50;
        this.mainLight.shadow.camera.left = -20;
        this.mainLight.shadow.camera.right = 20;
        this.mainLight.shadow.camera.top = 20;
        this.mainLight.shadow.camera.bottom = -20;
        
        this.scene.add(this.mainLight);
        this.scene.add(this.mainLight.target);

        // Fill light for shadows
        const fillLight = new THREE.DirectionalLight(0xff9999, 0.3);
        fillLight.position.set(-5, 8, -5);
        this.scene.add(fillLight);

        // Warm accent light
        const accentLight = new THREE.PointLight(0xffcc77, 0.4);
        accentLight.position.set(3, 3, 3);
        this.scene.add(accentLight);
    }

    addGround() {
        // Ground plane
        const groundGeometry = new THREE.PlaneGeometry(20, 20);
        const groundMaterial = new THREE.MeshLambertMaterial({ 
            color: 0x90EE90,
            side: THREE.DoubleSide
        });
        const ground = new THREE.Mesh(groundGeometry, groundMaterial);
        ground.rotation.x = -Math.PI / 2;
        ground.position.y = -2.5;
        ground.receiveShadow = true;
        this.scene.add(ground);

        // Add a subtle grid background for depth perception
        const gridHelper = new THREE.GridHelper(20, 20, 0x888888, 0xcccccc);
        gridHelper.position.y = -2.49;
        gridHelper.material.transparent = true;
        gridHelper.material.opacity = 0.2;
        this.scene.add(gridHelper);
    }

    animate() {
        requestAnimationFrame(() => this.animate());

        // Update lion animation
        this.lion.update();

        // Subtle camera sway
        const time = Date.now() * 0.0001;
        this.camera.position.x = Math.sin(time * 0.5) * 0.3;
        
        // Rotate light to simulate day/night
        const lightAngle = time * 0.1;
        this.mainLight.position.x = Math.cos(lightAngle) * 10;
        this.mainLight.position.z = Math.sin(lightAngle) * 10;

        this.renderer.render(this.scene, this.camera);
    }

    onWindowResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
}

// Initialize scene when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.scene3D = new Scene3D();
});
