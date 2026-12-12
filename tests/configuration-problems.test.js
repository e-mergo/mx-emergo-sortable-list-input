import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getConfigurationProblems } from "../src/util/configuration-problems";

// Property values of a valid configuration, as Studio Pro passes them to the editor config
const values = {
    displayType: "displayValue",
    displayValue: "Name",
    displayExpression: "",
    displayContent: null,
    sortType: "sortValue",
    sortValue: "",
    sortExpression: "",
    randomizeObjectsType: "static",
    randomizeObjectsStatic: false,
    randomizeObjectsAttribute: "",
    randomizeObjectsExpression: ""
};

/**
 * Return the property and severity of each problem
 *
 * @param  {Object} values Widget property values.
 * @return {String[]} Problems, like "sortValue error"
 */
const problems = values => getConfigurationProblems(values).map(({ property, severity }) => `${property} ${severity}`);

describe("getConfigurationProblems", () => {
    it("reports nothing for a valid configuration", () => {
        assert.deepEqual(problems(values), []);
    });

    it("gives every problem a message", () => {
        const all = getConfigurationProblems({
            ...values,
            displayType: "displayContent",
            randomizeObjectsType: "attribute"
        });

        assert.equal(all.length, 2);
        for (const problem of all) {
            assert.ok(problem.message);
        }
    });

    describe("key", () => {
        it("requires a key attribute for content labels", () => {
            assert.deepEqual(problems({ ...values, displayType: "displayContent" }), ["sortValue error"]);
        });

        it("accepts content labels with a key attribute", () => {
            assert.deepEqual(problems({ ...values, displayType: "displayContent", sortValue: "Code" }), []);
        });

        it("leaves a key expression to Studio Pro, which requires it", () => {
            assert.deepEqual(problems({ ...values, displayType: "displayContent", sortType: "sortExpression" }), []);
        });

        it("does not require a key for attribute and expression labels, which are used as the key", () => {
            assert.deepEqual(problems({ ...values, displayType: "displayValue" }), []);
            assert.deepEqual(problems({ ...values, displayType: "displayExpression", displayExpression: "'A'" }), []);
        });
    });

    describe("randomization", () => {
        it("reports a missing attribute", () => {
            assert.deepEqual(problems({ ...values, randomizeObjectsType: "attribute" }), [
                "randomizeObjectsAttribute warning"
            ]);
        });

        it("accepts a selected attribute", () => {
            assert.deepEqual(
                problems({ ...values, randomizeObjectsType: "attribute", randomizeObjectsAttribute: "Shuffle" }),
                []
            );
        });

        it("reports a missing or blank expression", () => {
            for (const expression of ["", "  ", undefined]) {
                assert.deepEqual(
                    problems({ ...values, randomizeObjectsType: "expression", randomizeObjectsExpression: expression }),
                    ["randomizeObjectsExpression warning"],
                    JSON.stringify(expression)
                );
            }
        });

        it("accepts an expression", () => {
            assert.deepEqual(
                problems({ ...values, randomizeObjectsType: "expression", randomizeObjectsExpression: "true" }),
                []
            );
        });

        it("ignores the attribute and expression for static randomization", () => {
            assert.deepEqual(problems({ ...values, randomizeObjectsType: "static", randomizeObjectsStatic: true }), []);
        });
    });
});
