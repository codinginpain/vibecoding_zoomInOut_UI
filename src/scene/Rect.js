class Rect extends SceneNode {
    constructor(x, y, width, height, color = '#cccccc') {
        super();
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
    }

    draw(ctx) {
        ctx.save();

        ctx.fillStyle = this.color;

        if (this.selected) {
            ctx.lineWidth = 2;
            ctx.strokeStyle = '#0d99ff'; // Selection color
            // Draw slightly larger stroke
            ctx.strokeRect(this.x - 2, this.y - 2, this.width + 4, this.height + 4);
        }

        ctx.fillRect(this.x, this.y, this.width, this.height);

        // Simple text label for debugging
        ctx.fillStyle = 'rgba(0,0,0,0.5)';
        ctx.font = '12px sans-serif';
        ctx.fillText(`(${Math.round(this.x)}, ${Math.round(this.y)})`, this.x + 5, this.y + 16);

        ctx.restore();
    }

    hitTest(x, y) {
        return (
            x >= this.x &&
            x <= this.x + this.width &&
            y >= this.y &&
            y <= this.y + this.height
        );
    }
}
