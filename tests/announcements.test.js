import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { formatAnnouncement } from "../src/util/announcements";

const values = { label: "Apple", position: 2, total: 5 };

describe("formatAnnouncement", () => {
    it("fills in the label, position and total", () => {
        assert.equal(
            formatAnnouncement("%label% was moved to position %position% of %total%.", values),
            "Apple was moved to position 2 of 5."
        );
    });

    it("fills in every occurrence of a placeholder", () => {
        assert.equal(formatAnnouncement("%label%, %label%", values), "Apple, Apple");
    });

    it("keeps a text without placeholders", () => {
        assert.equal(formatAnnouncement("Moved.", values), "Moved.");
    });

    it("inserts values literally, keeping placeholders in them", () => {
        assert.equal(
            formatAnnouncement("Moved %label%.", { ...values, label: "$& and %position%" }),
            "Moved $& and %position%."
        );
    });

    it("fills in an empty text for a missing value", () => {
        assert.equal(formatAnnouncement("[%label%]", { position: 1, total: 1 }), "[]");
    });

    it("returns undefined for an empty text, so nothing is announced", () => {
        assert.equal(formatAnnouncement("", values), undefined);
        assert.equal(formatAnnouncement(undefined, values), undefined);
    });
});
