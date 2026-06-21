const cake = document.getElementById("cake");
const instructionText = document.getElementById("instructionText");

const piano = document.getElementById("pianoMusic");
const chime = document.getElementById("chimeSound");
const blow = document.getElementById("blowSound");
const magic = document.getElementById("magicSound");

let started = false;

/* =========================
   CAKE CLICK
========================= */

if (cake && instructionText) {
    cake.addEventListener("click", async () => {

        if (started) return;
        started = true;

        piano?.play();
        chime?.play();

        instructionText.innerText =
            "Make a wish and blow the candles...";

        createLanterns(12);

        startMicDetection();
    });
}

/* =========================
   LANTERNS
========================= */

function createLanterns(count) {

    const container =
        document.getElementById("lanternContainer");

    for (let i = 0; i < count; i++) {

        const lantern =
            document.createElement("div");

        lantern.className = "lantern";

        lantern.style.left =
            Math.random() * 100 + "%";

        lantern.style.bottom =
            "-100px";

        lantern.style.animationDuration =
            (10 + Math.random() * 10) + "s";

        container.appendChild(lantern);

        setTimeout(() => {
            lantern.remove();
        }, 15000);
    }
}

/* =========================
   MIC DETECTION
========================= */

async function startMicDetection() {

    try {

        const stream =
            await navigator.mediaDevices
                .getUserMedia({ audio: true });

        const audioCtx =
            new AudioContext();

        const source =
            audioCtx.createMediaStreamSource(stream);

        const analyser =
            audioCtx.createAnalyser();

        source.connect(analyser);

        const data =
            new Uint8Array(
                analyser.frequencyBinCount
            );

        function detect() {

            analyser.getByteFrequencyData(data);

            let volume =
                data.reduce((a, b) => a + b) /
                data.length;

            if (volume > 55) {
                blowCandles();
            }

            requestAnimationFrame(detect);
        }

        detect();

    } catch (e) {

        // fallback if mic denied
        setTimeout(() => {
            blowCandles();
        }, 4000);
    }
}

/* =========================
   BLOW CANDLES
========================= */

function blowCandles() {

    const flames = document.querySelectorAll(".flame");

    blow?.play();

    flames.forEach((flame, i) => {

        setTimeout(() => {

            flame.classList.add("off");

            createSmoke(flame);

        }, i * 300);
    });

    createConfetti();

    setTimeout(() => {

        magic?.play();

        const fadeScreen = document.getElementById("fadeScreen");
        if (fadeScreen) {
            fadeScreen.classList.add("show");
        }

        setTimeout(() => {
            if (window.location.pathname.endsWith("main.html")) {
                return;
            }
            window.location.href = "main.html";
        }, 2000);

    }, 2500);
}

/* =========================
   SMOKE
========================= */

function createSmoke(el) {

    const smoke =
        document.createElement("div");

    smoke.className = "smoke";

    el.parentElement.appendChild(smoke);

    setTimeout(() => smoke.remove(), 2000);
}

/* =========================
   CONFETTI
========================= */

function createConfetti() {

    const container =
        document.getElementById("confettiContainer");

    for (let i = 0; i < 80; i++) {

        const confetti =
            document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left =
            Math.random() * 100 + "%";

        confetti.style.background =
            randomColor();

        confetti.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        container.appendChild(confetti);

        setTimeout(() => confetti.remove(), 5000);
    }
}
function launchFinal() {

    for (let i = 0; i < 120; i++) {

        const spark =
            document.createElement("div");

        spark.style.position = "fixed";
        spark.style.left =
            Math.random() * 100 + "vw";
        spark.style.top =
            Math.random() * 100 + "vh";

        spark.style.width = "6px";
        spark.style.height = "6px";
        spark.style.borderRadius = "50%";

        spark.style.background =
            randomColor();

        spark.style.animation =
            "confettiFall 2s linear";

        document.body.appendChild(spark);

        setTimeout(() => spark.remove(), 2000);
    }

    magic.play();
}

function randomColor() {

    const colors = [
        "#ff0",
        "#ff4d4d",
        "#4dff88",
        "#4da6ff",
        "#ff66d9"
    ];

    return colors[
        Math.floor(Math.random() * colors.length)
    ];
}

/* =========================
   NAV BUTTONS
========================= */

const navButtons = document.querySelectorAll('.nav-card[data-target]');

if (navButtons.length) {
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.dataset.target;
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}
