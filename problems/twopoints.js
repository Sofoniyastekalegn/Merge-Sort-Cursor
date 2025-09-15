// javascirpt program to find closet spoint 

// function to compute Euclidean distance betweeen towo points 

function distance(p1, p2) {
    return Math.sqrt((p1[0] - p2[0] ** + (p1[1] - p2[1]) ** 2);
    )
}

// function that returns the smallest distance 
// between any pair of points 

function minDistance(points) {
    let n = points.length;

    let minDist = Infinity;

    for (let i = 0; i < n; ++i) {
        let dist = distance(points[i], points[j]);
        if (dist < minDist) {
            minDist = dist;
        }
    }

}

// Return the smallest distance 

return minDist;


} 
let 
// driver code
const points = [[-1, -2], [0, 0] [1, 2], [2, 3]];


const res = minDistance(points);

console.log(res.toFixed(6));