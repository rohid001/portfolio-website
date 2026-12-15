// Unit test untuk pembaca JSON dari dashboard Keystatic (Fase 9).
import { describe, expect, it } from "vitest";
import { text, textList } from "@/lib/content-json";
import { withImageSize } from "@/lib/image-size";

describe("text", () => {
    it("turns a missing or null field into an empty string", () => {
        expect(text(undefined)).toBe("");
        expect(text(null)).toBe("");
    });

    it("trims spaces around the next", () => {
        expect(text(" Data Analyst ")).toBe("Data Analyst");
    });
});

describe("textList", () => {
    it("drops empty items left in a list", () => {
        expect(textList(["SQL", null, " ", "dbt"])).toEqual(["SQL", "dbt"]);
    });

    it("returns an empty list when the field is missing", () => {
        expect(textList(undefined)).toEqual([]);
    });
});

describe("withImageSize", () => {
    it("reads the real width and height of an image in public/", () => {
        // Foto profil dari Fase 7b: 1234 x 1645 piksel
        expect(withImageSize("/images/profile/photo.jpg", "Portrait")).toEqual({
            src: "/images/profile/photo.jpg",
            alt: "Portrait",
            width: 1234,
            height: 1645,
        });
    });

    it("returns size 0 for a missing file instead of crashing", () => {
        expect(withImageSize("/images/missing.png", "Missing")).toMatchObject({ width: 0, height: 0 });
    });
});