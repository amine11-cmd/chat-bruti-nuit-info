// scene.js - Environnement 3D simplifié pour Chat'Bruiti

class PhilosophicalScene {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.objects = [];
        this.isRotating = true;
        this.currentScene = 'library';
        
        this.init();
        this.createLibraryScene();
        this.animate();
    }
    
    init() {
        // Créer la scène
        this.scene = new THREE.Scene();
        
        // Créer la caméra
        const canvas = document.getElementById('sceneCanvas');
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        
        this.camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
        this.camera.position.set(0, 5, 10);
        
        // Créer le renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: canvas,
            antialias: true,
            alpha: true
        });
        this.renderer.setSize(width, height);
        this.renderer.setPixelRatio(window.devicePixelRatio);
        
        // Lumière
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(10, 20, 15);
        this.scene.add(directionalLight);
        
        // Gestion du redimensionnement
        window.addEventListener('resize', () => this.onResize());
        
        // Contrôles
        this.setupControls();
    }
    
    setupControls() {
        document.getElementById('rotateBtn').addEventListener('click', () => {
            this.isRotating = !this.isRotating;
        });
        
        document.getElementById('zoomInBtn').addEventListener('click', () => {
            this.camera.position.z = Math.max(3, this.camera.position.z - 1);
        });
        
        document.getElementById('zoomOutBtn').addEventListener('click', () => {
            this.camera.position.z = Math.min(20, this.camera.position.z + 1);
        });
        
        document.getElementById('changeSceneBtn').addEventListener('click', () => {
            this.changeScene();
        });
    }
    
    createLibraryScene() {
        // Vider la scène actuelle
        this.objects.forEach(obj => this.scene.remove(obj));
        this.objects = [];
        
        // Sol
        const floorGeometry = new THREE.PlaneGeometry(20, 20);
        const floorMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x3d2c1a,
            side: THREE.DoubleSide
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.rotation.x = Math.PI / 2;
        this.scene.add(floor);
        this.objects.push(floor);
        
        // Murs de livres
        for (let i = 0; i < 50; i++) {
            const book = this.createBook();
            
            // Position aléatoire
            const angle = Math.random() * Math.PI * 2;
            const radius = 8 + Math.random() * 2;
            const x = Math.cos(angle) * radius;
            const z = Math.sin(angle) * radius;
            const y = Math.random() * 5;
            
            book.position.set(x, y, z);
            book.lookAt(0, y, 0);
            
            this.scene.add(book);
            this.objects.push(book);
        }
        
        // Tasse de thé
        const cupGeometry = new THREE.CylinderGeometry(0.3, 0.2, 0.5, 16);
        const cupMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x8b7355,
            transparent: true,
            opacity: 0.8
        });
        const cup = new THREE.Mesh(cupGeometry, cupMaterial);
        cup.position.set(2, 1, 0);
        this.scene.add(cup);
        this.objects.push(cup);
        
        // Papiers volants (idées)
        for (let i = 0; i < 20; i++) {
            const paper = this.createFloatingPaper();
            this.scene.add(paper);
            this.objects.push(paper);
        }
        
        this.currentScene = 'library';
    }
    
    createBook() {
        const width = 0.1 + Math.random() * 0.2;
        const height = 0.8 + Math.random() * 0.4;
        const depth = 0.05 + Math.random() * 0.1;
        
        const geometry = new THREE.BoxGeometry(width, height, depth);
        const colors = [0x8b4513, 0x654321, 0xa0522d, 0xd2691e, 0xcd853f];
        const material = new THREE.MeshPhongMaterial({ 
            color: colors[Math.floor(Math.random() * colors.length)]
        });
        
        return new THREE.Mesh(geometry, material);
    }
    
    createFloatingPaper() {
        const geometry = new THREE.PlaneGeometry(0.3, 0.4);
        const material = new THREE.MeshPhongMaterial({ 
            color: 0xf5f5dc,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.7
        });
        
        const paper = new THREE.Mesh(geometry, material);
        
        // Position aléatoire
        paper.position.set(
            (Math.random() - 0.5) * 10,
            Math.random() * 8,
            (Math.random() - 0.5) * 10
        );
        
        paper.rotation.x = Math.random() * Math.PI;
        paper.rotation.y = Math.random() * Math.PI;
        paper.rotation.z = Math.random() * Math.PI;
        
        // Propriétés pour l'animation
        paper.userData = {
            speed: 0.01 + Math.random() * 0.02,
            rotationSpeed: new THREE.Vector3(
                Math.random() * 0.01,
                Math.random() * 0.01,
                Math.random() * 0.01
            ),
            floatHeight: paper.position.y
        };
        
        return paper;
    }
    
    createAbstractScene() {
        this.objects.forEach(obj => this.scene.remove(obj));
        this.objects = [];
        
        // Fond
        const floorGeometry = new THREE.PlaneGeometry(30, 30);
        const floorMaterial = new THREE.MeshPhongMaterial({ 
            color: 0x1a1a2e,
            side: THREE.DoubleSide
        });
        const floor = new THREE.Mesh(floorGeometry, floorMaterial);
        floor.rotation.x = Math.PI / 2;
        this.scene.add(floor);
        this.objects.push(floor);
        
        // Formes géométriques abstraites
        const shapes = [
            { type: 'icosahedron', color: 0x6d5dfc },
            { type: 'torus', color: 0xff9a76 },
            { type: 'octahedron', color: 0x00ff88 },
            { type: 'torusKnot', color: 0xff4757 },
            { type: 'dodecahedron', color: 0xffcc00 }
        ];
        
        shapes.forEach((shape, i) => {
            let geometry;
            
            switch(shape.type) {
                case 'icosahedron':
                    geometry = new THREE.IcosahedronGeometry(1);
                    break;
                case 'torus':
                    geometry = new THREE.TorusGeometry(1, 0.3, 16, 100);
                    break;
                case 'octahedron':
                    geometry = new THREE.OctahedronGeometry(1);
                    break;
                case 'torusKnot':
                    geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
                    break;
                case 'dodecahedron':
                    geometry = new THREE.DodecahedronGeometry(1);
                    break;
            }
            
            const material = new THREE.MeshPhongMaterial({ 
                color: shape.color,
                transparent: true,
                opacity: 0.8,
                wireframe: Math.random() > 0.5
            });
            
            const mesh = new THREE.Mesh(geometry, material);
            
            const angle = (i / shapes.length) * Math.PI * 2;
            const radius = 5;
            mesh.position.set(
                Math.cos(angle) * radius,
                2,
                Math.sin(angle) * radius
            );
            
            mesh.userData = {
                rotationSpeed: new THREE.Vector3(
                    Math.random() * 0.02,
                    Math.random() * 0.02,
                    Math.random() * 0.02
                ),
                floatOffset: Math.random() * Math.PI * 2
            };
            
            this.scene.add(mesh);
            this.objects.push(mesh);
        });
        
        this.currentScene = 'abstract';
    }
    
    changeScene() {
        if (this.currentScene === 'library') {
            this.createAbstractScene();
        } else {
            this.createLibraryScene();
        }
    }
    
    onResize() {
        const canvas = document.getElementById('sceneCanvas');
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        
        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(width, height);
    }
    
    animate() {
        requestAnimationFrame(() => this.animate());
        
        // Rotation de la scène
        if (this.isRotating) {
            this.scene.rotation.y += 0.002;
        }
        
        // Animation des objets
        this.objects.forEach(obj => {
            if (obj.userData) {
                // Papiers volants
                if (obj.userData.floatHeight !== undefined) {
                    obj.position.y = obj.userData.floatHeight + Math.sin(Date.now() * 0.001 + obj.position.x) * 0.5;
                    obj.rotation.x += obj.userData.rotationSpeed.x;
                    obj.rotation.y += obj.userData.rotationSpeed.y;
                    obj.rotation.z += obj.userData.rotationSpeed.z;
                }
                
                // Formes abstraites
                if (obj.userData.floatOffset !== undefined) {
                    obj.position.y = 2 + Math.sin(Date.now() * 0.001 + obj.userData.floatOffset) * 1;
                    obj.rotation.x += obj.userData.rotationSpeed.x;
                    obj.rotation.y += obj.userData.rotationSpeed.y;
                    obj.rotation.z += obj.userData.rotationSpeed.z;
                }
            }
        });
        
        this.renderer.render(this.scene, this.camera);
    }
}

// Initialiser la scène quand la page est chargée
let scene;

document.addEventListener('DOMContentLoaded', () => {
    scene = new PhilosophicalScene();
});