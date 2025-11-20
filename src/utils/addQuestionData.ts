type Questions = {
    title: string;
    answers: string[];
    right: string;
};

export function addQuestionData(questions: Questions) {
    let question = document.querySelector(
        ".quiz-area h2"
    ) as HTMLHeadingElement | null;
    if (!question) {
        return;
    }
    question.textContent = questions.title;
    let answersDiv = document.querySelector(
        ".answers-area"
    ) as HTMLDivElement | null;
    if (!answersDiv) {
        return;
    }
    answersDiv.innerHTML = "";
    const length = questions.answers.length
    for (var i = 0; i < length; i++) {
        let randomIndex = Math.floor(Math.random() * questions.answers.length);
        let randomQuestion = questions.answers[randomIndex]
        questions.answers.splice(randomIndex, 1);
        let div = document.createElement("div");
        div.classList.add(
            "answer",
            "bg-[#f8f8f8]",
            "dark:bg-dark",
            "p-4",
            "not-last:border-b",
            "not-last:border-solid",
            "not-last:border-b-[#dfdfdf]"
        );
        let radio = document.createElement("input");
        radio.type = "radio";
        radio.id = `answer_${i + 1}`;
        radio.name = `questions`;
        radio.classList.add("peer");
        if (i === 0) radio.checked = true;
        radio.dataset.answer = randomQuestion;
        let label = document.createElement("label")
        label.htmlFor = `answer_${i+1}`
        label.className = "peer-checked:text-[#0075ff] cursor-pointer font-bold text-[#777] text-[17px] ms-1.5 relative -top-px"
        label.textContent = randomQuestion
        div.appendChild(radio);
        div.appendChild(label);
        answersDiv.appendChild(div);
    }
}
