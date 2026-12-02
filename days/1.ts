import { readInts } from "../utils.ts";

const map = new Map<number, number>();

readInts(1).forEach(element => {
    map.set(element, (map.get(element) ?? 0) + 1);
});


let sorted = [...map.entries()].sort((a, b) => b[1] - a[1]);

const firstThree = () => sorted[0][0] * sorted[1][0] * sorted[2][0];

console.log(firstThree());

sorted = [...map.entries()].sort((a, b) => a[1] - b[1]);

console.log(firstThree());