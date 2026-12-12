import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getRandomizeObjects } from "../src/util/randomize-objects";

/**
 * Return a stand-in for a Mendix attribute or expression value
 *
 * @param  {String}  status Value status: "available", "loading" or "unavailable".
 * @param  {Boolean} value  Value, when available.
 * @return {Object} Value
 */
const mxValue = (status, value) => ({ status, value: "available" === status ? value : undefined });

describe("getRandomizeObjects", () => {
    it("follows the static setting", () => {
        assert.equal(getRandomizeObjects("static", { isStatic: true }), true);
        assert.equal(getRandomizeObjects("static", { isStatic: false }), false);
        assert.equal(getRandomizeObjects("static", {}), false);
    });

    it("ignores the attribute and expression for the static setting", () => {
        const values = { isStatic: false, attribute: mxValue("loading"), expression: mxValue("available", true) };

        assert.equal(getRandomizeObjects("static", values), false);
    });

    for (const type of ["attribute", "expression"]) {
        it(`follows an available ${type}`, () => {
            assert.equal(getRandomizeObjects(type, { [type]: mxValue("available", true) }), true);
            assert.equal(getRandomizeObjects(type, { [type]: mxValue("available", false) }), false);
        });

        it(`waits while the ${type} is loading`, () => {
            assert.equal(getRandomizeObjects(type, { [type]: mxValue("loading") }), null);
        });

        it(`does not randomize when the ${type} is unavailable`, () => {
            assert.equal(getRandomizeObjects(type, { [type]: mxValue("unavailable") }), false);
        });

        it(`does not randomize when the ${type} is not set`, () => {
            assert.equal(getRandomizeObjects(type, {}), false);
            assert.equal(getRandomizeObjects(type, { [type]: null }), false);
        });
    }

    it("only uses the value of the selected type", () => {
        assert.equal(getRandomizeObjects("attribute", { expression: mxValue("available", true) }), false);
        assert.equal(getRandomizeObjects("expression", { attribute: mxValue("available", true) }), false);
    });

    it("does not randomize for an unknown type", () => {
        assert.equal(getRandomizeObjects(undefined, { isStatic: true }), false);
        assert.equal(getRandomizeObjects("other", { attribute: mxValue("available", true) }), false);
    });
});
