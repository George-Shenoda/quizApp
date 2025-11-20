export function createBullets(num: number) {
    // normalize input
    if (!Number.isFinite(num) || num < 0) num = 0;
    num = Math.floor(num);

    // ensure .count > span exists
    let countEl = document.querySelector(".count") as HTMLDivElement | null;
    if (!countEl) {
        countEl = document.createElement("div");
        countEl.className = "count";
        document.body.prepend(countEl);
    }

    let countSpan = countEl.querySelector("span") as HTMLSpanElement | null;
    if (!countSpan) {
        countSpan = document.createElement("span");
        countEl.appendChild(countSpan);
    }

    // ensure .spans container exists
    let spans = document.querySelector(".spans") as HTMLDivElement | null;
    if (!spans) {
        spans = document.createElement("div");
        spans.className = "spans";
        // append after countEl (if exists)
        if (countEl.nextSibling)
            countEl.parentNode?.insertBefore(spans, countEl.nextSibling);
        else document.body.appendChild(spans);
    }

    // set count
    countSpan.innerHTML = `${num}`;

    // clear previous bullets
    spans.innerHTML = "";

    // create bullets
    for (let i = 0; i < num; i++) {
        const span = document.createElement("span");
        if (i === 0) span.classList.add("on");
        spans.appendChild(span);
    }
}
