const translations = {
  en: { next: "Next question →", restart: "Restart quiz", score: "Score", question: "QUESTION", noResults: "No matching topics found." },
  ta: { next: "அடுத்த வினா →", restart: "மீண்டும் தொடங்கு", score: "மதிப்பெண்", question: "வினா", noResults: "பொருத்தமான தலைப்புகள் இல்லை." }
};

const questions = [
  { q: "தமிழ்நாட்டின் தலைநகரம் எது?", options: ["மதுரை", "சென்னை", "கோயம்புத்தூர்", "திருச்சி"], answer: 1, explain: "சென்னை தமிழ்நாட்டின் தலைநகரம்." },
  { q: "இந்திய அரசியலமைப்பு நடைமுறைக்கு வந்த நாள் எது?", options: ["15 ஆகஸ்ட் 1947", "26 ஜனவரி 1950", "2 அக்டோபர் 1950", "26 நவம்பர் 1949"], answer: 1, explain: "இந்திய அரசியலமைப்பு 26 ஜனவரி 1950 அன்று நடைமுறைக்கு வந்தது." },
  { q: "Which word is a synonym of “rapid”?", options: ["Slow", "Quick", "Late", "Weak"], answer: 1, explain: "“Quick” means fast, so it is a synonym of “rapid”." },
  { q: "இந்தியாவின் தேசிய விலங்கு எது?", options: ["சிங்கம்", "யானை", "புலி", "சிறுத்தை"], answer: 2, explain: "புலி இந்தியாவின் தேசிய விலங்கு." },
  { q: "Choose the correct plural form of “child”.", options: ["Childs", "Childes", "Children", "Childrens"], answer: 2, explain: "The correct plural form of “child” is “children”." }
];

let current = 0;
let score = 0;
let answered = false;
let language = "en";

const questionText = document.getElementById("questionText");
const optionsBox = document.getElementById("answerOptions");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextQuestion");
const scoreLabel = document.getElementById("scoreLabel");
const questionNumber = document.getElementById("questionNumber");
const progressBar = document.getElementById("progressBar");

function renderQuestion() {
  const item = questions[current];
  answered = false;
  questionText.textContent = item.q;
  optionsBox.innerHTML = "";
  feedback.textContent = "";
  nextButton.disabled = true;
  nextButton.textContent = current === questions.length - 1 ? "See result →" : translations[language].next;
  questionNumber.textContent = `${translations[language].question} ${String(current + 1).padStart(2, "0")} / ${String(questions.length).padStart(2, "0")}`;
  scoreLabel.textContent = `${translations[language].score}: ${score}`;
  progressBar.style.width = `${((current + 1) / questions.length) * 100}%`;

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-option";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.addEventListener("click", () => chooseAnswer(index));
    optionsBox.appendChild(button);
  });
}

function chooseAnswer(index) {
  if (answered) return;
  answered = true;
  const item = questions[current];
  const buttons = [...optionsBox.querySelectorAll("button")];
  buttons.forEach((button, i) => {
    button.disabled = true;
    if (i === item.answer) button.classList.add("correct");
    if (i === index && index !== item.answer) button.classList.add("wrong");
  });
  if (index === item.answer) {
    score++;
    feedback.textContent = `✓ Correct! ${item.explain}`;
  } else {
    feedback.textContent = `Not quite. ${item.explain}`;
    feedback.style.color = "#b34c44";
  }
  scoreLabel.textContent = `${translations[language].score}: ${score}`;
  nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
  if (current < questions.length - 1) {
    current++;
    feedback.style.color = "";
    renderQuestion();
  } else {
    questionText.textContent = `Quiz complete! You scored ${score} out of ${questions.length}.`;
    optionsBox.innerHTML = "";
    feedback.textContent = score === questions.length ? "Excellent work — all answers correct!" : "Good effort. Review the topics and try again.";
    nextButton.disabled = true;
    progressBar.style.width = "100%";
  }
});

document.getElementById("restartQuiz").addEventListener("click", () => {
  current = 0; score = 0; feedback.style.color = ""; renderQuestion();
});

document.getElementById("languageToggle").addEventListener("click", (event) => {
  language = language === "en" ? "ta" : "en";
  document.body.classList.toggle("tamil-mode", language === "ta");
  document.querySelectorAll("[data-en][data-ta]").forEach(element => {
    element.innerHTML = element.dataset[language];
  });
  event.currentTarget.textContent = language === "en" ? "தமிழ்" : "English";
  nextButton.textContent = translations[language].next;
});

const searchInput = document.getElementById("materialSearch");
const materialCards = [...document.querySelectorAll(".material-card")];
function filterMaterials() {
  const term = searchInput.value.trim().toLowerCase();
  let visible = 0;
  materialCards.forEach(card => {
    const matches = `${card.dataset.search} ${card.textContent}`.toLowerCase().includes(term);
    card.hidden = !matches;
    if (matches) visible++;
  });
  document.getElementById("resultCount").textContent = `${visible} topic${visible === 1 ? "" : "s"}`;
  const oldMessage = document.querySelector(".no-results");
  if (oldMessage) oldMessage.remove();
  if (!visible) {
    const message = document.createElement("p");
    message.className = "no-results";
    message.textContent = translations[language].noResults;
    document.getElementById("materialGrid").appendChild(message);
  }
}
searchInput.addEventListener("input", filterMaterials);
filterMaterials();

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
renderQuestion();
