import { parseInput } from "../../utils.ts"
import path from "node:path";
  
const currentDir = import.meta.dirname;

const getObjectIdsSortedByCountDesc = async () => {
  const stringToInt = (line : string) => parseInt(line, 10);
  const input = await parseInput(path.join(currentDir, 'input.txt'), {transformFn: stringToInt});

  const idCounts = getObjectCounts(input);

  const sorted = Object.keys(idCounts).map((i) => parseInt(i, 10)).sort((a, b) => { 
    if (idCounts[a] > idCounts[b]) {
      return -1
    }
    if (idCounts[a] === idCounts[b]) {
    return 0;
    }
    return 1;
  })

  return sorted;
}

const getObjectCounts = (input : Array<any>) => {
    const idCounts = input.reduce((acc, curr) => {
    return {
      ... acc, 
      [curr] : (acc[curr] ?? 0) + 1
    }
  }, {})

  return idCounts;
}

const getMultiplicationResult = (arr: Array<number>) => {
  return arr.reduce((acc, curr) => {
    return acc * curr
  }, 1)
}

const getSolutions = async () => {
  const counts = await getObjectIdsSortedByCountDesc();
  const highest = counts.slice(0,3);
  const lowest = counts.slice(-3);
  console.log('Part 1', getMultiplicationResult(highest));
   console.log('Part 2', getMultiplicationResult(lowest));
}

await getSolutions();