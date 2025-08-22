class CanvasMouse {
    constructor(canvas, shapes) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.shapes = shapes;

        this.draggingRect = null;
        this.resizingRect = null;
        this.resizingHandle = null;
        this.offsetX = 0;
        this.offsetY = 0;

        this.HANDLE_SIZE = 16;

        this.connectEvents();
        // this.unselectAll();
    }

    getMousePos(evt) {
        const rectCanvas = this.canvas.getBoundingClientRect();
        return {
            x: evt.clientX - rectCanvas.left,
            y: evt.clientY - rectCanvas.top
        };
    }

    unselectAll() {
        this.shapes.forEach(shape => {
            shape.selected = false;
        });
    }

    // Helper: Check if mouse is inside handle
    isInsideHandle(pos, handle) {
        return pos.x >= handle.x && pos.x <= handle.x + this.HANDLE_SIZE &&
            pos.y >= handle.y && pos.y <= handle.y + this.HANDLE_SIZE;
    }

    // Helper: Check if mouse is inside rectangle
    isInsideRect(pos, rect) {
        return pos.x >= rect.x && pos.x <= rect.x + rect.width &&
            pos.y >= rect.y && pos.y <= rect.y + rect.height;
    }

    // Helper: Decide cursor style based on handle name
    getCursorForHandle(handleName) {
        switch (handleName) {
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

    // Helper: Get handle positions
    getHandles(rect) {
        const halfSize = HANDLE_SIZE / 2;
        return [
            { name: 'top-left', x: rect.x - halfSize, y: rect.y - halfSize },
            { name: 'top-middle', x: rect.x + rect.width / 2 - halfSize, y: rect.y - halfSize },
            { name: 'top-right', x: rect.x + rect.width - halfSize, y: rect.y - halfSize },
            { name: 'right-middle', x: rect.x + rect.width - halfSize, y: rect.y + rect.height / 2 - halfSize },
            { name: 'bottom-right', x: rect.x + rect.width - halfSize, y: rect.y + rect.height - halfSize },
            { name: 'bottom-middle', x: rect.x + rect.width / 2 - halfSize, y: rect.y + rect.height - halfSize },
            { name: 'bottom-left', x: rect.x - halfSize, y: rect.y + rect.height - halfSize },
            { name: 'left-middle', x: rect.x - halfSize, y: rect.y + rect.height / 2 - halfSize }
        ];
    }

    drawHandle(shape) {
        this.ctx.fillStyle = 'black';
        this.getHandles(shape).forEach(handle => {
            this.ctx.fillRect(handle.x, handle.y, this.HANDLE_SIZE, this.HANDLE_SIZE);
        });
    }

    drawHandles() {
        this.shapes.forEach(shape => {
            if (shape.selected) {
                this.drawHandle(shape);
                // this.ctx.fillStyle = 'black';
                // this.getHandles(shape).forEach(handle => {
                //     this.ctx.fillRect(handle.x, handle.y, HANDLE_SIZE, HANDLE_SIZE);
                // });
            };
        });
    }

    drawShapes() {
        this.ctx.clearRect(0, 0, canvas.width, canvas.height);

        this.shapes.forEach(shape => {
            // Draw rectangle
            this.ctx.fillStyle = shape.color;
            this.ctx.fillRect(shape.x, shape.y, shape.width, shape.height);

            // Draw resize handles
            if (shape.selected) {
                this.drawHandle(shape);
                // this.ctx.fillStyle = 'black';
                // mouse.getHandles(shape).forEach(handle => {
                //     this.ctx.fillRect(handle.x, handle.y, this.HANDLE_SIZE, this.HANDLE_SIZE);
                // });
            }
        });
    }


    connectEvents() {
        // Mouse down
        this.canvas.addEventListener('mousedown', (evt) => {
            const mousePos = this.getMousePos(evt);
            this.unselectAll();
            console.log("Mouse DOWN in Canvas");
            // this.drawHandles();

            this.shapes.forEach(shape => {
                // Check handles first
                this.getHandles(shape).forEach(handle => {
                    if (this.isInsideHandle(mousePos, handle)) {
                        console.log("Mouse DOWN on Handle: ");
                        console.dir(shape);
                        shape.selected = true;
                        this.resizingRect = shape;
                        this.resizingHandle = handle.name;
                        // console.log('Started resizing:', handle.name);
                    }
                });
                
                // Check body if not resizing
                if (!this.resizingRect && this.isInsideRect(mousePos, shape)) {
                    console.log("Mouse DOWN on Shape: ");
                    shape.selected = true;
                    this.draggingRect = shape;
                    this.offsetX = mousePos.x - shape.x;
                    this.offsetY = mousePos.y - shape.y;
                    this.drawHandle(shape);
                    // console.log('Started dragging');
                }
            });
            this.drawShapes();
        });

        // Mouse move for cursor styling
        this.canvas.addEventListener('mousemove', (evt) => {
            const mousePos = this.getMousePos(evt);
            let hovering = false;

            this.shapes.forEach(rect => {
                this.getHandles(rect).forEach(handle => {
                    if (this.isInsideHandle(mousePos, handle)) {
                        this.canvas.style.cursor = this.getCursorForHandle(handle.name);
                        hovering = true;
                    }
                });

                if (!hovering && this.isInsideRect(mousePos, rect)) {
                    this.canvas.style.cursor = 'move';
                    hovering = true;
                }
            });

            if (!hovering) {
                this.canvas.style.cursor = 'default';
            }

            // If actually dragging/resizing, move the object
            if (this.resizingRect) {
                this.resizeRectangle(this.resizingRect, this.resizingHandle, mousePos);
                this.drawShapes();
            } else if (this.draggingRect) {
                this.draggingRect.x = mousePos.x - this.offsetX;
                this.draggingRect.y = mousePos.y - this.offsetY;
                this.drawShapes();
            }
        });

        // Mouse up
        this.canvas.addEventListener('mouseup', (evt) => {
            this.draggingRect = null;
            this.resizingRect = null;
            this.resizingHandle = null;
        });

        // Mouse leave (in case user drags outside canvas)
        this.canvas.addEventListener('mouseleave', (evt) => {
            this.draggingRect = null;
            this.resizingRect = null;
            this.resizingHandle = null;
        });
    }

    // Handle resizing based on handle name
    resizeRectangle(rect, handleName, mousePos) {
        switch (handleName) {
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