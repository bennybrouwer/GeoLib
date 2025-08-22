class Point {
    constructor(x, y, radius) {
        this.x = x;
        this.y = y;
        this.radius = radius;
        // console.log(this);
    }
    get width() {
        return 2 * this.radius;
    }
    get height() {
        return 2 * this.radius;
    }
    get top() {
        return this.y - this.radius;
    }
    get bottom() {
        return this.y + this.radius;
    }
    get left() {
        return this.x - this.radius;
    }
    get right() {
        return this.x + this.radius;
    }
    get rect() {
        return { x: this.left, y: this.top, width: this.width, height: this.height }
    }
    angle(centroid) {
        return Math.atan2(this.y - centroid.y, this.x - centroid.x);
    }
    draw(ctx) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }
}

class PointArray {
    constructor(width, height, count) {
        this.width = width;
        this.height = height;
        // this.count = count || 0;
        this.points = [];
        this.display = true;
        this.maxRadius = 6;
        this.centroid = {};
        this.generateRandom(count);
    }
    get offset() {
        return 2 * this.maxRadius;
    }
    generateRandom(count) {
        // console.log('Generating', count, 'points');
        if (count) {
            this.count = count;
            this.points = [];
        } else {
            this.count++;
        }
        // console.log('Generating', this.count, 'points');
        for (let i = 1; i <= this.count; i++) {
            const midX = this.offset + Math.round(Math.random() * (this.width - 2 * this.offset));
            const midY = this.offset + Math.round(Math.random() * (this.height - 2 * this.offset));
            const radius = 1 + Math.floor(Math.random() * this.maxRadius);
            const p = new Point(midX, midY, radius);
            this.points.push(p);
        }
        // this.update();
        this.sort();
    }
    draw(ctx) {
        if (this.display) {
            for (let p of this.points) {
                p.draw(ctx);
            }
        }
    }
    update() {
        this.centroid.x = this.points.reduce((sum, p) => sum + p.x, 0) / this.points.length;
        this.centroid.y = this.points.reduce((sum, p) => sum + p.y, 0) / this.points.length;
    }
    sort() {
        // console.log('sorting PointArrray ....');
        // console.log('Before:');
        // console.dir(this.points);
        // Prepare to draw a path ==> Sort the points by angle
        this.update();      // recalculate centroid, just to make sure
        this.points.sort((a, b) => a.angle(this.centroid) - b.angle(this.centroid));
        // console.log('After:');
        // console.dir(this.points);
    }
    
    // A centroid is a geometric center of a shape or a group of points. It's the average position of all the points.
    // In mathematics and physics, the centroid is also known as the center of mass or center of gravity when the
    // object is of uniform density.

    // get centroidX() {
    //     return this.points.reduce((sum, p) => sum + p.x, 0) / this.points.length;
    // }
    // get centroidY() {
    //     return this.points.reduce((sum, p) => sum + p.y, 0) / this.points.length;
    // }
}