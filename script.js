const targets = document.querySelectorAll(".targets a");
const ball = document.querySelector(".ball");
const net = document.querySelector(".net");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let shotInProgress = false;

async function shootAtTarget(event) {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
        event.metaKey || event.shiftKey || event.altKey || reducedMotion.matches ||
        typeof ball.animate !== "function") {
        return;
    }

    event.preventDefault();
    if (shotInProgress) {
        return;
    }

    const link = event.currentTarget;
    const start = ball.getBoundingClientRect();
    const target = link.getBoundingClientRect();
    const x = target.left + target.width / 2 - (start.left + start.width / 2);
    const y = target.top + target.height / 2 - (start.top + start.height / 2);

    shotInProgress = true;
    let shot;
    try {
        shot = ball.animate(
            [
                { transform: "translate(0, 0) scale(1)" },
                { transform: `translate(${x}px, ${y}px) scale(0.55)` },
            ],
            { duration: 420, easing: "ease-out", fill: "forwards" },
        );
        await shot.finished;
        await net.animate(
            [
                { transform: "scale(1)" },
                { transform: "scale(0.985, 0.96)" },
                { transform: "scale(1)" },
            ],
            { duration: 120, easing: "ease-out" },
        ).finished;
    } catch {
        // Keep the link usable if the animation is interrupted.
    }
    shot?.cancel();
    shotInProgress = false;
    window.location.assign(link.href);
}

for (const target of targets) {
    target.addEventListener("click", shootAtTarget);
}
