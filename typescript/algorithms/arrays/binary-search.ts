function binarySearch(nums: number[], n: number): number {
    let low = 0;
    let high = nums.length - 1;
    let steps = 0;
    while (low <= high) {
        steps++;
        const middle = Math.floor((low + high) / 2);

        if (nums[middle] === n) {
            console.log(`Steps ${steps}`)
            return middle;
        } else if (nums[middle] < n) {
            low = middle + 1;
        } else {
            high = middle - 1;
        }
    }

    return -1;
}

const inputArr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24];
console.log(binarySearch(inputArr, 11)); // 8
