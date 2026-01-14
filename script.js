const sections = {
  home: document.getElementById("home"),
  quiz: document.getElementById("quiz"),
  results: document.getElementById("results"),
};

const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const questionText = document.getElementById("questionText");
const answers = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const scoreText = document.getElementById("scoreText");
const resultMessage = document.getElementById("resultMessage");

const quizData = [
  {
    question: "Quelle différence principale distingue un proxy inverse d’un proxy direct ?",
    options: [
      "Le proxy inverse protège et répartit le trafic vers les serveurs internes",
      "Le proxy direct masque les serveurs derrière le client",
      "Ils sont identiques mais portent des noms différents",
      "Le proxy inverse ne gère jamais la sécurité",
    ],
    answer: 0,
    tip: "Un proxy inverse agit côté serveur, alors que le proxy direct agit côté client.",
  },
  {
    question: "Lequel est un exemple de logiciel système ?",
    options: [
      "Un navigateur web",
      "Un système d’exploitation",
      "Un traitement de texte",
      "Un logiciel de montage photo",
    ],
    answer: 1,
    tip: "Les logiciels système gèrent les ressources matérielles et l’environnement.",
  },
  {
    question:
      "Quelles commandes permettent de lister le contenu d’un répertoire et d’afficher les fichiers cachés ?",
    options: [
      "Windows: dir /a — Linux: ls -a",
      "Windows: ls -a — Linux: dir /a",
      "Windows: type — Linux: cat",
      "Windows: findstr — Linux: grep",
    ],
    answer: 0,
    tip: "Dir /a sur Windows et ls -a sur Linux affichent tout, y compris les cachés.",
  },
  {
    question: "Quelles commandes affichent le contenu d’un fichier texte ?",
    options: [
      "Windows: type — Linux: cat",
      "Windows: dir — Linux: ls",
      "Windows: ping — Linux: traceroute",
      "Windows: grep — Linux: findstr",
    ],
    answer: 0,
    tip: "Type (Windows) et cat (Linux) affichent un fichier texte.",
  },
  {
    question: "Quelles commandes permettent de rechercher une chaîne dans un fichier texte ?",
    options: [
      "Windows: findstr — Linux: grep",
      "Windows: type — Linux: cat",
      "Windows: dir — Linux: ls",
      "Windows: ipconfig — Linux: ifconfig",
    ],
    answer: 0,
    tip: "Findstr (Windows) et grep (Linux) recherchent une chaîne dans un fichier.",
  },
];

let currentQuestion = 0;
let score = 0;
let selected = false;

const showSection = (sectionKey) => {
  Object.values(sections).forEach((section) => {
    section.classList.remove("active");
  });
  sections[sectionKey].classList.add("active");
};

const updateProgress = () => {
  const progress = ((currentQuestion + 1) / quizData.length) * 100;
  progressBar.style.width = `${progress}%`;
  progressText.textContent = `Question ${currentQuestion + 1} sur ${quizData.length}`;
};

const renderAnswers = (questionObj) => {
  answers.innerHTML = "";
  questionObj.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.textContent = option;
    button.addEventListener("click", () => handleAnswer(index));
    answers.appendChild(button);
  });
};

const loadQuestion = () => {
  selected = false;
  nextBtn.disabled = true;
  feedback.textContent = "";
  const questionObj = quizData[currentQuestion];
  questionText.textContent = questionObj.question;
  renderAnswers(questionObj);
  updateProgress();
};

const handleAnswer = (index) => {
  if (selected) return;
  selected = true;
  const questionObj = quizData[currentQuestion];
  const answerButtons = document.querySelectorAll(".answer-btn");

  answerButtons.forEach((button, btnIndex) => {
    if (btnIndex === questionObj.answer) {
      button.classList.add("correct");
    }
    if (btnIndex === index && btnIndex !== questionObj.answer) {
      button.classList.add("wrong");
    }
    button.disabled = true;
  });

  if (index === questionObj.answer) {
    score += 1;
    feedback.textContent = "Bonne réponse !";
  } else {
    feedback.textContent = `Incorrect. ${questionObj.tip}`;
  }

  nextBtn.disabled = false;
};

const showResults = () => {
  scoreText.textContent = `${score} / ${quizData.length}`;
  if (score === quizData.length) {
    resultMessage.textContent = "Excellent ! Vous maîtrisez déjà les bases du support IT.";
  } else if (score >= 3) {
    resultMessage.textContent = "Très bien ! Quelques révisions et vous serez prêts.";
  } else {
    resultMessage.textContent = "Bon début ! Continuez à pratiquer pour progresser.";
  }
  showSection("results");
};

startBtn.addEventListener("click", () => {
  showSection("quiz");
  currentQuestion = 0;
  score = 0;
  loadQuestion();
});

nextBtn.addEventListener("click", () => {
  if (currentQuestion < quizData.length - 1) {
    currentQuestion += 1;
    loadQuestion();
  } else {
    showResults();
  }
});

restartBtn.addEventListener("click", () => {
  showSection("quiz");
  currentQuestion = 0;
  score = 0;
  loadQuestion();
});

showSection("home");
