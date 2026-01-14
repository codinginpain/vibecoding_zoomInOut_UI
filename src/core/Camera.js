class Camera {
    constructor() {
        this.x = 0;
        this.y = 0;
        this.zoom = 1;

        // Limits
        this.minZoom = 0.1;
        this.maxZoom = 10;
    }

    /**
     * Convert World coordinates to Screen coordinates
     */
    toScreen(worldX, worldY) {
        return {
            x: (worldX * this.zoom) + this.x,
            y: (worldY * this.zoom) + this.y
        };
    }

    /**
     * Convert Screen coordinates to World coordinates
     */
    toWorld(screenX, screenY) {
        return {
            x: (screenX - this.x) / this.zoom,
            y: (screenY - this.y) / this.zoom
        };
    }

    /**
     * Apply the camera transformation to the canvas context
     * @param {CanvasRenderingContext2D} ctx 
     */
    apply(ctx) {
        ctx.translate(this.x, this.y);
        ctx.scale(this.zoom, this.zoom);
    }

    pan(dx, dy) {
        this.x += dx;
        this.y += dy;
    }

    zoomAt(factor, inputX, inputY) {
        const newZoom = this.zoom * factor;

        // Clamp zoom
        if (newZoom < this.minZoom || newZoom > this.maxZoom) return;

        // Calculate world point under mouse BEFORE zoom
        const worldPos = this.toWorld(inputX, inputY);

        this.zoom = newZoom;

        // Calculate where that world point is on screen AFTER zoom
        // We want (worldPos.x * newZoom) + newX = inputX
        // So newX = inputX - (worldPos.x * newZoom)

        this.x = inputX - (worldPos.x * this.zoom);
        this.y = inputY - (worldPos.y * this.zoom);
    }
}
