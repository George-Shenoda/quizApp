export function showResult(length: number, right: number) {
    let final = document.querySelector(".result") as HTMLDivElement;
    final.style.display = "block";
    let total = final.querySelector(".total") as HTMLSpanElement;
    total.textContent = `${length}`;
    let rights = final.querySelector(".right") as HTMLSpanElement;
    rights.textContent = `${right}`;
    let rate = final.querySelector(".rate") as HTMLSpanElement;
    if (right < length / 3) {
        rate.classList.add("bad");
        rate.textContent = "Bad";
    } else if (right < (length * 2) / 3) {
        rate.classList.add("good");
        rate.textContent = "Good";
    } else {
        rate.classList.add("perfect");
        rate.textContent = "Perfect";
    }
}
