import { beforeEach, describe, expect, it } from "vitest";
import {showResult} from '../src/utils/showResult'

describe("Show Result", () => {
    beforeEach(() => {
        document.body.innerHTML =  `
            <div class="result">
                <span class="rate"></span>
                <span class="right"></span>
                <span class="total"></span>
            </div>
        `
    });
    it("Should Show Bad", () => {
        showResult(9, 2)
        expect(document.querySelector(".total")?.textContent).toBe("9")
        expect(document.querySelector(".right")?.textContent).toBe("2")
        expect(document.querySelector(".rate")?.textContent).toBe("Bad")
        expect(document.querySelector(".rate")?.classList).toContain("bad")
    });
    it("Should Show Good", () => {
        showResult(9, 4)
        expect(document.querySelector(".total")?.textContent).toBe("9")
        expect(document.querySelector(".right")?.textContent).toBe("4")
        expect(document.querySelector(".rate")?.textContent).toBe("Good")
        expect(document.querySelector(".rate")?.classList).toContain("good")
    });
    it("Should Show perfect", () => {
        showResult(9, 8)
        expect(document.querySelector(".total")?.textContent).toBe("9")
        expect(document.querySelector(".right")?.textContent).toBe("8")
        expect(document.querySelector(".rate")?.textContent).toBe("Perfect")
        expect(document.querySelector(".rate")?.classList).toContain("perfect")
    });
});
