class Text extends SceneNode {
    constructor(x, y, text, fontSize = 24, color = '#ffffff') {
        super();
        this.x = x;
        this.y = y;
        this.text = text;
        this.fontSize = fontSize;
        this.color = color;
        this.font = `${fontSize}px Inter, sans-serif`;
    }

    draw(ctx) {
        ctx.save();

        ctx.font = this.font;
        ctx.textBaseline = 'top';
        const metrics = ctx.measureText(this.text);
        const width = metrics.width;
        const height = this.fontSize; // Approx

        if (this.selected) {
            ctx.lineWidth = 1;
            ctx.strokeStyle = '#0d99ff';
            ctx.strokeRect(this.x - 4, this.y - 4, width + 8, height + 8);
        }

        ctx.fillStyle = this.color;
        ctx.fillText(this.text, this.x, this.y);

        ctx.restore();
    }

    hitTest(x, y) {
        // Simple bounding box hit test
        // Need to approximate width since we don't have context here easily
        // In a real app, we'd cache the measureText result
        const estimatedWidth = this.text.length * (this.fontSize * 0.6);
        return (
            x >= this.x &&
            x <= this.x + estimatedWidth &&
            y >= this.y &&
            y <= this.y + this.fontSize
        );
    }
}
