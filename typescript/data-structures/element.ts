function getLargestElement(input: number[]): number {
  let largest: number = 0;
  for (let i = 0; i < input.length; i++) {
    if (largest < input[i] || i == 0) {
      largest = i;
    }
  }
  return input[largest];
}

function getSmallestElement(input: number[]): number {
  let smallest: number = 0;
  for (let i = 0; i < input.length; i++) {
    if (smallest > input[i] || i == 0) {
      smallest = i;
    }
  }
  return input[smallest];
}

const input = [1, 7, 5, 4, 6, 2, 8, 3];

const smallest = getSmallestElement(input);
const largest = getLargestElement(input);

console.log("Result", { smallest, largest })