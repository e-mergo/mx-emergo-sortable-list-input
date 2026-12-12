import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getItemKey } from "../src/util/item-key";

/**
 * Return a stand-in for a Big value, which numeric attributes arrive as
 *
 * Like Big, `toFixed()` without decimal places writes the number in plain notation.
 *
 * @param  {String} plain Number in plain notation.
 * @return {Object} Big-like value
 */
const big = plain => ({ toFixed: () => plain, toString: () => "1e+21" });

describe("getItemKey", () => {
    it("returns an empty string for a missing value", () => {
        assert.equal(getItemKey(undefined), "");
        assert.equal(getItemKey(null), "");
    });

    it("returns strings and enumeration keys as they are", () => {
        assert.equal(getItemKey("Apple"), "Apple");
        assert.equal(getItemKey("Status_Open"), "Status_Open");
        assert.equal(getItemKey(""), "");
    });

    it("writes numbers in plain notation", () => {
        assert.equal(getItemKey(big("1000000000000000000000")), "1000000000000000000000");
        assert.equal(getItemKey(big("1234.5")), "1234.5");
    });
});
