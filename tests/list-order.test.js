import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { orderByKeys } from "../src/util/list-order";

/**
 * Return list items for keys, shaped like the widget's list items
 *
 * @param  {String[]} keys Item keys.
 * @return {Object[]} Items
 */
const items = keys => keys.map((key, index) => ({ id: `${key}-${index}`, data: { key } }));

/**
 * Return the keys of list items, in their order
 *
 * @param  {Object[]} list Items.
 * @return {String[]} Keys
 */
const keysOf = list => list.map(item => item.data.key);

describe("orderByKeys", () => {
    it("restores the stored order", () => {
        assert.deepEqual(keysOf(orderByKeys(items(["A", "B", "C"]), ["C", "A", "B"])), ["C", "A", "B"]);
    });

    it("skips stored keys that are no longer in the list", () => {
        assert.deepEqual(keysOf(orderByKeys(items(["A", "B", "C"]), ["X", "C", "A"])), ["C", "A", "B"]);
        assert.deepEqual(keysOf(orderByKeys(items(["A", "B", "C"]), ["C", "X", "Y", "B", "A"])), ["C", "B", "A"]);
    });

    it("puts items that are not stored after the stored items, in their original order", () => {
        assert.deepEqual(keysOf(orderByKeys(items(["D", "A", "E", "B"]), ["B", "A"])), ["B", "A", "D", "E"]);
    });

    it("keeps the original order when nothing is stored", () => {
        assert.deepEqual(keysOf(orderByKeys(items(["B", "A", "C"]), [])), ["B", "A", "C"]);
    });

    it("ignores empty keys from empty segments of the stored value", () => {
        assert.deepEqual(keysOf(orderByKeys(items(["A", "B"]), "/B/".split("/"))), ["B", "A"]);
    });

    it("restores items with an empty key at the position of an empty segment", () => {
        assert.deepEqual(keysOf(orderByKeys(items(["", "A", "B"]), "B//A".split("/"))), ["B", "", "A"]);
    });

    it("matches keys exactly", () => {
        assert.deepEqual(keysOf(orderByKeys(items(["a", "A", "A "]), ["A ", "A", "a"])), ["A ", "A", "a"]);
    });

    it("uses each item once when stored keys repeat", () => {
        assert.deepEqual(keysOf(orderByKeys(items(["A", "B"]), ["B", "B", "A"])), ["B", "A"]);
    });

    it("gives items that share a key the stored positions of that key in turn", () => {
        const list = items(["A", "A", "B"]);
        const result = orderByKeys(list, ["A", "B", "A"]);

        assert.deepEqual(keysOf(result), ["A", "B", "A"]);
        // The first stored A takes the first item with key A
        assert.deepEqual(
            result.map(item => item.id),
            ["A-0", "B-2", "A-1"]
        );
    });

    it("returns the same item objects without changing the original list", () => {
        const list = items(["A", "B"]);
        const result = orderByKeys(list, ["B", "A"]);

        assert.deepEqual(keysOf(list), ["A", "B"]);
        assert.notEqual(result, list);
        assert.equal(result[0], list[1]);
        assert.equal(result[1], list[0]);
    });

    it("returns an empty list for an empty list", () => {
        assert.deepEqual(orderByKeys([], ["A"]), []);
    });
});
