// Imports removed for local file support
// Classes are now loaded globally via index.html scripts

class App {
    constructor() {
        this.canvasManager = new CanvasManager('canvas');
        this.camera = new Camera();
        this.scene = new Scene();
        this.renderer = new Renderer(this.canvasManager, this.camera, this.scene);
        this.inputManager = new InputManager(this.canvasManager, this.camera, this.scene);

        this.init();
        this.setupUI();
    }

    init() {
        // Add some demo shapes
        const r1 = new Rect(100, 100, 200, 150, '#ff5555');
        const r2 = new Rect(400, 200, 100, 100, '#55ff55');
        const r3 = new Rect(-150, 300, 300, 80, '#5555ff'); // Negative coordinates to test infinite space

        const c1 = new Circle(600, 150, 50, '#ffcc00');
        const t1 = new Text(100, 50, "Hello ZUI World!", 32);

        this.scene.add(r1);
        this.scene.add(r2);
        this.scene.add(r3);
        this.scene.add(c1);
        this.scene.add(t1);

        // Start render loop
        this.renderer.start();

        console.log('ZUI App Initialized');
    }

    setupUI() {
        const btnRect = document.getElementById('add-rect');
        btnRect.addEventListener('click', (e) => {
            console.log('Add Rect Clicked');
            e.stopPropagation(); // Just in case
            // Add at center of screen (approx)
            const view = this.camera.toWorld(this.canvasManager.width / 2, this.canvasManager.height / 2);
            const r = new Rect(view.x - 50, view.y - 50, 100, 100, this.randomColor());
            this.scene.add(r);
        });

        const btnCircle = document.getElementById('add-circle');
        btnCircle.addEventListener('click', (e) => {
            console.log('Add Circle Clicked');
            e.stopPropagation();
            const view = this.camera.toWorld(this.canvasManager.width / 2, this.canvasManager.height / 2);
            const c = new Circle(view.x, view.y, 50, this.randomColor());
            this.scene.add(c);
        });

        const btnText = document.getElementById('add-text');
        btnText.addEventListener('click', (e) => {
            console.log('Add Text Clicked');
            e.stopPropagation();
            const view = this.camera.toWorld(this.canvasManager.width / 2, this.canvasManager.height / 2);
            const t = new Text(view.x - 50, view.y, "New Text", 24, '#ffffff');
            this.scene.add(t);
        });
    }

    randomColor() {
        return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    }
}

// Start immediately (Modules are deferred by default, so body exists)
new App();
