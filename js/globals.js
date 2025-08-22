
const boundsUI = {
    data: {
        outer: true,
        centered: true,
        inner: true,
        path: false,
        handleDisp: true,
        handleSize: 4,
        average: false,
    },
    toJSONString: function () {
        return JSON.stringify(this.data);
    },
    save: function () {
        const jsonString = this.toJSONString();
        localStorage.setItem('GeoBounds', jsonString);
        // console.log('JSON Settings saved:', jsonString);
    },
    load: function () {
        const jsonString = localStorage.getItem('GeoBounds');
        console.log('JSON Settings retrieved:', jsonString);
        // const testData = JSON.parse(jsonString);
        // console.dir(testData);
        // return testData;
        if (this.jsonString) {
            this.data = JSON.parse(jsonString);
            // clumsy place to set UI values in index.html -> make this more independent!
            outerBounds.value = this.data.outer;
            centeredBounds.value = this.data.centered;
            path.value = this.data.path;
            handleDisp.value = this.data.handleDisp;
            handleSize.value = this.data.handleSize;
            average.value = this.data.average;
            // document.getElementById('average').value = this.data.average;
        }
        return this;
    }
}

const testUI = boundsUI.load();
console.log("TESTUI: ", testUI);

const myCanvas = document.getElementById("myCanvas");
const ctx = myCanvas.getContext("2d");
const width = myCanvas.width;
const height = myCanvas.height;

// <============================================================>
// Show me which part of the canvas I have selected for drawing
// (centered with size - margins):

ctx.strokeStyle = "red";
ctx.fillStyle = "orange";
ctx.lineWidth = 2;

let points = [];
// let pointCount = 20;
// let pointDisp = true;               // ==> display
let maxPointSize = 6;               // ==> maxRadius
let offset = 2 * maxPointSize;

// <============================================================>
