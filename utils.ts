// Hjälpfunktioner för att läsa Advent of Code-indata.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const INPUTS_DIR = join(dirname(fileURLToPath(import.meta.url)), "inputs");


export function inputPath(day: number): string {
  return join(INPUTS_DIR, `day${day}.txt`);
}

export function readInts(day: number): number[] {
  return readString(day)
    .split(/\r?\n/)
    .filter((line) => line.trim() !== "")
    .map((line) => {
      const n = Number.parseInt(line, 10);
      if (Number.isNaN(n)) throw new Error(`Ogiltig rad i day${day}.txt: "${line}"`);
      return n;
    });
}

export function readString(day: number): string {
  return readFileSync(inputPath(day), "utf8");
}

export function readChars(day: number): string[] {
  return [...readString(day).trimEnd()];
}

export function readMap(day: number): string[][] {
  return readString(day)
    .split(/\r?\n/)
    .filter((line) => line !== "")
    .map((line) => [...line]);
}

export function readSplit(day: number, splitString:string = " "): string[] {
  return readString(day).trimEnd().split(splitString);
}

export function printMap(map: string[][]): void {
  console.log(map.map((row) => row.join("")).join("\n"));
}
