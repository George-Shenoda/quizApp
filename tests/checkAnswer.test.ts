import { describe, expect, it } from "vitest";

import { checkAnswers } from "../src/utils/checkAnswer";

describe("check Answers", () => {
    it("Return 1", () => {
        let question = {
            title: "hello",
            answers: ["yes", "no"],
            right: "yes",
        };
        document.body.innerHTML = `
        <input type="radio" checked data-answer="yes" name='questions'>
        <input type="radio" data-answer="no" name='questions'>
        `
        expect(checkAnswers(question.right)).toBe(1)
    });
    it("Return 0", () => {
        let question = {
            title: "hello",
            answers: ["yes", "no"],
            right: "yes",
        };
        document.body.innerHTML = `
        <input type="radio" data-answer="yes" name='questions'>
        <input type="radio" checked data-answer="no" name='questions'>
        `
        expect(checkAnswers(question.right)).toBe(0)
    });
});
