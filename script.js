const wordsElement = document.getElementById("words");
const inputElement = document.getElementById("input");
const timeElement = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const timeSelect = document.getElementById("timeSelect");
const difficultySelect = document.getElementById("difficultySelect");

const resultsBox = document.getElementById("results");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const timeUsedElement = document.getElementById("timeUsed");
const mistakesElement = document.getElementById("mistakes");
const finalWordsTypedElement = document.getElementById("finalWordsTyped");

const liveWpmElement = document.getElementById("liveWpm");
const liveAccuracyElement = document.getElementById("liveAccuracy");
const liveWordsTypedElement = document.getElementById("liveWordsTyped");

const animalModal = document.getElementById("animalModal");
const animalImageElement = document.getElementById("animalImage");
const animalTitleElement = document.getElementById("animalTitle");
const animalTextElement = document.getElementById("animalText");
const modalWpmElement = document.getElementById("modalWpm");
const modalAccuracyElement = document.getElementById("modalAccuracy");
const closeModalBtn = document.getElementById("closeModalBtn");
const playAgainBtn = document.getElementById("playAgainBtn");

const easyWords = [
  "an", "at", "be", "by", "do", "go", "he", "if", "in", "is",
  "it", "me", "my", "no", "of", "on", "or", "ox", "to", "up",
  "us", "we", "air", "ant", "arm", "bag", "bat", "bed", "bee", "bell",
  "bird", "blue", "boat", "book", "boot", "bowl", "cake", "calm", "card", "cart",
  "cat", "chip", "city", "clay", "clip", "cloud", "coat", "coin", "cook", "corn",
  "cow", "crab", "cup", "dark", "desk", "dish", "door", "drum", "duck", "dust",
  "egg", "face", "farm", "fire", "fish", "flag", "frog", "game", "gate", "gift",
  "girl", "glow", "goat", "gold", "grin", "hair", "hand", "hat", "hill", "home",
  "hook", "hope", "ice", "jam", "jump", "kite", "lamp", "leaf", "lion", "lock",
  "moon", "nest", "park", "pear", "rain", "ring", "road", "rock", "ship", "star"
];

const mediumWords = [
  "apple", "banana", "basket", "beacon", "beauty", "bottle", "bridge", "button", "camera", "candle",
  "castle", "circle", "coffee", "corner", "cotton", "danger", "desert", "dinner", "doctor", "dragon",
  "drawer", "dream", "eagle", "engine", "evening", "family", "father", "feather", "flower", "forest",
  "friend", "future", "garden", "giraffe", "golden", "guitar", "hammer", "health", "island", "jacket",
  "jungle", "kitten", "ladder", "laptop", "lesson", "library", "market", "memory", "middle", "mirror",
  "monkey", "morning", "mother", "napkin", "needle", "number", "ocean", "office", "orange", "painter",
  "panda", "paper", "parent", "parrot", "peanut", "pepper", "picnic", "pirate", "planet", "pocket",
  "rabbit", "radio", "rainbow", "rocket", "school", "silver", "singer", "spring", "station", "street",
  "summer", "ticket", "tomato", "travel", "turtle", "valley", "violin", "wallet", "weather", "whisper",
  "window", "winter", "wizard", "yellow", "zebra", "artist", "attack", "beyond", "border", "cloudy"
];

const hardWords = [
  "adventure", "airplane", "alligator", "alphabet", "amazing", "anything", "backpack", "ballooning", "basketball", "beautiful",
  "birthday", "blueberry", "breakfast", "butterfly", "calculator", "celebrate", "champion", "classroom", "collection", "community",
  "computer", "dangerous", "dinosaur", "discovery", "dictionary", "different", "direction", "education", "electricity", "elephant",
  "engineer", "enormous", "everybody", "excellent", "exercise", "flashlight", "footballer", "friendship", "furniture", "generation",
  "grapefruit", "happiness", "helicopter", "hospital", "imagination", "important", "invisible", "jellyfish", "kangaroo", "keyboard",
  "knowledge", "language", "laughter", "lighthouse", "marshmallow", "microwave", "moonlight", "motorbike", "mountain", "newspaper",
  "notebook", "pineapple", "playground", "population", "powerful", "president", "question", "rainstorm", "rectangle", "restaurant",
  "sandwich", "scarecrow", "scientist", "shoulder", "skateboard", "snowflake", "spaceship", "strawberry", "sunflower", "sunshine",
  "telephone", "television", "thermometer", "thunderstorm", "toothbrush", "treasure", "triangle", "umbrella", "understand", "vacation",
  "vegetable", "waterfall", "watermelon", "windmill", "wonderful", "yesterday", "zookeeper", "playfully", "chocolate", "houseplant"
];

let words = [];
let currentWordIndex = 0;
let selectedTime = 30;
let timeLeft = 30;
let timer = null;
let started = false;
let testReady = false;

let correctWords = 0;
let mistakes = 0;
let correctChars = 0;
let totalTypedChars = 0;
let typedWords = 0;

function getRandomItems(sourceArray, count) {
  const result = [];

  while (result.length < count) {
    const shuffled = [...sourceArray].sort(() => Math.random() - 0.5);
    result.push(...shuffled);
  }

  return result.slice(0, count);
}

function getRandomWords(count) {
  const difficulty = difficultySelect.value;

  if (difficulty === "easy") {
    return getRandomItems(easyWords, count);
  }

  if (difficulty === "medium") {
    return getRandomItems(mediumWords, count);
  }

  if (difficulty === "hard") {
    return getRandomItems(hardWords, count);
  }

  const easyCount = Math.floor(count * 0.15);
  const mediumCount = Math.floor(count * 0.7);
  const hardCount = count - easyCount - mediumCount;

  const mixedWords = [
    ...getRandomItems(easyWords, easyCount),
    ...getRandomItems(mediumWords, mediumCount),
    ...getRandomItems(hardWords, hardCount)
  ];

  return mixedWords.sort(() => Math.random() - 0.5);
}

function getAnimalRank(wpm) {
  if (wpm <= 20) {
    return {
      image: "images/sloth.png",
      title: "You're a Sloth!",
      text: "bro… my grandma types faster 💀"
    };
  } else if (wpm <= 30) {
    return {
      image: "images/turtle.png",
      title: "You're a Turtle!",
      text: "you in slow motion or what?"
    };
  } else if (wpm <= 40) {
    return {
      image: "images/rabbit.png",
      title: "You're a Rabbit!",
      text: "you’re warming up… kinda"
    };
  } else if (wpm <= 50) {
    return {
      image: "images/deer.png",
      title: "You're a Deer!",
      text: "decent… I guess"
    };
  } else if (wpm <= 60) {
    return {
      image: "images/wolf.png",
      title: "You're a Wolf!",
      text: "ok ok we get it u can type relax 😭"
    };
  } else if (wpm <= 70) {
    return {
      image: "images/cheetah.png",
      title: "You're a Cheetah!",
      text: "fingers on steroids"
    };
  } else {
    return {
      image: "images/falcon.png",
      title: "You're a Falcon!",
      text: "you need sunlight bro"
    };
  }
}

function showAnimalModal(wpm, accuracy) {
  const animal = getAnimalRank(wpm);

  animalImageElement.src = animal.image;
  animalTitleElement.textContent = animal.title;
  animalTextElement.textContent = animal.text;
  modalWpmElement.textContent = wpm;
  modalAccuracyElement.textContent = accuracy;

  animalModal.classList.remove("hidden");
}

function hideAnimalModal() {
  animalModal.classList.add("hidden");
}

function renderWords() {
  wordsElement.innerHTML = "";

  words.forEach((word, wordIndex) => {
    const wordSpan = document.createElement("span");
    wordSpan.classList.add("word");

    if (wordIndex === currentWordIndex) {
      wordSpan.classList.add("current-word");
    }

    word.split("").forEach((letter) => {
      const letterSpan = document.createElement("span");
      letterSpan.innerText = letter;
      wordSpan.appendChild(letterSpan);
    });

    wordsElement.appendChild(wordSpan);
    wordsElement.appendChild(document.createTextNode(" "));
  });
}

function updateLetterHighlight() {
  const wordSpans = wordsElement.querySelectorAll(".word");
  const currentWordSpan = wordSpans[currentWordIndex];

  if (!currentWordSpan) return;

  wordSpans.forEach((wordSpan, index) => {
    wordSpan.classList.toggle("current-word", index === currentWordIndex);
  });

  const letterSpans = currentWordSpan.querySelectorAll("span");
  const typedText = inputElement.value;

  letterSpans.forEach((letterSpan, index) => {
    letterSpan.classList.remove("correct-letter", "incorrect-letter", "current-letter");

    const typedChar = typedText[index];
    const actualChar = letterSpan.innerText;

    if (typedChar == null) {
      if (index === typedText.length) {
        letterSpan.classList.add("current-letter");
      }
    } else if (typedChar === actualChar) {
      letterSpan.classList.add("correct-letter");
    } else {
      letterSpan.classList.add("incorrect-letter");
    }
  });
}

function updateLiveWordsTyped() {
  liveWordsTypedElement.textContent = typedWords;
}

function updateLiveStats() {
  const elapsedSeconds = selectedTime - timeLeft;

  if (!started || elapsedSeconds <= 0) {
    liveWpmElement.textContent = "0";
    liveAccuracyElement.textContent = totalTypedChars > 0
      ? Math.round((correctChars / totalTypedChars) * 100)
      : 100;
    return;
  }

  const minutesElapsed = elapsedSeconds / 60;
  const liveWpm = Math.round(correctWords / minutesElapsed);
  const liveAccuracy = totalTypedChars > 0
    ? Math.round((correctChars / totalTypedChars) * 100)
    : 100;

  liveWpmElement.textContent = liveWpm;
  liveAccuracyElement.textContent = liveAccuracy;
}

function moveToNextWord() {
  const currentWord = words[currentWordIndex];
  const typedWord = inputElement.value.trim();

  if (typedWord !== "") {
    const maxLength = Math.max(typedWord.length, currentWord.length);

    for (let i = 0; i < maxLength; i++) {
      const typedChar = typedWord[i];
      const actualChar = currentWord[i];

      if (typedChar !== undefined) {
        totalTypedChars++;
      }

      if (typedChar !== undefined && typedChar === actualChar) {
        correctChars++;
      }
    }

    if (typedWord === currentWord) {
      correctWords++;
      typedWords++;
      updateLiveWordsTyped();
    } else {
      mistakes++;
    }
  }

  currentWordIndex++;

  if (currentWordIndex >= words.length) {
    words = words.concat(getRandomWords(20));
    renderWords();
  }

  inputElement.value = "";
  updateLetterHighlight();
  updateLiveStats();
}

function startTimer() {
  clearInterval(timer);

  timer = setInterval(() => {
    timeLeft--;
    timeElement.textContent = timeLeft;
    updateLiveStats();

    if (timeLeft <= 0) {
      endTest();
    }
  }, 1000);
}

function endTest() {
  clearInterval(timer);
  started = false;
  testReady = false;
  inputElement.disabled = true;
  timeSelect.disabled = false;
  difficultySelect.disabled = false;

  const minutesUsed = selectedTime / 60;
  const finalWpm = minutesUsed > 0 ? Math.round(correctWords / minutesUsed) : 0;
  const finalAccuracy = totalTypedChars > 0
    ? Math.round((correctChars / totalTypedChars) * 100)
    : 100;

  wpmElement.textContent = finalWpm;
  accuracyElement.textContent = finalAccuracy;
  timeUsedElement.textContent = selectedTime;
  mistakesElement.textContent = mistakes;
  finalWordsTypedElement.textContent = typedWords;

  resultsBox.classList.remove("hidden");
  updateLiveStats();
  showAnimalModal(finalWpm, finalAccuracy);
}

function resetTest() {
  clearInterval(timer);

  selectedTime = Number(timeSelect.value);
  timeLeft = selectedTime;
  currentWordIndex = 0;
  words = getRandomWords(20);

  started = false;
  testReady = false;

  correctWords = 0;
  mistakes = 0;
  correctChars = 0;
  totalTypedChars = 0;
  typedWords = 0;

  timeElement.textContent = timeLeft;
  inputElement.value = "";
  inputElement.disabled = true;
  timeSelect.disabled = false;
  difficultySelect.disabled = false;

  resultsBox.classList.add("hidden");
  hideAnimalModal();
  updateLiveWordsTyped();

  renderWords();
  updateLetterHighlight();
  updateLiveStats();
}

startBtn.addEventListener("click", () => {
  if (testReady) return;

  hideAnimalModal();

  selectedTime = Number(timeSelect.value);
  timeLeft = selectedTime;
  timeElement.textContent = timeLeft;

  inputElement.disabled = false;
  timeSelect.disabled = true;
  difficultySelect.disabled = true;
  inputElement.focus();

  testReady = true;
  updateLetterHighlight();
  updateLiveStats();
});

restartBtn.addEventListener("click", () => {
  resetTest();
});

closeModalBtn.addEventListener("click", () => {
  hideAnimalModal();
});

playAgainBtn.addEventListener("click", () => {
  resetTest();
});

animalModal.addEventListener("click", (e) => {
  if (e.target === animalModal) {
    hideAnimalModal();
  }
});

timeSelect.addEventListener("change", () => {
  if (!started && !testReady) {
    selectedTime = Number(timeSelect.value);
    timeLeft = selectedTime;
    timeElement.textContent = timeLeft;
    updateLiveStats();
  }
});

difficultySelect.addEventListener("change", () => {
  if (!started && !testReady) {
    resetTest();
  }
});

inputElement.addEventListener("input", () => {
  if (!testReady) return;
  updateLetterHighlight();
});

inputElement.addEventListener("keydown", (e) => {
  if (!testReady) return;

  if (!started && e.key.length === 1) {
    started = true;
    startTimer();
  }

  if (e.key === " ") {
    e.preventDefault();
    moveToNextWord();
  }
});

resetTest();