// 01-types/exercise.mjs
import assert from "node:assert/strict";

// Write isEmpty(value). It returns true for null, undefined, a string that's empty
// after trimming, an empty array and an object with no own keys. It returns false
// for everything else, including 0 and false.
export function isEmpty(value) {
  if (
    value === null ||
    value === undefined ||
    (typeof value === "string" && value.trim() === "")
  )
    return true;
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === "object") return Object.keys(value).length === 0;

  return false;
}

assert.equal(isEmpty(null), true);
assert.equal(isEmpty(undefined), true);
assert.equal(isEmpty("   "), true);
assert.equal(isEmpty([]), true);
assert.equal(isEmpty({}), true);
assert.equal(isEmpty(0), false);
assert.equal(isEmpty(false), false);
assert.equal(isEmpty("hi"), false);
assert.equal(isEmpty([0]), false);
assert.equal(isEmpty({ a: 1 }), false);
console.log("✅ all checks passed");
