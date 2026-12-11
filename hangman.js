// ב
let wordToGuess = "Apple", hiddenWord = "", wrongGuesses = 0;

function start() {
    hiddenWord = "_".repeat(wordToGuess.length);
    render();
}


function renderWord() {
    let letters = hiddenWord.split("");
    document.body.innerHTML += `<p><span dir="ltr">${letters.join(" ")}</span></p>`;
}


function renderImage() {
    document.body.innerHTML += `<img src="images/${wrongGuesses}.svg">`;
}


function renderKeyboard() {
    const first = "a".charCodeAt(0);
    const last = "z".charCodeAt(0);

    for (let i = first; i <= last; i++) {
        let letter = String.fromCharCode(i);
        document.body.innerHTML += `<button onclick="chooseLetter('${letter}')">${letter}</button>`;
    }
}


function render() {
    document.body.innerHTML = '';
    renderImage();
    if (hiddenWord !== wordToGuess && wrongGuesses < 7) {
        renderWord();
        renderKeyboard();
    }
    else {
        if (hiddenWord === wordToGuess) {
            document.body.innerHTML += `<p>כל הכבוד!</p>`;
        }
        else {
            document.body.innerHTML += `<p>אופסססס</p>`;
        }
        document.body.innerHTML += `<p>המילה: ${wordToGuess}</p>`;
    }
}


function chooseLetter(letter) {
    const lowerWord = wordToGuess.toLowerCase();
    const lowerLetter = letter.toLowerCase();
    if (!lowerWord.includes(lowerLetter)) {
        wrongGuesses++;
    }

    else {
        for (let i = 0; i < wordToGuess.length; i++) {
            if (lowerLetter === lowerWord.charAt(i)) {
                let before = hiddenWord.slice(0, i);
                let after = hiddenWord.slice(i + 1);
                hiddenWord = before + wordToGuess.charAt(i) + after;
            }
        }
    }

    render();
}

start();