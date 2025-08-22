class Bounds {
    // 
    // Basically a rectangle with:
    // - centered (x, y)
    // - dotted borders
    // - 9 Gizmos for resizing, moving, etc
    // 
    // Derived from any series of points {x, y}
    //
    // TO DO: Gizmo --> Handle
    // 
    constructor(points) {
        this.points = points;

        const [xMin, xMax, yMin, yMax] = this.#centered(this.points);

        this.width = xMax - xMin;
        this.radiusX = this.width / 2;
        this.height = yMax - yMin;
        this.radiusY = this.height / 2;
        this.x = xMin;
        this.y = yMin;

        this.handles = new HandleMatrix();
        this.update();
    }

    update() {
        for (let i = 0; i <= 2; i++) {
            for (let j = 0; j <= 2; j++) {
                const g = this.handles.matrix[i][j];
                if (g) {
                    g.radius = boundsUI.handleSize;
                    g.x = this.x + this.width * (i / 2) - boundsUI.handleSize / 2;
                    g.y = this.y + this.height * (j / 2) - boundsUI.handleSize / 2;
                }
            }
        }
    }

    contains(x, y) {
        const inside = (x >= this.x) && (x <= this.x + this.width) &&
            (y >= this.y) && (y <= this.y + this.height);
        return inside;
    }

    centeredPoint() {
        const avgX = this.points.reduce((accumulator, p) => accumulator + p.x, 0) / this.points.length;
        const avgY = this.points.reduce((accumulator, p) => accumulator + p.y, 0) / this.points.length;
        return new Point(avgX, avgY, 5);
    }

    sort() {
        // Sort the points so that a connecting path can be drawn
        this.points.sort();
    }

    #centered(points) {
        if (!points || points.length == 0) {
            return [];
        }
        let xMin = points[0].x;
        let xMax = xMin;
        let yMin = points[0].y;
        let yMax = yMin;
        for (let p of points) {
            if (p.x < xMin) xMin = p.x;
            if (p.x > xMax) xMax = p.x;
            if (p.y < yMin) yMin = p.y;
            if (p.y > yMax) yMax = p.y;
        }
        return [xMin, xMax, yMin, yMax];
    }

    #outer(points) {
        if (!points || points.length == 0) {
            return [];
        }
        let r = points[0].radius;
        let xMin = points[0].x - r;
        let xMax = points[0].x + r;
        let yMin = points[0].y - r;
        let yMax = points[0].y + r;
        for (let p of points) {
            r = p.radius;
            if (p.x - r < xMin) xMin = p.x - r;
            if (p.x + r > xMax) xMax = p.x + r;
            if (p.y - r < yMin) yMin = p.y - r;
            if (p.y + r > yMax) yMax = p.y + r;
        }
        return [xMin, xMax, yMin, yMax];
    }

    draw(ctx) {
        ctx.save();
        if (boundsUI.data.centered) {
            const [xMin, xMax, yMin, yMax] = this.#centered(this.points);
            ctx.setLineDash([5, 5]);
            ctx.strokeStyle = "white";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.rect(xMin, yMin, xMax - xMin, yMax - yMin);
            ctx.stroke();
        }
        if (boundsUI.data.outer) {
            const [xMin, xMax, yMin, yMax] = this.#outer(this.points);
            ctx.setLineDash([2, 2]);
            ctx.strokeStyle = "red";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.rect(xMin, yMin, xMax - xMin, yMax - yMin);
            ctx.stroke();
        }
        if (boundsUI.data.inner) {
            // find the optimum rectangle to draw e.g. a text-box
        }
        if (boundsUI.data.path) {
            // sort the defining points and draw a shape "around" all points
            // this.update();
            this.points.sort();
            ctx.setLineDash([2, 5]);
            ctx.strokeStyle = "yellow";
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(this.points[0].x, this.points[0].y);
            for (let p of this.points) {
                ctx.lineTo(p.x, p.y);
            }
            ctx.closePath();
            ctx.stroke();
        }
        ctx.restore();
        if (boundsUI.data.handleDisp) {
            for (let i = 0; i <= this.handles.matrix[i].length; i++) {
                for (let j = 0; j <= this.handles.matrix[i][j].length; j++) {
                    this.handles.matrix[i][j].draw(ctx);
                }
            }
        }
        if (boundsUI.data.average) {
            ctx.save();
            ctx.beginPath();
            ctx.strokeStyle = "yellow";
            ctx.fillStyle = "black";
            ctx.lineWidth = 1;
            this.centeredPoint().draw(ctx);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
    }
}
