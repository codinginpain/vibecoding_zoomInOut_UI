class InputManager {
    constructor(canvasManager, camera, scene) {
        this.canvas = canvasManager.canvas;
        this.camera = camera;
        this.scene = scene;

        this.isPanning = false;
        this.isDragging = false;

        this.lastX = 0;
        this.lastY = 0;

        this.dragTarget = null;
        this.dragOffset = { x: 0, y: 0 };

        this.setupListeners();
    }

    setupListeners() {
        this.canvas.addEventListener('wheel', this.onWheel.bind(this), { passive: false });
        this.canvas.addEventListener('pointerdown', this.onPointerDown.bind(this));
        window.addEventListener('pointermove', this.onPointerMove.bind(this));
        window.addEventListener('pointerup', this.onPointerUp.bind(this));
    }

    onWheel(e) {
        e.preventDefault();

        // Zoom sensitivity
        const ZOOM_SPEED = 0.001;
        const delta = -e.deltaY * ZOOM_SPEED;
        const factor = 1 + delta;

        // Get mouse position
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        this.camera.zoomAt(factor, x, y);

        // Update UI
        this.updateUI();
    }

    onPointerDown(e) {
        // Prevent default browser dragging
        e.preventDefault();

        const rect = this.canvas.getBoundingClientRect();
        const screenX = e.clientX - rect.left;
        const screenY = e.clientY - rect.top;

        // Check for Middle Mouse or Space bar (simulated) -> Pan
        if (e.button === 1 || e.shiftKey) {
            this.isPanning = true;
            this.lastX = screenX;
            this.lastY = screenY;
            this.canvas.style.cursor = 'grabbing';
            return;
        }

        // Left Click -> Select or Drag
        if (e.button === 0) {
            const worldPos = this.camera.toWorld(screenX, screenY);
            const hitNode = this.scene.hitTest(worldPos.x, worldPos.y);

            // Deselect everything first usually, unless Ctrl is held (multi-select not impl yet)
            // For now, simple single selection
            if (this.scene.selectedNode && this.scene.selectedNode !== hitNode) {
                this.scene.selectedNode.selected = false;
            }

            if (hitNode) {
                // Select node
                hitNode.selected = true;
                this.scene.selectedNode = hitNode;
                this.scene.raise(hitNode); // Bring to front

                // Start dragging
                this.isDragging = true;
                this.dragTarget = hitNode;
                this.dragOffset = {
                    x: worldPos.x - hitNode.x,
                    y: worldPos.y - hitNode.y
                };
            } else {
                // Clicked on empty space
                this.scene.selectedNode = null;
            }
        }
    }

    onPointerMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        const screenX = e.clientX - rect.left;
        const screenY = e.clientY - rect.top;

        if (this.isPanning) {
            const dx = screenX - this.lastX;
            const dy = screenY - this.lastY;

            this.camera.pan(dx, dy);

            this.lastX = screenX;
            this.lastY = screenY;
        } else if (this.isDragging && this.dragTarget) {
            const worldPos = this.camera.toWorld(screenX, screenY);

            this.dragTarget.x = worldPos.x - this.dragOffset.x;
            this.dragTarget.y = worldPos.y - this.dragOffset.y;

            this.canvas.style.cursor = 'move';
        } else {
            // Hover effects (cursor changes)
            /* 
            // Optimization: Don't hit test on every move if expensive
            const worldPos = this.camera.toWorld(screenX, screenY);
            if (this.scene.hitTest(worldPos.x, worldPos.y)) {
                this.canvas.style.cursor = 'pointer';
            } else {
                this.canvas.style.cursor = 'default';
            }
            */
        }
    }

    onPointerUp(e) {
        if (this.isPanning) {
            this.isPanning = false;
            this.canvas.style.cursor = 'default';
        }

        if (this.isDragging) {
            this.isDragging = false;
            this.dragTarget = null;
            this.canvas.style.cursor = 'default';
        }
    }

    updateUI() {
        const zoomEl = document.getElementById('zoom-level');
        if (zoomEl) {
            zoomEl.textContent = `${Math.round(this.camera.zoom * 100)}%`;
        }
    }
}
