import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { addQuestionData } from "../src/utils/addQuestionData";

describe("Add Questions Data", () => {
    beforeEach(() => {
        // Minimal DOM required by addQuestionData
        document.body.innerHTML = `
        <div class="quiz-area">
            <h2></h2>
        </div>
        <div class="answers-area"></div>`;
    });

    afterEach(() => {
        // clean up
        document.body.innerHTML = "";
    });
    it("should add the questions and answers", () => {
        let question = {
            title: "hello",
            answers: ["yes", "no"],
            right: "yes",
        };
        addQuestionData(question);
        expect(document.querySelector(".quiz-area h2")?.innerHTML).toBe(
            question.title
        );
        expect(document.querySelector(".answers-area")?.children.length).toBe(
            2
        );
        for (var i = 0; i < question.answers.length; i++) {
            expect(
                document.querySelector(".answers-area")?.children[i].children[1]
                    .textContent
            ).toBeOneOf(question.answers);
        }
    });
});
