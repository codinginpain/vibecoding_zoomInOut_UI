class Renderer {
    constructor(canvasManager, camera, scene) {
        this.canvasManager = canvasManager;
        this.camera = camera;
        this.scene = scene;
        this.animationId = null;
    }

    start() {
        if (!this.animationId) {
            this.loop();
        }
    }

    stop() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }

    loop() {
        this.render();
        this.animationId = requestAnimationFrame(() => this.loop());
    }

    render() {
        const ctx = this.canvasManager.context;
        const width = this.canvasManager.width;
        const height = this.canvasManager.height;

        // Clear Screen
        // Note: We use setTransform to reset the matrix before clearing to ensure we clear the whole screen
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, width, height);

        // Draw Infinite Grid Background
        this.drawGrid(ctx, width, height);

        // Apply Camera Transform
        ctx.save();
        this.camera.apply(ctx);

        // Draw Scene
        this.scene.draw(ctx);

        ctx.restore();
    }

    drawGrid(ctx, width, height) {
        const zoom = this.camera.zoom;
        const offsetX = this.camera.x;
        const offsetY = this.camera.y;

        // Define grid spacing
        const gridSize = 50 * zoom;

        // Fade out grid when it gets too small
        if (gridSize < 10) return;

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;

        // Calculate offset for infinite grid effect
        // We want the grid lines to stay fixed in world space
        const startX = offsetX % gridSize;
        const startY = offsetY % gridSize;

        ctx.beginPath();

        // Vertical lines
        for (let x = startX; x < width; x += gridSize) {
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
        }

        // Horizontal lines
        for (let y = startY; y < height; y += gridSize) {
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
        }

        ctx.stroke();
    }
}
