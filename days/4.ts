import { readMap } from "../utils.ts";

const instructions = readMap(4);

//instructions.splice(5);

//const instructions = [[..."???"]];

//console.log(instructions.length);

let numInstructions = 0;

instructions.forEach(addInstructions);

console.log(numInstructions);

numInstructions = 0;

let longInstruction = instructions.flat();

addInstructions(longInstruction);

console.log(numInstructions);

function addInstructions(ins: string[]) {
    for (let insLen = 1; insLen <= ins.length; insLen++) {
        let used: string[] = Array(insLen).fill("?");
        let isValid = true;

        for (let i = 0; i < ins.length; i++) {
            let char = ins[i];

            if (char === "?") {
                continue;
            }

            if (used[i % insLen] !== "?") {
                if (used[i % insLen] !== char) {
                    isValid = false;
                    break;
                }
            }
            else {
                used[i % insLen] = char;
            }
        }

        if (isValid) {
            //console.log(ins, used, insLen);
            numInstructions += insLen;
            break;
        }
        else {
            //console.log(ins, used, "NOT VALID");
        }
    }
}

