const a = new ArrayBuffer(8);
Object.freeze(a);

const from_default_a8 = new Uint8Array(a);
const from_default_a16 = new Uint16Array(a);
const from_default_a32 = new Uint32Array(a);

console.log("---------------------------------- FROM DEFAULT [a]")
console.log(a)                 // ArrayBuffer(8) [ 0, 0, 0, 0, 0, 0, 0, 0 ]
console.log(from_default_a8);  // Uint8Array(8) [ 0, 0, 0, 0, 0, 0, 0, 0 ]
console.log(from_default_a16); // Uint16Array(4) [ 0, 0, 0, 0 ]
console.log(from_default_a32); // Uint32Array(2) [ 0, 0 ]
console.log("---------------------------------------------------\n\n")

const casting = new Uint8Array(8);

const from_casting_a16 = new Uint16Array(casting)
const from_casting_a32 = new Uint32Array(from_casting_a16);

console.log("---------------------------------- FROM DEFAULT [a::8]")
console.log(casting)           // Uint8Array(8) [ 0, 0, 0, 0, 0, 0, 0, 0 ]
console.log(from_casting_a16); // Uint16Array(8) [ 0, 0, 0, 0, 0, 0, 0, 0 ]
console.log(from_casting_a32); // int32Array(8) [ 0, 0, 0, 0, 0, 0, 0, 0 ]
console.log("---------------------------------------------------\n\n")
