import { readChars } from "../utils.ts";

const pattern:string = "roygbv";
const program:string[] = readChars(2);

//const program:string[] = [..."vvvvvv"];

let pos:number = 0;
let distance:number = 0;

function moveToWaypoint(waypoint:string) {
    let newPos = pattern.indexOf(waypoint, pos + 1);

    if (newPos >= 0) {
        distance += newPos - pos;
        pos = newPos;
    }
    else {
        distance += pattern.length - pos;
        newPos = pattern.indexOf(waypoint, 0);
        distance += newPos;
        pos = newPos;
    }
};

program.forEach(moveToWaypoint);

console.log(distance);

pos = 0;
distance = 0;

const map = new Map(
  [...pattern].map(char => [char, program.filter(wp => wp === char).length])
);

let left = [...map.entries()].map(c => c[1]).reduce((a, b) => a + b);

//console.log(left);

let current = pattern[pos];

while (left > 0)
{
    let numOfCurrent = map.get(current)!;

    if (numOfCurrent > 0)
    {
        distance += numOfCurrent * 6;
        left -= numOfCurrent;
        map.set(current, 0);
    }
    else {
        let bestWp:string|null = null;
        let longestTravel:number = 0;

        [...map.entries()].filter(wp => wp[0] !== current && map.get(wp[0])! > 0).forEach(wp => {

            let nextPos = pattern.indexOf(wp[0]);
            let travel = nextPos;

            if (nextPos > pos) {
                travel -= pos;
            } else {
                travel += 6 - pos;
            }

            if (travel > longestTravel)
            {
                longestTravel = travel;
                bestWp = wp[0];
            }
        });

        if (bestWp && longestTravel > 0)
        {
            distance += longestTravel;
            current = bestWp[0];
            pos = pattern.indexOf(current)
            left -= 1;
            map.set(current, map.get(current)! - 1); 
        }
    }
}

console.log(distance);






