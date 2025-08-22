class DesignPropertiesDialog extends Dialog {
    constructor(dialogID, toggleBtnID, closeBtnID) {
        super(dialogID, toggleBtnID, closeBtnID);
        this.handleSliders();
        this.handleCheckBoxes();
        // console.log('creating DesignPropertiesDialog');
        // console.dir(this);
    }
    #redraw() {
        // this is not really the place -- some basic class ??
        ctx.clearRect(margin, margin, (width - 2 * margin), (height - 2 * margin));
        for (let p of points) {
            p.draw(ctx);
        }
        bounds.update();
        bounds.draw(ctx);
    }
    handleSliders() {

        function connectSlider(inputID, valueID, parent = document) {
            const input = parent.getElementById(inputID);
            const value = parent.getElementById(valueID);
            // set value to the initial value defined in the .html source:
            value.textContent = input.value;
            return input;
        }

        let input = connectSlider('gizmoSizeSlider', 'gizmoSizeValue', document);
        let gizmoSizeValue = document.querySelector("#gizmoSizeValue");
        input.addEventListener("input", (event) => {
            gizmoSize = Number(event.target.value);
            gizmoSizeValue.textContent = gizmoSize;
            this.#redraw();
        });
    }
    handleCheckBoxes() {
        let inputOuter = document.getElementById('boundsOuter');
        inputOuter.checked = boundsDisplay.outer;
        inputOuter.addEventListener("change", (event) => {
            // let checked = event.target.value;
            boundsDisplay.outer = event.target.checked;
            this.#redraw();
        });
        let inputCentered = document.getElementById('boundsCentered');
        inputCentered.checked = boundsDisplay.centered;
        inputCentered.addEventListener("change", (event) => {
            boundsDisplay.centered = event.target.checked;
            this.#redraw();
        });
        let inputInner = document.getElementById('boundsInner');
        inputInner.checked = boundsDisplay.inner;
        inputInner.addEventListener("change", (event) => {
            boundsDisplay.inner = event.target.checked;
            this.#redraw();
        });
    }
}


const DesignPD = new DesignPropertiesDialog(
    'dlgPD',
    'btnTogglePD',
    'btnClosePD'
);


