class DebugDialog extends Dialog {
    constructor(dialogID, toggleBtnID, closeBtnID) {
        super(dialogID, toggleBtnID, closeBtnID);
        this.#initContents();
    }
    #initContents() {
        this.dbgMouseLog = document.getElementById('dbgMouseLog');
        this.dbgLog = document.getElementById('dbgLog');
    };
    log(str) {
        dbgLog.value += (str + '\n');
    }
    dir(str, e) {
        // console.log(str);
        // console.dir(e);
    }
    clear() {
        dbgLog.value = '';
    }
    logMouse(title, e) {
        this.dbgMouseLog.innerText =
            `Mouse: ${title}`;
        if (e) {
            this.dbgMouseLog.innerText += `
            Offset x/y:   ${e.offsetX}, ${e.offsetY}
            Viewport x/y: ${e.clientX}, ${e.clientY}
            Page x/y:     ${e.pageX}, ${e.pageY}
            Screen x/y:   ${e.screenX}, ${e.screenY}
            `;
        }
    }
    logBox(box, title) {
        this.dbgMouseLog.innerText =
            `Box: ${title}`;
        if (box) {
            this.dbgMouseLog.innerText += `
            startX:   ${box.startX}
            currentX: ${box.currentX}
            `;
        }
    }
}

const debug = new DebugDialog(
    'dlgDebug',
    'btnToggleDebugger',
    'btnCloseDebugger'
);
