
/* Create an array with points within the given margins: */

// function generatePoints() {
//     points = [];
//     for (let i = 1; i <= pointCount; i++) {
//         const midX = offset + Math.round(Math.random() * (width - 2 * offset));
//         const midY = offset + Math.round(Math.random() * (height - 2 * offset));
//         const radius = 1 + Math.floor(Math.random() * maxPointSize);
//         const p = new Point(midX, midY, radius);
//         points.push(p);
//     }
// }

// generatePoints();

const PA = new PointArray(width, height, 20);
// PA.generate();
console.dir(PA);

// <============================================================>

/* Limit all points to a rectangle with a given margin
   within the canvas:
*/

const margin = 0;
ctx.beginPath();
ctx.rect(margin, margin, (width - 2 * margin), (height - 2 * margin));
ctx.stroke();
ctx.fill();

// <============================================================>

let bounds;

function refresh(save = false) {
    ctx.clearRect(0, 0, width, height);
    bounds = new Bounds(PA.points);
    bounds.draw(ctx);
    PA.draw(ctx);
    if (save) {
        boundsUI.save();
    }
}

refresh();

// add an event listener to the canvas itself:

myCanvas.addEventListener("click", function (e) {
    const canvasRect = myCanvas.getBoundingClientRect();
    const mouseX = e.clientX - canvasRect.left;
    const mouseY = e.clientY - canvasRect.top;
    debug.logMouse("click: ", e);
    debug.dir("canvas: ", e);
    debug.dir("parent: ", e.parent);
    debug.dir("target: ", e.target);
    // if (bounds.contains(mouseX, mouseY)) {
    //     debug.log("within bounds");
    // } else {
    //     debug.log("outside bounds")
    // }
    const x = mouseX;
    const y = mouseY;
    console.log('Canvas x,y:', x, y);
    for (let i = 0; i <= 2; i++) {
        for (let j = 0; j <= 2; j++) {
            const handle = bounds.handles.matrix[i][j];
            const inside = handle.contains(x, y);
            if (inside) {
                console.log('Handle (i,j):', i, j);
            }
        }
    }
});

myCanvas.addEventListener("mousemove", (e) => {
    inCanvas.innerText =
        `client: (${e.clientX}, ${e.clientY})
     offset: (${e.offsetX}, ${e.offsetY})`;

    // Get the canvas's position on the page
    const canvasRect = myCanvas.getBoundingClientRect();

    // Calculate the mouse's coordinates relative to the canvas
    const mouseX = e.clientX - canvasRect.left;
    const mouseY = e.clientY - canvasRect.top;

    // WHICH RECT ?
    const rect = { x: 10, width: 100, y: 10, height: 100 };

    // Now, check if these coordinates are inside the rectangle
    if (mouseX >= rect.x && mouseX <= rect.x + rect.width &&
        mouseY >= rect.y && mouseY <= rect.y + rect.height) {
        console.log(`Mouse is hovering over the rectangle at coordinates: (${mouseX}, ${mouseY})`);
        // Perform actions when hovering over the rectangle, like changing the cursor
        myCanvas.style.cursor = 'pointer';
    } else {
        // Revert cursor if not hovering
        myCanvas.style.cursor = 'default';
    }
});

myCanvas.addEventListener("mouseleave", (e) => {
    inCanvas.innerText =
        `(hover canvas)`;
});

