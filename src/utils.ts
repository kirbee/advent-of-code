import fs, { createReadStream } from 'node:fs';
import readline from 'node:readline';

export type TransformFileStreamLineFn = (line: string) => any;

export type ParseInputOptions = {
  transformFn?: TransformFileStreamLineFn
}

export async function parseInput(inputFile : Parameters<typeof createReadStream>[0], {transformFn} : ParseInputOptions = {}) {
  const result = [];  

  const fileStream = createReadStream(inputFile);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity,
  });

  for await (const line of rl) {
    const lineTransformed = transformFn ? transformFn(line) : line;
    result.push(lineTransformed);
  }

  return result;
}