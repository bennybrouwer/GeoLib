const dlgDebug = document.getElementById('dlgDebug');
const btnToggleDebugger = document.getElementById('btnToggleDebugger');
const btnCloseDebugger = document.getElementById('btnCloseDebugger');

const dbgMouseLog = document.getElementById('dbgMouseLog');
const dbgLog = document.getElementById('dbgLog');

const body = document.body;

// Within onload??:
activateEvents();
// test();

const debug = {
    log: function(str) {
        dbgLog.value += str + `
`;
    },
    dir: function(str) {
        console.dir(str);
    },
    clear: function() {
        dbgLog.value = '';
    },
    logMouse: function(e) {
        dbgMouseLog.innerText =
        `Offset x/y:  ${e.offsetX}, ${e.offsetY}
        Viewport x/y: ${e.clientX}, ${e.clientY}
        Page x/y:     ${e.pageX}, ${e.pageY}
        Screen x/y:   ${e.screenX}, ${e.screenY}`;
        // console.log(e);
    }
}

function activateEvents() {
    btnToggleDebugger.style.boxShadow = '';
    btnToggleDebugger.addEventListener("click", () => {
        if (!dlgDebug.style.display || (dlgDebug.style.display === "none")) {
            dlgDebug.style.display = "block";
            btnToggleDebugger.style.boxShadow = '5px 5px #999999';
        } else {
            dlgDebug.style.display = "none";
            btnToggleDebugger.style.boxShadow = '';
        }
    });

    btnCloseDebugger.addEventListener("click", () => {
        dlgDebug.style.display = "none";
    });

    makeDialogDraggable(document.getElementById("dlgDebug"));

    function makeDialogDraggable(dialog) {
        let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
        const header = document.getElementById(dialog.id + "Header");
        if (header) {
            // if present, the header is where I move the Dialog from:
            header.onmousedown = dragMouseDown;
        } else {
            // otherwise, move the dialog from anywhere inside the dialog
            dialog.onmousedown = dragMouseDown;
        }

        function dragMouseDown(e) {
            e.preventDefault();
            pos3 = e.clientX;
            pos4 = e.clientY;
            document.onmouseup = closeDragElement;
            document.onmousemove = elementDrag;
        }

        function elementDrag(e) {
            e.preventDefault();
            pos1 = pos3 - e.clientX;
            pos2 = pos4 - e.clientY;
            pos3 = e.clientX;
            pos4 = e.clientY;
            dialog.style.left = (dialog.offsetLeft - pos1) + "px";
            dialog.style.top = (dialog.offsetTop - pos2) + "px";
        }

        function closeDragElement() {
            document.onmouseup = null;
            document.onmousemove = null;
        }
    }
}

debug.dir(body);