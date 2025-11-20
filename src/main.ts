import "./style.css";
import { addQuestionData } from "./utils/addQuestionData";
import { checkAnswers } from "./utils/checkAnswer";
import { createBullets } from "./utils/createBullets";
import { showResult } from "./utils/showResult";

let darkBtn = document.querySelector(".darkBtn");
let current = 0;
let submit = document.querySelector(".submit-button") as HTMLButtonElement;
let right = 0;
let bullets = document.querySelector(".spans") as HTMLDivElement;
let bulletArray = bullets.children;
let duration = 120;
let counter: number;
let minutesSpan = document.querySelector(
    ".countdown .minutes"
) as HTMLSpanElement;
let secondsSpan = document.querySelector(
    ".countdown .seconds"
) as HTMLSpanElement;
minutesSpan.textContent = String(Math.floor(duration / 60)).padStart(2, "0");
secondsSpan.textContent = String(duration % 60).padStart(2, "0");

function getQuestions() {
    let myRequest = new XMLHttpRequest();
    myRequest.onreadystatechange = function () {
        if (myRequest.status === 200 && myRequest.readyState === 4) {
            let questionObject = JSON.parse(myRequest.responseText);
            createBullets(questionObject.length);
            addQuestionData(questionObject[current]);
            countdown(duration, questionObject);
            submit.addEventListener("click", () => {
                minutesSpan.textContent = String(Math.floor(duration / 60)).padStart(2, "0");
                secondsSpan.textContent = String(duration % 60).padStart(2, "0");
                clearInterval(counter);
                countdown(duration, questionObject);
                submitted(questionObject);
            });
        }
    };

    myRequest.open("GET", "json/questions.json", true);
    myRequest.send();
}

darkBtn?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});

getQuestions();

function countdown(time: number, questionObject: any) {
    if (current < questionObject.length) {
        let minutes, seconds;
        time--;
        counter = setInterval(() => {
            minutes = Math.floor(time / 60);
            seconds = time % 60;
            minutesSpan.textContent = String(minutes).padStart(2, "0");
            secondsSpan.textContent = String(seconds).padStart(2, "0");
            if (--time === 0) {
                time = duration;
                console.log(current);
                submitted(questionObject);
            }
        }, 1000);
    }
}

function submitted(questionObject: any) {
    right += checkAnswers(questionObject[current].right_answer);
    current++;
    if (current < questionObject.length) {
        bulletArray[current].classList.add("on");
        addQuestionData(questionObject[current]);
    } else {
        submit.style.pointerEvents = "none";
        showResult(questionObject.length, right);
        clearInterval(counter);
    }
}
