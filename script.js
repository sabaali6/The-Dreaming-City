
// ==========================================
// د پښتو خیال — Generative Poetry Engine
// ==========================================

const world = document.getElementById("world");

const passage = document.getElementById("passage");
const secondLine = document.getElementById("secondLine");
const translation = document.getElementById("translation");
const poet = document.getElementById("poet");
const count = document.getElementById("count");

const dreamBtn = document.getElementById("dreamBtn");
const pauseBtn = document.getElementById("pauseBtn");
const soundBtn = document.getElementById("soundBtn");
const resetBtn = document.getElementById("resetBtn");

// ==========================================
// 1. POETIC WORD BANKS
// ==========================================

const subjects = [
    { ps: "زما خیالونه", en: "My thoughts" },
    { ps: "زما خوبونه", en: "My dreams" },
    { ps: "د زړه خبرې", en: "The words of the heart" },
    { ps: "د مینې کیسې", en: "Stories of love" },
    { ps: "زما ارمانونه", en: "My wishes" },
    { ps: "د خاموشۍ غږونه", en: "The sounds of silence" },
    { ps: "د سپوږمۍ سیوری", en: "The moon's shadow" },
    { ps: "د باران څاڅکي", en: "The drops of rain" },
    { ps: "د یادونو کاروان", en: "The caravan of memories" },
    { ps: "د زړونو رازونه", en: "The secrets of hearts" }
];

const places = [
    { ps: "غرونو", en: "the mountains" },
    { ps: "سیندونو", en: "the rivers" },
    { ps: "ستورو", en: "the stars" },
    { ps: "شپو", en: "the nights" },
    { ps: "کلیو", en: "the villages" },
    { ps: "ځنګلونو", en: "the forests" },
    { ps: "ورېځو", en: "the clouds" },
    { ps: "لرې لارو", en: "distant roads" },
    { ps: "پسرلي", en: "spring" },
    { ps: "سپوږمۍ", en: "the moon" }
];

const actions = [
    { ps: "لار لټوي", en: "search for a way" },
    { ps: "رڼا خپروي", en: "spread their light" },
    { ps: "غوړېږي", en: "blossom" },
    { ps: "ساه اخلي", en: "breathe" },
    { ps: "بېرته راژوندي کېږي", en: "come alive again" },
    { ps: "په خاموشۍ کې سندرې وايي", en: "sing in silence" },
    { ps: "د سبا په تمه دي", en: "wait for tomorrow" },
    { ps: "د باد له څپو سره ځي", en: "travel with the wind" },
    { ps: "کیسې لیکي", en: "write stories" },
    { ps: "له تیارو تېرېږي", en: "pass through darkness" }
];

const images = [
    { ps: "د سپوږمۍ تر رڼا لاندې", en: "Beneath the moonlight" },
    { ps: "د باران په غېږ کې", en: "In the embrace of rain" },
    { ps: "د غرونو په لمن کې", en: "In the lap of the mountains" },
    { ps: "د ستورو تر منځ", en: "Among the stars" },
    { ps: "د ماښام په چوپتیا کې", en: "In the silence of evening" },
    { ps: "د سهار له نسیم سره", en: "With the morning breeze" },
    { ps: "د سیند پر غاړه", en: "Beside the river" },
    { ps: "د خوبونو په نړۍ کې", en: "In the world of dreams" },
    { ps: "د لرې وطن په یاد کې", en: "Remembering a distant homeland" },
    { ps: "د پسرلي په رنګونو کې", en: "Among the colours of spring" }
];

const endings = [
    { ps: "یادونه نه زړېږي", en: "memories never grow old" },
    { ps: "زړه بیا هم هیله لري", en: "the heart still holds hope" },
    { ps: "هره شپه یوه کیسه لري", en: "every night has a story" },
    { ps: "رڼا له تیارو پیدا کېږي", en: "light emerges from darkness" },
    { ps: "مینه په لارو نه ورکېږي", en: "love is never lost along the way" },
    { ps: "خاموشي هم خبرې کوي", en: "even silence speaks" },
    { ps: "هر خوب خپل منزل لري", en: "every dream has its destination" },
    { ps: "د زړه اواز لرې رسېږي", en: "the voice of the heart travels far" },
    { ps: "هیله د ژوند څراغ دی", en: "hope is the lamp of life" },
    { ps: "وخت هر راز له ځان سره وړي", en: "time carries every secret away" }
];

// Words that can influence the next generated poem.

const clickableWords = [
    { word: "مینه", theme: "love" },
    { word: "زړه", theme: "love" },
    { word: "ارمان", theme: "love" },
    { word: "یاد", theme: "dream" },
    { word: "خوب", theme: "dream" },
    { word: "سپوږمۍ", theme: "dream" },
    { word: "ستوري", theme: "dream" },
    { word: "تیارې", theme: "darkness" },
    { word: "شپه", theme: "darkness" },
    { word: "خاموشي", theme: "darkness" },
    { word: "غرونه", theme: "mountains" },
    { word: "وطن", theme: "pashto" },
    { word: "پښتو", theme: "pashto" },
    { word: "پښتون", theme: "pashto" },
    { word: "رڼا", theme: "dream" },
    { word: "باران", theme: "dream" }
];

// ==========================================
// 2. GENERATOR SETTINGS
// ==========================================

let currentIndex = 0;
let isPaused = false;
let timer = null;

let selectedTheme = null;
let selectedWord = null;

const previousPoems = new Set();
const MAX_HISTORY = 100;

const themes = [
    "theme-love",
    "theme-darkness",
    "theme-mountains",
    "theme-pashto",
    "theme-dream"
];

// ==========================================
// 3. RANDOM SELECTION
// ==========================================

function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function generatePoem() {

    let poem;
    let attempts = 0;

    do {
        const subject = randomItem(subjects);
        const place = randomItem(places);
        const action = randomItem(actions);
        const image = randomItem(images);
        const ending = randomItem(endings);

        // A selected word influences the next generated poem.
        let anchor = "";

        if (selectedWord) {
            anchor = selectedWord;
            selectedWord = null;
        } else {
            anchor = randomItem([
                "مینه",
                "یادونه",
                "سپوږمۍ",
                "غرونه",
                "خوبونه",
                "رڼا",
                "وطن",
                "ستوري"
            ]);
        }

        poem = {
            line1: `${subject.ps} د ${place.ps} په لمن کې ${action.ps}`,
            line2: `${image.ps} د ${anchor} کیسې ${ending.ps}`,

            english1: `${subject.en} ${action.en} among ${place.en}.`,
            english2: `${image.en}, stories of ${anchor}, ${ending.en}.`
        };

        // Avoid showing the same combination again.
        attempts++;

    } while (
        previousPoems.has(poem.line1 + poem.line2) &&
        attempts < 30
    );

    previousPoems.add(poem.line1 + poem.line2);

    if (previousPoems.size > MAX_HISTORY) {
        previousPoems.clear();
        previousPoems.add(poem.line1 + poem.line2);
    }

    return poem;
}

// ==========================================
// 4. CLICKABLE PASHTO WORDS
// ==========================================

function cleanWord(word) {
    return word.replace(/[،؛؟.!،:«»"'()]/g, "").trim();
}

function findWordTheme(word) {

    const match = clickableWords.find(item =>
        item.word === word
    );

    return match ? match.theme : null;
}

function createClickableLine(text, container) {

    container.innerHTML = "";

    const parts = text.split(/(\s+)/);

    parts.forEach(part => {

        if (part.trim() === "") {
            container.appendChild(
                document.createTextNode(part)
            );
            return;
        }

        const button = document.createElement("button");

        button.className = "poetry-word";
        button.textContent = part;

        button.addEventListener("click", () => {

            const word = cleanWord(part);
            const theme = findWordTheme(word);

            selectedWord = word;

            if (theme) {
                selectedTheme = theme;
                changeEnvironment(theme);
            }

            nextDream();
        });

        container.appendChild(button);
    });
}

// ==========================================
// 5. DISPLAY GENERATED POETRY
// ==========================================

function displayPoem() {

    const poem = generatePoem();

    createClickableLine(poem.line1, passage);
    createClickableLine(poem.line2, secondLine);

    translation.innerHTML = `
        <span>${poem.english1}</span><br>
        <span>${poem.english2}</span>
    `;

    poet.textContent = " د خیال نوې نړۍ";

    currentIndex++;

    if (count) {
        count.textContent = String(currentIndex).padStart(2, "0");
    }

    if (selectedTheme) {
        changeEnvironment(selectedTheme);
        selectedTheme = null;
    } else {
        changeEnvironment(randomItem([
            "love",
            "darkness",
            "mountains",
            "pashto",
            "dream"
        ]));
    }
}

// ==========================================
// 6. CHANGE THE VISUAL ENVIRONMENT
// ==========================================

function changeEnvironment(theme) {

    if (!world) return;

    themes.forEach(className => {
        world.classList.remove(className);
    });

    world.classList.add(`theme-${theme}`);
}

// ==========================================
// 7. NEXT / RESTART / AUTO PLAY
// ==========================================

function nextDream() {
    displayPoem();
}

function startTimer() {

    clearInterval(timer);

    timer = setInterval(() => {

        if (!isPaused) {
            nextDream();
        }

    }, 12000);
}

function pauseDream() {

    isPaused = !isPaused;

    if (pauseBtn) {
        pauseBtn.textContent = isPaused ? "Resume" : "Pause";
    }
}

function restartDream() {

    currentIndex = 0;
    previousPoems.clear();
    selectedWord = null;
    selectedTheme = null;

    isPaused = false;

    if (pauseBtn) {
        pauseBtn.textContent = "Pause";
    }

    displayPoem();
}

// ==========================================
// 8. WHITE NOISE / AMBIENT SOUND
// ==========================================

let audioContext = null;
let noiseSource = null;
let noiseGain = null;
let soundPlaying = false;

function toggleSound() {

    if (!audioContext) {

        const AudioContextClass =
            window.AudioContext || window.webkitAudioContext;

        if (!AudioContextClass) return;

        audioContext = new AudioContextClass();

        const bufferSize = audioContext.sampleRate * 4;

        const buffer = audioContext.createBuffer(
            1,
            bufferSize,
            audioContext.sampleRate
        );

        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        noiseSource = audioContext.createBufferSource();
        noiseSource.buffer = buffer;
        noiseSource.loop = true;

        const filter = audioContext.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 700;

        noiseGain = audioContext.createGain();
        noiseGain.gain.value = 0;

        noiseSource.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(audioContext.destination);

        noiseSource.start();
    }

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    soundPlaying = !soundPlaying;

    noiseGain.gain.setTargetAtTime(
        soundPlaying ? 0.035 : 0,
        audioContext.currentTime,
        0.5
    );

    if (soundBtn) {
        soundBtn.textContent = soundPlaying ? "Sound Off" : "Sound On";
    }
}


// ==========================================
// 9. PARTICLE ANIMATION
// ==========================================

const canvas = document.getElementById("particles");
const ctx = canvas ? canvas.getContext("2d") : null;

let particles = [];

function resizeCanvas() {

    if (!canvas || !ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    particles = [];

    for (let i = 0; i < 75; i++) {

        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.8 + 0.3,
            speed: Math.random() * 0.35 + 0.1,
            opacity: Math.random() * 0.7 + 0.2
        });
    }
}

function animateParticles() {

    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(particle => {

        particle.y -= particle.speed;

        if (particle.y < 0) {
            particle.y = canvas.height;
            particle.x = Math.random() * canvas.width;
        }

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255,255,255,${particle.opacity})`;
        ctx.fill();
    });

    requestAnimationFrame(animateParticles);
}
// ==========================================
// WORD CONSTELLATION
// ==========================================

const constellation = document.getElementById("wordConstellation");

const constellationWords = [
    { word: "مینه", theme: "love" },
    { word: "سپوږمۍ", theme: "dream" },
    { word: "غرونه", theme: "mountains" },
    { word: "وطن", theme: "pashto" },
    { word: "یادونه", theme: "dream" },
    { word: "رڼا", theme: "dream" },
    { word: "خاموشي", theme: "darkness" },
    { word: "خوبونه", theme: "dream" },
    { word: "پښتو", theme: "pashto" },
    { word: "ارمانونه", theme: "love" }
];

function createWordConstellation() {

    if (!constellation) return;

    constellation.innerHTML = "";

    const positions = [
        [12, 18], [43, 9], [78, 20],
        [8, 53], [85, 53], [23, 80],
        [67, 82], [48, 90]
    ];

    // Connecting star lines
    const svg = document.createElementNS(
        "http://www.w3.org/2000/svg", "svg"
    );

    svg.setAttribute("viewBox", "0 0 100 100");
    svg.classList.add("constellation-lines");

    [
        [0, 1], [1, 2], [0, 3], [1, 4],
        [3, 5], [4, 6], [5, 7], [6, 7]
    ].forEach(([a, b]) => {

        const line = document.createElementNS(
            "http://www.w3.org/2000/svg", "line"
        );

        line.setAttribute("x1", positions[a][0]);
        line.setAttribute("y1", positions[a][1]);
        line.setAttribute("x2", positions[b][0]);
        line.setAttribute("y2", positions[b][1]);
        line.setAttribute("stroke", "rgba(226,205,160,0.25)");
        line.setAttribute("stroke-width", "0.15");

        svg.appendChild(line);
    });

    constellation.appendChild(svg);

    // Shuffle words every time
    const shuffled = [...constellationWords]
        .sort(() => Math.random() - 0.5)
        .slice(0, 8);

    shuffled.forEach((item, index) => {

        const button = document.createElement("button");

        button.className = "constellation-word";
        button.textContent = item.word;
        button.type = "button";

        button.style.left = positions[index][0] + "%";
        button.style.top = positions[index][1] + "%";
        button.style.transform = "translate(-50%, -50%)";

        button.addEventListener("click", () => {

            selectedWord = item.word;
            selectedTheme = item.theme;

            nextDream();
        });

        constellation.appendChild(button);
    });
}
// ==========================================
// 10. BUTTON EVENTS
// ==========================================

if (dreamBtn) {
    dreamBtn.addEventListener("click", nextDream);
}

if (pauseBtn) {
    pauseBtn.addEventListener("click", pauseDream);
}

if (soundBtn) {
    soundBtn.addEventListener("click", toggleSound);
}

if (resetBtn) {
    resetBtn.addEventListener("click", restartDream);
}

// ==========================================
// 11. INITIALIZE
// ==========================================

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
animateParticles();

displayPoem();
startTimer();

// ==========================================
// DREAMY SOUND EFFECT FOR CLICKABLE WORDS
// ==========================================

let wordAudioContext = null;

function playWordSound() {
    const AudioClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioClass) return;

    if (!wordAudioContext) {
        wordAudioContext = new AudioClass();
    }

    if (wordAudioContext.state === "suspended") {
        wordAudioContext.resume();
    }

    const now = wordAudioContext.currentTime;

    const notes = [
        { frequency: 659.25, delay: 0, volume: 0.035 },
        { frequency: 880, delay: 0.10, volume: 0.022 },
        { frequency: 1174.66, delay: 0.22, volume: 0.012 }
    ];

    notes.forEach(note => {
        const osc = wordAudioContext.createOscillator();
        const gain = wordAudioContext.createGain();
        const filter = wordAudioContext.createBiquadFilter();

        osc.type = "sine";
        osc.frequency.setValueAtTime(
            note.frequency,
            now + note.delay
        );

        filter.type = "lowpass";
        filter.frequency.value = 2200;

        gain.gain.setValueAtTime(0.0001, now + note.delay);
        gain.gain.exponentialRampToValueAtTime(
            note.volume,
            now + note.delay + 0.04
        );
        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            now + note.delay + 1.3
        );

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(wordAudioContext.destination);

        osc.start(now + note.delay);
        osc.stop(now + note.delay + 1.35);
    });
}

document.addEventListener("click", function(event) {
    if (event.target.closest(".poetry-word, .constellation-word")) {
        playWordSound();
    }
});