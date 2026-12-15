const assert = require("assert");
const { describe, it } = require("node:test");
const { parseInstruction, compile } = require("./part_1");

describe("parse instruction", () => {
  it("should return a valid instruction", () => {
    assert.deepStrictEqual(parseInstruction(1102), [2, 1, 1, 0]);
  });
  it("should return a valid instruction", () => {
    assert.deepStrictEqual(parseInstruction(10002), [2, 0, 0, 1]);
  });
  it("should return a valid instruction", () => {
    assert.deepStrictEqual(parseInstruction(2), [2, 0, 0, 0]);
  });
  it("should return a valid instruction", () => {
    assert.deepStrictEqual(parseInstruction(1), [1, 0, 0, 0]);
  });
});

describe("compile", () => {
  it("should Return the compiled value", () => {
    assert.deepStrictEqual(compile([1002, 4, 3, 4, 33]), [1002, 4, 3, 4, 99]);
  });
});
