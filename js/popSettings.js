const dlgSettings = document.getElementById('dlgSettings');
const btnToggleSettings = document.getElementById('btnToggleSettings');
const btnCloseSettings = document.getElementById('btnCloseSettings');

// const body = document.body;

// Within onload??:
activateSettingsEvents();
// test();

function activateSettingsEvents() {
    btnToggleSettings.style.boxShadow = '';
    btnToggleSettings.addEventListener("click", () => {
        if (!dlgSettings.style.display || (dlgSettings.style.display === "none")) {
            dlgSettings.style.display = "block";
            btnToggleSettings.style.boxShadow = '5px 5px #999999';
        } else {
            dlgSettings.style.display = "none";
            btnToggleSettings.style.boxShadow = '';
        }
    });

    btnCloseSettings.addEventListener("click", () => {
        dlgSettings.style.display = "none";
    });

    makeDialogDraggable(document.getElementById("dlgSettings"));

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

