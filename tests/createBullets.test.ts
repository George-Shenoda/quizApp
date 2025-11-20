import { describe, expect, it } from "vitest";
import { createBullets } from "../src/utils/createBullets";

describe("createBullets", () => {
    it("Should change the no. of questions and add bullets", () => {
        createBullets(3);
        expect(document.querySelector(".count span")?.innerHTML).toBe("3");
        expect(document.querySelector(".spans")?.children.length).toBe(3);
    });
    it("Shouldn't add bullets", () => {
        createBullets(0);
        expect(document.querySelector(".count span")?.innerHTML).toBe("0");
        expect(document.querySelector(".spans")?.children.length).toBe(0);
    });
    it("Shouldn't add bullets", () => {
        createBullets(-1);
        expect(document.querySelector(".count span")?.innerHTML).toBe("0");
        expect(document.querySelector(".spans")?.children.length).toBe(0);
    });
});
