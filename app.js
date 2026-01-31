(function () {
  "use strict";

  const words = [
    "beautiful", "receive", "believe", "separate", "definitely",
    "occasion", "necessary", "accommodate", "rhythm", "committee",
    "embarrass", "occurrence", "maintenance", "pronunciation", "questionnaire",
    "conscience", "environment", "government", "immediately", "knowledge",
    "neighbour", "parallel", "restaurant", "tomorrow", "Wednesday",
    "achievement", "beginning", "calendar", "different", "experience",
    "favourite", "guarantee", "height", "independent", "jewelry",
    "library", "medicine", "ninety", "opportunity", "physical",
    "quantity", "recommend", "schedule", "temperature", "until",
    "vacuum", "weather", "yacht", "zucchini", "bureaucracy",
    "absence", "acceptable", "accidentally", "acquire", "amateur",
    "apparent", "argument", "atheist", "believe", "cemetery",
    "changeable", "collectible", "column", "conscience", "conscientious",
    "conscious", "criticize", "definitely", "dilemma", "discipline",
    "ecstasy", "embarrass", "equipment", "exceed", "existence",
    "fascinate", "fluorescent", "foreign", "gauge", "grateful",
    "guarantee", "harass", "honorary", "humorous", "hypocrisy",
    "ignorance", "immediately", "independent", "intelligence", "jewelry",
    "judgment", "leisure", "liaison", "library", "license",
    "lightning", "maintenance", "maneuver", "medieval", "memento",
    "millennium", "minuscule", "mischievous", "misspell", "necessary",
    "neighbor", "noticeable", "occasionally", "occurred", "occurrence",
    "pamphlet", "parallel", "pastime", "perseverance", "personnel",
    "playwright", "possession", "preferred", "privilege", "pronunciation",
    "publicly", "questionnaire", "receive", "recommend", "reference",
    "relevant", "religious", "restaurant", "rhythm", "ridiculous",
    "sacrifice", "schedule", "secretary", "seize", "separate",
    "sergeant", "souvenir", "successful", "surprise", "temperament",
    "tendency", "threshold", "tomorrow", "tongue", "truly",
    "twelfth", "tyranny", "underrate", "until", "vacuum",
    "vegetable", "vehicle", "vicious", "weird", "whether",
    "wholly", "wrestle", "writing", "yield", "abundance",
    "accessible", "acknowledge", "acquaintance", "advertisement", "aggressive",
    "alcohol", "algorithm", "alphabet", "analysis", "ancient",
    "apartment", "appreciate", "appropriate", "architecture", "arithmetic",
    "assistant", "associate", "assumption", "atmosphere", "attendance",
    "audience", "autumn", "average", "bachelor", "bacteria",
    "bankrupt", "bargain", "battery", "behavior", "beneath",
    "benefit", "biscuit", "boundary", "breakfast", "brilliant",
    "campaign", "candidate", "category", "ceiling", "century",
    "ceremony", "challenge", "character", "chemical", "circuit",
    "citizen", "classical", "climate", "comfortable", "commercial",
    "commission", "communication", "community", "comparison", "competition",
    "compliment", "concentration", "conclusion", "condition", "confidence",
    "confident", "confusion", "congratulations", "connection", "consequence",
    "construction", "contemporary", "continent", "continuous", "contribution",
    "convenience", "conversation", "coordinate", "corporation", "correspondence",
    "courage", "courtesy", "criticism", "curiosity", "dangerous",
    "decision", "definition", "democracy", "description", "determine",
    "development", "dictionary", "difference", "difficulty", "direction",
    "disaster", "discussion", "distance", "distribution", "economy",
    "efficiency", "eighth", "elementary", "emergency", "emphasis",
    "employee", "encourage", "enthusiasm", "equivalent", "especially",
    "essential", "establish", "evidence", "excellent", "exception",
    "exercise", "exhibition", "expansion", "expectation", "explanation",
    "expression", "extraordinary", "familiar", "financial", "flexible",
    "forty", "forward", "foundation", "frequency", "furniture",
    "generally", "genuine", "geography", "grammar", "grateful",
    "grocery", "guarantee", "guidance", "happiness", "hazardous",
    "historical", "honest", "hypothesis", "identity", "illustration",
    "imagination", "improvement", "incredible", "individual", "influence",
    "insurance", "intellectual", "intelligence", "intention", "interpret",
    "interrupt", "introduction", "invitation", "laboratory", "legitimate",
    "leisure", "length", "liability", "magazine", "magnificent",
    "majority", "manufacture", "marriage", "material", "maximum",
    "mechanism", "medicine", "membership", "minimum", "miscellaneous",
    "mortgage", "mountain", "multiply", "muscle", "mystery",
    "narrative", "naturally", "negative", "negotiate", "neither",
    "nevertheless", "newspaper", "ninety", "nuclear", "obvious",
    "occasion", "ordinary", "organization", "original", "otherwise",
    "overwhelm", "pandemic", "paragraph", "particular", "passenger",
    "performance", "permanent", "persuade", "phenomenon", "philosophy",
    "photograph", "physical", "politician", "pollution", "potential",
    "practical", "preference", "preparation", "prescription", "president",
    "pressure", "previous", "primarily", "principle", "procedure",
    "professor", "program", "prominent", "pronounce", "psychology",
    "purchase", "purpose", "qualify", "quality", "quarter",
    "question", "realize", "receive", "recognize", "recommend",
    "reference", "refrigerator", "religious", "remember", "representative",
    "requirement", "research", "resource", "response", "responsible",
    "restaurant", "rhythm", "sandwich", "scenario", "schedule",
    "science", "secretary", "sensitive", "sequence", "significant",
    "similar", "sincerely", "situation", "society", "sophisticated",
    "specific", "statement", "strategy", "strength", "structure",
    "substantial", "success", "sufficient", "suggestion", "summary",
    "surprise", "sympathy", "technique", "television", "temperature",
    "temporary", "tendency", "therefore", "thorough", "throughout",
    "tomorrow", "tradition", "traffic", "transfer", "transparent",
    "tremendous", "typically", "unfortunately", "university", "usually",
    "vacuum", "valuable", "variety", "vehicle", "victory",
    "village", "violence", "virtual", "visible", "weather",
    "wedding", "Wednesday", "weight", "welcome", "whether",
    "whisper", "winter", "wonderful", "writing", "yesterday"
  ];

  const AUTO_NEXT_MS = 2000;

  let currentWord = "";
  let score = 0;
  let checked = false;
  let totalElapsedMs = 0;
  let timerStart = null;
  let timerId = null;

  const playBtn = document.getElementById("playBtn");
  const checkBtn = document.getElementById("checkBtn");
  const nextBtn = document.getElementById("nextBtn");
  const answerInput = document.getElementById("answer");
  const scoreEl = document.getElementById("score");
  const timerEl = document.getElementById("timer");
  const resultEl = document.getElementById("result");
  const resultMessage = document.getElementById("result-message");
  const wrongList = document.getElementById("wrongList");
  const correctList = document.getElementById("correctList");

  function pickWord() {
    const index = Math.floor(Math.random() * words.length);
    return words[index];
  }

  function speakWord(word) {
    if (!("speechSynthesis" in window)) {
      alert("Your browser doesn't support speech. Try Chrome, Edge, or Safari.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }

  function showResult(isCorrect, correctSpelling) {
    resultEl.hidden = false;
    resultEl.removeAttribute("data-status");
    resultEl.setAttribute("data-status", isCorrect ? "correct" : "wrong");

    if (isCorrect) {
      resultMessage.innerHTML = "Correct!";
      resultMessage.querySelector(".correct-spelling")?.remove();
    } else {
      resultMessage.innerHTML = "Incorrect.";
      const span = document.createElement("span");
      span.className = "correct-spelling";
      span.textContent = "Correct spelling: " + correctSpelling;
      resultMessage.appendChild(span);
    }
  }

  function formatTimer(ms) {
    const sec = Math.floor(ms / 1000);
    const min = Math.floor(sec / 60);
    const s = sec % 60;
    return min > 0 ? min + ":" + String(s).padStart(2, "0") : "0:" + String(s).padStart(2, "0");
  }

  function resetTimer() {
    stopTimer();
    totalElapsedMs = 0;
    timerStart = null;
    timerEl.textContent = "0:00";
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function pauseTimer() {
    if (timerId && timerStart !== null) {
      totalElapsedMs += Date.now() - timerStart;
      timerStart = null;
      stopTimer();
      timerEl.textContent = formatTimer(totalElapsedMs);
    }
  }

  function startTimerIfFocused() {
    if (!currentWord || checked) return;
    if (timerId) return;
    timerStart = Date.now();
    timerId = setInterval(function () {
      timerEl.textContent = formatTimer(totalElapsedMs + (Date.now() - timerStart));
    }, 100);
  }

  function setNewWord() {
    currentWord = pickWord();
    answerInput.value = "";
    answerInput.disabled = false;
    resultEl.hidden = true;
    checked = false;
    resetTimer();
    answerInput.focus();
  }

  function updateScoreDisplay() {
    scoreEl.textContent = score;
  }

  function addToWrongPanel(correctWord, userAttempt) {
    const li = document.createElement("li");
    li.textContent = correctWord;
    if (userAttempt && userAttempt !== correctWord) {
      const small = document.createElement("span");
      small.className = "panel-item-attempt";
      small.textContent = "you wrote: " + userAttempt;
      li.appendChild(small);
    }
    wrongList.appendChild(li);
  }

  function addToCorrectPanel(word) {
    const li = document.createElement("li");
    li.textContent = word;
    correctList.appendChild(li);
  }

  playBtn.addEventListener("click", function () {
    if (!currentWord) setNewWord();
    speakWord(currentWord);
    answerInput.focus();
  });

  checkBtn.addEventListener("click", function () {
    if (!currentWord) {
      setNewWord();
      speakWord(currentWord);
      return;
    }
    if (checked) return;

    const userAnswer = answerInput.value.trim().toLowerCase();
    const correct = userAnswer === currentWord.toLowerCase();
    checked = true;

    if (correct) {
      score += 1;
      updateScoreDisplay();
      addToCorrectPanel(currentWord);
    } else {
      addToWrongPanel(currentWord, answerInput.value.trim());
    }
    if (timerId) {
      totalElapsedMs += Date.now() - timerStart;
    }
    stopTimer();
    showResult(correct, currentWord);
    answerInput.disabled = true;

    setTimeout(function () {
      setNewWord();
      speakWord(currentWord);
      answerInput.focus();
    }, AUTO_NEXT_MS);
  });

  nextBtn.addEventListener("click", function () {
    setNewWord();
    speakWord(currentWord);
    answerInput.focus();
  });

  answerInput.addEventListener("focus", function () {
    startTimerIfFocused();
  });

  answerInput.addEventListener("blur", function () {
    pauseTimer();
  });

  answerInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      checkBtn.click();
    }
  });

  setNewWord();
  answerInput.focus();
  // Auto-play first word (may be blocked until user interaction in some browsers)
  setTimeout(function () {
    speakWord(currentWord);
  }, 300);
})();
