const {
  capitalize,
  reverseString,
  calcAdd,
  calcSub,
  calcDiv,
  calcMult,
  caesarCipher,
  analyzeArray
} = require("./index.js");

test("Captilizes the word 'words'", () => {
    expect(capitalize("words")).toBe("Words");
});

test("Reverses the word Target", () => {
    expect(reverseString('Target')).toBe('tegraT');
});

test("Add 2 and 3", () => {
    expect(calcAdd(2,3)).toBe(5);
});

test("Sub 2 and 3", () => {
    expect(calcSub(2,3)).toBe(-1);
});

test("Divide 6 by 2", () => {
    expect(calcDiv(6,2)).toBe(3);
});

test("Multiply 2 and 3", () => {
    expect(calcMult(2,3)).toBe(6);
});

test("CaesarCipher shift xyz by 3", () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
});

test("CaesarCipher shift 'HeLLo' by 3", () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
});

test("CaesarCipher shift 'Hello, World!' by 3", () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test("Analyze Arrya and test object", () => {
    expect(analyzeArray([1,8,3,4,2,6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});

