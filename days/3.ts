import { start } from "repl";
import { readMap, printMap } from "../utils.ts";

const map:string[][] = readMap(3);

let numSquares = 0;
const xMax = map.length;
const yMax = map[0].length;

for (let startX = 0; startX < xMax - 1; startX++)
{
    for (let startY = 0; startY < yMax - 1; startY++)
    {
        if (map[startX][startY] === "#")
        {
            for (let endX = startX + 1; endX < xMax; endX++)
            {
                for (let endY = startY + 1; endY < yMax; endY++)
                {
                    let xWidth = endX - startX;
                    let yWidth = endY - startY;

                    if (xWidth * yMax === yWidth * xMax && map[endX][endY] === "#" && map[startX][endY] === "#" && map[endX][startY] === "#")
                    {
                        numSquares++;
                    }
                }
            }
        }
    }
}

console.log(numSquares);

numSquares = 0;

for (let startX = 0; startX < xMax - 1; startX++)
{
    for (let startY = 0; startY < yMax - 1; startY++)
    {
        if (map[startX][startY] === "#")
        {
            for (let endX = startX; endX < xMax; endX++)
            {
                for (let endY = startY + 1; endY < yMax; endY++)
                {
                    let deltaX = endX - startX;
                    let deltaY = endY - startY;

                    if (map[endX][endY] === "#")
                    {
                        //found potential top-left/top and top-right/right
                        let point3 = [ endX + deltaY, endY - deltaX ];
                        let point4 = [ point3[0] - deltaX, point3[1] - deltaY ];

                        if (
                            point3[0] >= 0
                            && point3[0] < xMax
                            && point3[1] >= 0
                            && point3[1] < yMax
                            && point4[0] >= 0
                            && point4[0] < xMax
                            && point4[1] >= 0
                            && point4[1] < yMax
                            && map[point3[0]][point3[1]] === "#" 
                            && map[point4[0]][point4[1]] === "#")
                        {
                            numSquares++;
                        }
                    }
                }
            }
        }
    }
}

console.log(numSquares);