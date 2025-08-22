class Handle extends Point {
    constructor(x, y, radius=1) {
        super(x, y, radius);
        this.status = "sleep";
        this.selected = false;
    }

    draw(ctx) {
        console.log('DRAW')
        ctx.save();
        ctx.strokeStyle = "black";
        ctx.fillStyle = "lightblue";
        ctx.lineWidth = 4;
        ctx.beginPath();
        const r2 = (boundsUI.data.handleSize * this.radius / 2);
        console.log(this.x, r2, this.radius);
        ctx.rect(
            this.x - r2 / 2 + this.radius / 2,
            this.y - r2 / 2 + this.radius / 2,
            r2,
            r2);
        ctx.fill();
        ctx.stroke();
        // ctx.closePath();
        ctx.restore();
    }

    statusStr() {
        return "[" + this.x + "," + this.y + "]: " + this.status; 
    }

    showStatus() {
        console.log(this.statusStr());
    }

    contains(x, y) {
        const r = this.radius;
        console.log(this.x - r, this.y - r, 'contains: ', x, y, '?');
        const inside = (x >= this.x - r) && (x <= this.x + r) &&
                (y >= this.y - r) && (y <= this.y + r);
        return inside;
    }
}

// const t = new Handle(1,1,1);
// console.log(t);

class HandleMatrix {
    constructor() {
        // this.matrix = [];
        this.matrix = [[],[],[]];
        console.log('Starting with:',this.matrix);
        for (let i = 0; i <=2; i++) {
            // this.matrix.push([]);
            // console.log(i, this.matrix);
            for (let j = 0; j <=2; j++) {
                const h = new Handle(i,j,4);
                console.log('Adding:',h);
                this.matrix[i] = h;
                // this.matrix[i][j].showStatus();
            }
            // this.matrix[i] = [];
            // for (let j = 0; j <=2; j++) {
            //     this.matrix[i][j] = new Handle(5, 5, 4);
            //     // this.matrix[i][j].showStatus();
            // }
        }
        console.log(this.matrix);
    }
}