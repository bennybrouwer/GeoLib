const GIZMO_SIZE = 8; // size of anchor squares

// Helper: Check if mouse is inside gizmo
function isInsideGizmo(pos, gizmo) {
    return pos.x >= gizmo.x && pos.x <= gizmo.x + GIZMO_SIZE &&
        pos.y >= gizmo.y && pos.y <= gizmo.y + GIZMO_SIZE;
}

// Helper: Check if mouse is inside rectangle
function isInsideRect(pos, rect) {
    return pos.x >= rect.x && pos.x <= rect.x + rect.width &&
        pos.y >= rect.y && pos.y <= rect.y + rect.height;
}

class Gizmo {
    constructor(canvas, x, y, name) {
        this.canvas = canvas;
        this.x = x;
        this.y = y;
        this.name = name;
    }

    draw(ctx) {
        ctx.fillRect(gizmo.x, gizmo.y, GIZMO_SIZE, GIZMO_SIZE);
    }

    getCursor() {
        switch (this.name) {
            case 'top-left':
            case 'bottom-right':
                return 'nwse-resize';
            case 'top-right':
            case 'bottom-left':
                return 'nesw-resize';
            case 'top-middle':
            case 'bottom-middle':
                return 'ns-resize';
            case 'left-middle':
            case 'right-middle':
                return 'ew-resize';
            default:
                return 'default';
        }
    }
}

class GizmoMatrix {
    constructor(rect) {
        this.rect = rect;
        this.gizmos = this.getGizmos(rect);
        this.resizingGizmo = null;
        this.#addEvents();
        // save the right reference:
        // this.matrix = this;
        // console.dir(this.matrix);
    }

    getGizmos(rect) {
        // calculated centers
        const halfWidth = rect.width / 2;
        const halfHeight = rect.height / 2;
        const rectX = rect.x - GIZMO_SIZE / 2;
        const rectY = rect.y - GIZMO_SIZE / 2;
        return [
            { name: 'top-left', x: rectX, y: rectY },
            { name: 'top-middle', x: rectX + halfWidth, y: rectY },
            { name: 'top-right', x: rectX + rect.width, y: rectY },
            { name: 'left-middle', x: rectX, y: rectY + halfHeight },
            { name: 'middle-middle', x: rectX + halfWidth, y: rectY + halfHeight },
            { name: 'right-middle', x: rectX + rect.width, y: rectY + halfHeight },
            { name: 'bottom-left', x: rectX, y: rectY + rect.height },
            { name: 'bottom-middle', x: rectX + halfWidth, y: rectY + rect.height },
            { name: 'bottom-right', x: rectX + rect.width, y: rectY + rect.height },
        ];
    }

    drawGizmos(ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        examples.forEach(rect => {
            // Draw rectangle
            ctx.fillStyle = rect.color;
            ctx.fillRect(rect.x, rect.y, rect.width, rect.height);

            // Only draw gizmos if this rect is hovered:
            if (rect === hoveredRect) {
                ctx.fillStyle = 'black';
                this.matrix.getGizmos(rect).forEach(gizmo => {
                    gizmo.draw(ctx);
                });
            }
        });
    }

    #addEvents() {
        // Helper: Get mouse position
        function getMousePos(evt) {
            const rectCanvas = canvas.getBoundingClientRect();
            return {
                x: evt.clientX - rectCanvas.left,
                y: evt.clientY - rectCanvas.top
            };
        }

        console.log("Adding event listeners ...");

        // Mouse down
        canvas.addEventListener('mousedown', (evt) => {
            const mousePos = getMousePos(evt);

            console.log("mouseDown for: ", this);

            examples.forEach(rect => {
                // Check gizmos first
                this.matrix.getGizmos(rect).forEach(gizmo => {
                    if (isInsideGizmo(mousePos, gizmo)) {
                        resizingRect = rect;
                        resizingGizmo = gizmo.name;
                        console.log('Started resizing:', gizmo.name);
                    }
                });

                // Check body if not resizing
                if (!resizingRect && isInsideRect(mousePos, rect)) {
                    draggingRect = rect;
                    offsetX = mousePos.x - rect.x;
                    offsetY = mousePos.y - rect.y;
                    console.log('Started dragging');
                }
            });
        });

        // Mouse move
        canvas.addEventListener('mousemove', (evt) => {
            const mousePos = getMousePos(evt);
            let hovering = false;
            hoveredRect = null; // Reset

            // examples.forEach(rect => {
            //     this.matrix.getGizmos(rect).forEach(gizmo => {
            //         if (isInsideGizmo(mousePos, gizmo)) {
            //             canvas.style.cursor = gizmo.getCursor(gizmo.name);
            //             hovering = true;
            //             hoveredRect = rect;
            //         }
            //     });

            //     if (!hovering && isInsideRect(mousePos, rect)) {
            //         canvas.style.cursor = 'move';
            //         hovering = true;
            //         hoveredRect = rect;
            //     }
            // });

            if (!hovering) {
                canvas.style.cursor = 'default';
            }

            // Move/Resize logic
            if (resizingRect) {
                resizeRectangle(resizingRect, resizingGizmo, mousePos);
                this.matrix.drawGizmos(ctx);
            } else if (draggingRect) {
                draggingRect.x = mousePos.x - offsetX;
                draggingRect.y = mousePos.y - offsetY;
                this.matrix.drawGizmos(ctx);
            } else {
                // this.matrix.drawGizmos(ctx); // <- Redraw anyway because hover state might change
            }
        });

        // Mouse up
        canvas.addEventListener('mouseup', (evt) => {
            draggingRect = null;
            resizingRect = null;
            resizingGizmo = null;
        });

        // Mouse leave (in case user drags outside canvas)
        canvas.addEventListener('mouseleave', (evt) => {
            draggingRect = null;
            resizingRect = null;
            resizingGizmo = null;
        });

        // Mouse move for cursor styling
        canvas.addEventListener('mousemove', (evt) => {
            const mousePos = getMousePos(evt);
            let hovering = false;

            // examples.forEach(rect => {
            //     this.matrix.getGizmos(rect).forEach(gizmo => {
            //         if (isInsideGizmo(mousePos, gizmo)) {
            //             canvas.style.cursor = gizmo.getCursor(gizmo.name);
            //             hovering = true;
            //         }
            //     });

            //     if (!hovering && isInsideRect(mousePos, rect)) {
            //         canvas.style.cursor = 'move';
            //         hovering = true;
            //     }
            // });

            if (!hovering) {
                canvas.style.cursor = 'default';
            }

            // If actually dragging/resizing, move the object
            if (resizingRect) {
                resizeRectangle(resizingRect, resizingGizmo, mousePos);
                this.matrix.drawGizmos(ctx);
            } else if (draggingRect) {
                draggingRect.x = mousePos.x - offsetX;
                draggingRect.y = mousePos.y - offsetY;
                this.matrix.drawGizmos(ctx);
            }
        });
    }   // addEvents()

    // gizmo resizing based on gizmo name
    resizeRectangle(rect, gizmo, mousePos) {
        switch (gizmo.name) {
            case 'top-left':
                rect.width += rect.x - mousePos.x;
                rect.height += rect.y - mousePos.y;
                rect.x = mousePos.x;
                rect.y = mousePos.y;
                break;
            case 'top-middle':
                rect.height += rect.y - mousePos.y;
                rect.y = mousePos.y;
                break;
            case 'top-right':
                rect.width = mousePos.x - rect.x;
                rect.height += rect.y - mousePos.y;
                rect.y = mousePos.y;
                break;
            case 'right-middle':
                rect.width = mousePos.x - rect.x;
                break;
            case 'bottom-right':
                rect.width = mousePos.x - rect.x;
                rect.height = mousePos.y - rect.y;
                break;
            case 'bottom-middle':
                rect.height = mousePos.y - rect.y;
                break;
            case 'bottom-left':
                rect.width += rect.x - mousePos.x;
                rect.height = mousePos.y - rect.y;
                rect.x = mousePos.x;
                break;
            case 'left-middle':
                rect.width += rect.x - mousePos.x;
                rect.x = mousePos.x;
                break;
        }
    }

}