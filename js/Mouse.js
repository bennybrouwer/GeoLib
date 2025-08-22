// The Mouse class is the (abstract ?) interface for
// reading and storing DOM mouse-events.
// 
// For moving / manipulating HTML objects, use the
// derived BoxMouse.
// 
// For working on a canvas, use the derived CanvasMouse

class Mouse {
    constructor(target) {
        this.reset();
        this.target = target;
        console.log('==> Mouse Class created for:');
        console.dir(this.target);
    }
    reset() {
        this.x = undefined;
        this.y = undefined;
        this.pressed = false;
        this.selecting = false;
        this.dragging = false;
        this.draggedOject = null;
        this.shift = false;
        this.ctrl = false;
        this.alt = false;
    }

    storeEvent(mouseEvent) {
        this.x = mouseEvent.offsetX;
        this.y = mouseEvent.offsetY;
        // this.x = mouseEvent.clientX;
        // this.y = mouseEvent.clientY;
        this.shift = mouseEvent.shiftKey;
        this.ctrl = mouseEvent.ctrlKey;
        this.alt = mouseEvent.altKey;
    }
}

// The BoxMouse class is for manipulating - mainly moving -
// HTML elements, designed for popups but may also be useful
// for e.g. moving contents in a grid (not yet implemented).
class BoxMouse extends Mouse {
    constructor(target, header, btnToggle, btnClose) {
        super(target);
        // target is the element to be dragged or manipulated:
        // popup dialog or maybe a div;
        // dialogs with a header only respond to the mouse
        // when pressed on the header:
        this.header = header;
        console.log('Header: ', this.header);
        // Interact with (menu) buttons if present:
        this.btnToggle = btnToggle;
        this.btnClose = btnClose;
        // this.pos = [0, 0, 0, 0];
        this.startX = 0;
        this.currentX = 0;
        this.startY = 0;
        this.currentY = 0;

        // if (this.header) {
        //     // if present, the header is where I move the target from:
        //     this.header.onmousedown = this.dragMouseDown;
        //     console.log('Header: ', this.header);
        // } else {
        //     // otherwise, move the target from anywhere inside the target
        //     this.target.onmousedown = this.dragMouseDown;
        // }
        this.styleCSS();
        this.#activateButtons();
        // this.#generateEvents();

        // TRY USING BIND:
        if (this.header) {
            // if present, the header is where I move the target (dialog) from:
            this.handler = this.header;
        } else {
            // otherwise, move the target (dialog) from anywhere inside the (dialog) dialog
            this.handler = this.target;
        }
        console.log('Mouse this.Handler: ', this.handler)
        this.handler.onmousedown = this.dragMouseDown.bind(this);

        // console.log('==> Box Mouse created:');
        // console.dir(this);
        // console.log('\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\');
    }

    dragMouseDown(e) {
        e.preventDefault();
        console.log('DOWN');
        this.startX = e.clientX;
        this.startY = e.clientY;
        this.currentX = e.clientX;
        this.currentY = e.clientY;
        this.handler.onmouseup = this.closeDragElement.bind(this);
        // document.onmousemove = elementDrag;
        console.log(this.handler);
        this.handler.onmousemove = this.elementDrag.bind(this);
        debug.logBox(this, 'dragMouseDown');
    }
    
    elementDrag(e) {
        e.preventDefault();
        console.log('DRAGGING');
        // this.startX = this.currentX - e.clientX;
        // this.startY = this.currentY - e.clientY;
        this.currentX = e.clientX;
        this.currentY = e.clientY;
        this.target.style.left = (this.target.offsetLeft + this.currentX - this.startX) + "px";
        this.target.style.top = (this.target.offsetTop + this.currentY - this.startY) + "px";
        this.target.style.opacity = "0.8";
        debug.logBox(this, 'elementDrag');
    }
    
    closeDragElement() {
        this.handler.onmouseup = null;
        this.handler.onmousemove = null;
        this.target.style.opacity = "1";
        console.log('MOUSE CLOSED');
    }

    styleCSS() {
        // All the styling should go to a .CSS file of course.
        // This is just to try out some possibilities
        // header is not required
        if (this.header) {
            this.header.style.cursor = "move";
            this.header.style.padding = "2px";
            this.header.style.border = "2px solid black";
            this.header.style.borderRadius = "5px";
            // this.header.style.backgroundColor = "rgb(153, 94, 138)";
            this.header.style.backgroundColor = "green";
            this.header.style.color = "whitesmoke";
            // console.log('Formatted header for: ', this.dialogID);
            // console.dir(this.header.style);
        }
        this.target.style.backgroundColor = "rgb(153, 94, 138)";
        this.target.style.backgroundColor = "rgba(153, 94, 138, 15%)";
        // this.target.style.opacity = "20%";
        this.target.style.padding = "5px";
        this.target.style.borderRadius = "5px";
    }

    #activateButtons() {
        if (this.btnToggle) {
            this.btnToggle.style.border = '3px outset black';
            this.btnToggle.addEventListener("click", () => {
                if (!this.target.style.display || (this.target.style.display === "none")) {
                    this.target.style.display = "block";
                    // this.btnToggle.style.boxShadow = '-3px -3px #222222';
                    this.btnToggle.style.border = '3px outset white';
                } else {
                    this.target.style.display = "none";
                    // this.btnToggle.style.boxShadow = '3px 3px #222222';
                    this.btnToggle.style.border = '3px inset black';
                }
            });
        } else {
            console.warn('TOGGLE Button was not found or identified.');
        }
        if (this.btnClose) {
            this.btnClose.addEventListener("click", () => {
                this.target.style.display = "none";
                // this.btnToggle.style.boxShadow = '3px 3px #222222';
                this.btnToggle.style.border = '3px inset black';
            });
        } else {
            console.warn('CLOSE Button was not found or identified.');
        }
    }

    #generateEvents() {
        const _target = this.target;
        let startX, startY, currentX, currentY;
        let handler;
        if (this.header) {
            // if present, the header is where I move the target (dialog) from:
            let handler = this.header;
        } else {
            // otherwise, move the target (dialog) from anywhere inside the (dialog) dialog
            let handler = this.target;
        }
        console.log('Mouse Handler: ', handler)
        handler.onmousedown = dragMouseDown;

        function dragMouseDown(e) {
            e.preventDefault();
            console.log('DOWN');
            currentX = e.clientX;
            currentY = e.clientY;
            handler.onmouseup = closeDragElement;
            // document.onmousemove = elementDrag;
            console.log(handler);
            handler.onmousemove = elementDrag;
        }
        function elementDrag(e) {
            e.preventDefault();
            console.log('DRAGGING');
            startX = currentX - e.clientX;
            startY = currentY - e.clientY;
            currentX = e.clientX;
            currentY = e.clientY;
            _target.style.left = (_target.offsetLeft - currentX) + "px";
            _target.style.top = (_target.offsetTop - currentY) + "px";
            _target.style.opacity = "0.8";
        }
        function closeDragElement() {
            // document.onmouseup = null;
            // document.onmousemove = null;
            document.onmouseup = null;
            document.onmousemove = null;
            _target.style.opacity = "1";
        }
    }
}

// The CanvasMouse class is for drawing on a canvas and handling
// canvas related objects
class CanvasMouse extends Mouse {
    constructor(canvas) {
        super(canvas);
        this.canvas = canvas;
        this.context = this.canvas.getContext('2d');
        this.reset();
    }
    reset() {
        super.reset();
        this.rect = this.canvas.getBoundingClientRect();
    }
    getPosInCanvas(event) {
        return {
            x: event.clientX - this.rect.left - this.canvas.clientLeft,
            y: event.clientY - this.rect.top - this.canvas.clientTop
        }
    }
    getMousePos(event) {
        const scaleX = this.canvas.width / this.rect.width;
        const scaleY = this.canvas.height / this.rect.height;
        return [
            (event.clientX - this.rect.left) * scaleX,
            (event.clientY - this.rect.top) * scaleY];
    }

    storeMouseData(event) {
        [this.x, this.y] = this.getMousePos(event);
    }

}
