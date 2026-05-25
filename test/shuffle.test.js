import { assert } from "chai";
import { shuffleArray } from "../js/shuffle.js";

describe("Utility: shuffleArray", () => {
  it("should return an array of identical length", () => {
    const input = [1, 2, 3, 4, 5];
    const result = shuffleArray(input);
    assert.strictEqual(result.length, input.length);
  });

  it("should contain all original elements after shuffling", () => {
    const input = ["a", "b", "c", "d"];
    const result = shuffleArray(input);
    
    input.forEach((item) => {
      assert.isTrue(result.includes(item), `Element ${item} is missing`);
    });
  });

  it("should produce a different ordering at least sometimes", () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let isDifferent = false;
    
    // Try up to 5 times to get a different order (highly likely on first try)
    for (let i = 0; i < 5; i++) {
      const result = shuffleArray(input);
      if (result.join(",") !== input.join(",")) {
        isDifferent = true;
        break;
      }
    }
    
    assert.isTrue(isDifferent, "The shuffled array should have a different order");
  });
  
  it("should not modify the original array", () => {
    const input = [10, 20, 30];
    const inputCopy = [...input];
    shuffleArray(input);
    assert.deepEqual(input, inputCopy);
  });
});
