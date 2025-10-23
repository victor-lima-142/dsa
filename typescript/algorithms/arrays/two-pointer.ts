const input = "rac tra";

function findSpace(input: string[]) {
    for (let i = 0; i < input.length; i++) {
        if (input[i] == " ") return i;
    }
    return 0;
}
function twoPointerSolution(input: string) {
    if (!input.trim()) return input; 

    let output: string = '';
    const words = input.split(" ");

    for (let i = 0; i < words.length; i++) {
        const wordArr = Array.from(words[i]);
        let left: number = 0;
        let right: number = wordArr.length - 1;
        while (left < right) {
            const leftLetter = wordArr[left];
            const rightLetter = wordArr[right]
            wordArr[left] = rightLetter;
            wordArr[right] = leftLetter;
            left++;
            right--;
        }
        const word: string = wordArr.join("");
        output += (i == 0) ? word : ` ${word}`;
    }
    console.log("[input]", input)
    console.log("[output]", output)
}

twoPointerSolution(input);