class Dialog {
    constructor(dialogID, toggleBtnID, closeBtnID) {
        // toggleBtn is somewhere in a menu or so; closeBtn is part of the dialog
        this.dialogID = dialogID;
        // console.log('Initializing: ', dialogID);
        this.dialog = document.getElementById(dialogID);
        if (!this.dialog) {
            console.error('Dialog could not be connected by ID(#): ', dialogID);
            return;
        }
        this.header = document.getElementById(this.dialog.id + "Header");
        if (!this.header) {
            console.warn('Header is not defined for Dialog with ID(#): ', toggleBtnID);
        }
        this.btnToggle = document.getElementById(toggleBtnID);
        if (!this.btnToggle) {
            console.warn('Dialog Toggle Button could not be connected by ID(#): ', toggleBtnID);
        }
        this.btnClose = document.getElementById(closeBtnID);
        if (!this.btnClose) {
            console.warn('Dialog Close Button could not be connected by ID(#): ', closeBtnID);
        }
        this.styleCSS();
        // this.connectActions();
        this.mouseHandler = new BoxMouse(this.dialog, this.header, this.btnToggle, this.btnClose);
        console.log('---> Created dialog:', this.dialogID);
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
        this.dialog.style.backgroundColor = "rgb(153, 94, 138)";
        this.dialog.style.backgroundColor = "rgba(153, 94, 138, 15%)";
        // this.dialog.style.opacity = "20%";
        this.dialog.style.padding = "5px";
        this.dialog.style.borderRadius = "5px";
    }
    #activateButtons() {
        this.btnToggle.style.border = '3px outset black';
        this.btnToggle.addEventListener("click", () => {
            if (!this.dialog.style.display || (this.dialog.style.display === "none")) {
                this.dialog.style.display = "block";
                // this.btnToggle.style.boxShadow = '-3px -3px #222222';
                this.btnToggle.style.border = '3px outset white';
            } else {
                this.dialog.style.display = "none";
                // this.btnToggle.style.boxShadow = '3px 3px #222222';
                this.btnToggle.style.border = '3px inset black';
            }
        });
        this.btnClose.addEventListener("click", () => {
            this.dialog.style.display = "none";
            // this.btnToggle.style.boxShadow = '3px 3px #222222';
            this.btnToggle.style.border = '3px inset black';
        });
    }
    activateMouseEvents() {
        const pos = [0, 0, 0, 0];
        const _dialog = this.dialog;
        if (this.header) {
            // if present, the header is where I move the Dialog from:
            this.header.onmousedown = dragMouseDown;
        } else {
            // otherwise, move the dialog from anywhere inside the dialog
            _dialog.onmousedown = dragMouseDown;
        }

        function dragMouseDown(e) {
            e.preventDefault();
            pos[3] = e.clientX;
            pos[4] = e.clientY;
            document.onmouseup = closeDragElement;
            document.onmousemove = elementDrag;
        }

        function elementDrag(e) {
            e.preventDefault();
            pos[1] = pos[3] - e.clientX;
            pos[2] = pos[4] - e.clientY;
            pos[3] = e.clientX;
            pos[4] = e.clientY;
            _dialog.style.left = (_dialog.offsetLeft - pos[1]) + "px";
            _dialog.style.top = (_dialog.offsetTop - pos[2]) + "px";
            _dialog.style.opacity = "0.8";
        }

        function closeDragElement() {
            document.onmouseup = null;
            document.onmousemove = null;
            _dialog.style.opacity = "1";
        }
    }
    connectActions() {
        this.#activateButtons();
        this.activateMouseEvents();
    }
}

// const dlgTest = new Dialog('dlgTest', 'btnToggleTest', 'btnCloseTest');