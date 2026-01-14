class SceneNode {
    constructor() {
        this.x = 0;
        this.y = 0;
        this.selected = false;
        this.dragging = false;
    }

    draw(ctx) {
        // To be implemented by subclasses
    }

    /**
     * Check if point (world space) is inside this node
     */
    hitTest(x, y) {
        return false;
    }
}
