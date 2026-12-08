import { parseInput } from "../../utils.ts"
import path from "node:path";
  
const currentDir = import.meta.dirname;

const getInputs = async () => {
  const input = await parseInput(path.join(currentDir, 'input.txt'));
  return input;
}

const waypointOrder = 'roygbv'.split('');

const getStepValue = (currentStep : string, nextStep : string) => {
    const currentStepIndex = waypointOrder.indexOf(currentStep);
    const nextStepIndex = waypointOrder.indexOf(nextStep);
    if (currentStepIndex < nextStepIndex) {
        return nextStepIndex - currentStepIndex;
    } 
    if (currentStepIndex === nextStepIndex) {
        return waypointOrder.length;
    }
    return waypointOrder.length - currentStepIndex + nextStepIndex;
}

const calculateDistance = (input: string | string [], currentStep: string = 'r', steps : number = 0 ) => {

    const instructions = getInstructionArray(input) || [];
    if (instructions?.length === 0) {
        return steps;
    }
    // Always use first instruction, so index 0;
    const [nextStep, ...remainingInstructions] = instructions;
    
    const stepValue = getStepValue(currentStep, nextStep);

    return calculateDistance(remainingInstructions, nextStep, steps + stepValue);
}

const getInstructionArray = (instructions : string[] | string) => {
    if (typeof instructions === 'string') { 
        return instructions.split('');
    } 
    return instructions;
}

const rearrangeInputStr = (instructions: string) => {
    const initialPosition = 'r';

    const instructionsArray = instructions.split('');
    const firstInstructionIndex = waypointOrder.indexOf(initialPosition);
    const beforeInstructions = waypointOrder.slice(0, firstInstructionIndex);
    const afterInstructions = waypointOrder.slice(firstInstructionIndex + 1);
    const newOrder = ['r', ... beforeInstructions.reverse(), ... afterInstructions.reverse()];
    return instructionsArray.sort((a,b) => {
        return newOrder.indexOf(a) - newOrder.indexOf(b);
    })
}

const test = (actual : any, expected : any) => {
    const result = expected === actual;
    const msg = `Test ${result ? 'passed' : 'failed'}, expected: ${expected}, actual: ${actual}`;
    console.log(msg)
}

const main = async () => {
  const [inputStr] = await getInputs();

    // A robot with program roygbv would travel a total distance of 11.
    test(calculateDistance('roygbv'), 11);
    // A robot with program vbgyor would travel a total distance of 30.
    test(calculateDistance('vbgyor'), 30);
    // A robot with program vvvvvv would travel a total distance of 35.
    test(calculateDistance('vvvvvv'), 35);

    const part1Result = calculateDistance(inputStr);
    console.log(`Part 1 result: ${part1Result}`);


    // The program vrvbvg could be rearranged into rvvvbg, a total distance of 33.
    test(rearrangeInputStr('vrvbvg').join(''), 'rvvvbg');
    test(calculateDistance(rearrangeInputStr('vrvbvg')), 33);

    // The program groovyyoyo could be rearranged for a total distance of 55.
    test(calculateDistance(rearrangeInputStr('groovyyoyo')), 55);

    // The program roygbvroygbvroygbv could be rearranged for a total distance of 103.
    test(calculateDistance(rearrangeInputStr('roygbvroygbvroygbv')), 103);

    const part2Result = calculateDistance(rearrangeInputStr(inputStr));
    console.log(`Part 2 result: ${part2Result}`);
}

main();