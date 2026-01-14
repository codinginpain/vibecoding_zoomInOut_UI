class CanvasManager {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            throw new Error(`Canvas element with id '${canvasId}' not found`);
        }
        this.ctx = this.canvas.getContext('2d');

        // Bind resize event
        window.addEventListener('resize', this.resize.bind(this));

        // Initial resize
        this.resize();
    }

    resize() {
        // Handle DPI scaling for crisp rendering on high-res displays
        const dpr = window.devicePixelRatio || 1;
        const rect = this.canvas.getBoundingClientRect();

        // Set actual size in memory (scaled to account for extra pixel density)
        this.canvas.width = rect.width * dpr;
        this.canvas.height = rect.height * dpr;

        // Scale context to ensure drawing operations match the coordinate system
        this.ctx.scale(dpr, dpr);

        // Store logical size for other systems to use
        this.width = rect.width;
        this.height = rect.height;

        // Reset scale in CSS just in case, though usually handled by width/height style
        this.canvas.style.width = `${rect.width}px`;
        this.canvas.style.height = `${rect.height}px`;
    }

    get context() {
        return this.ctx;
    }
}
