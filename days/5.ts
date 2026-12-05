import { readSplit } from "../utils.ts";

let options = readSplit(5).map(ins => ins.substring(1, ins.length - 1));

const push = (ins:string, val:number):number => {

    if (ins.startsWith("*")) {
        return val * parseInt(ins.substring(1));
    }
    else if (ins.startsWith("/")) {
        return Math.floor(val / parseInt(ins.substring(1)));
    }
    else if (ins.indexOf("->") > 0) {
        let replaceValues = ins.split("->");
        return parseInt(val.toString().replaceAll(replaceValues[0], replaceValues[1]));
    }
    else if (ins === "oct") {
        return parseInt(val.toString(8), 10);
    }
    else if (ins === "bksp") {
        if (val < 10) {
            return 0;
        }

        return Math.floor(val / 10);
    }
    else if (!isNaN(parseInt(ins))) {
        if (val == 0) {
            return parseInt(ins);
        }

        return 10 * val  + parseInt(ins);
    }

    throw "Invalid instruction: " + ins;
}

let outcomes = new Set<number>();

const pushRecursive = (pushesLeft:number = 3, val:number = 0) => {

    outcomes.add(val);

    if (pushesLeft === 0) {
        return;
    }

    options.forEach(ins => {
        pushRecursive(pushesLeft - 1, push(ins, val));
    });
};

pushRecursive();
let sum = [...outcomes].reduce((acc, v) => acc + v, 0);
console.log(sum);


outcomes = new Set<number>();

const stack = [0];

//recursion hit a stack overflow
while (stack.length > 0) {
    const val = stack.pop()!;
    if (outcomes.has(val) || val > 9999) continue;

    outcomes.add(val);
    for (const ins of options) stack.push(push(ins, val));
}

sum = [...outcomes].reduce((acc, v) => acc + v, 0);
console.log(sum);