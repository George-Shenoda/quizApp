export function checkAnswers(right: string) {
    let answers = document.getElementsByName(
        "questions"
    ) as NodeListOf<HTMLInputElement>;
    let chosen;
    answers.forEach((answer) => {
        if (answer.checked) {
            chosen = answer.dataset.answer;
        }
    });
    if (right === chosen) {
        return 1;
    }
    return 0;
}
