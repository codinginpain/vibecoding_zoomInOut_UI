class Scene {
    constructor() {
        this.children = [];
    }

    add(node) {
        this.children.push(node);
    }

    remove(node) {
        this.children = this.children.filter(n => n !== node);
    }

    // Bring to front
    raise(node) {
        this.remove(node);
        this.add(node);
    }

    draw(ctx) {
        for (const child of this.children) {
            child.draw(ctx);
        }
    }

    /**
     * Find the top-most node at the given world coordinates
     */
    hitTest(x, y) {
        // Iterate backwards to find the top-most element first
        for (let i = this.children.length - 1; i >= 0; i--) {
            const child = this.children[i];
            if (child.hitTest(x, y)) {
                return child;
            }
        }
        return null;
    }
}
