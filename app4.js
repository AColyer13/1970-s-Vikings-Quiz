const quizData = [
  {
    question: "Which Vikings player intercepted Roger Staubach twice in the 1973 NFC Championship game?",
    options: ["Nate Wright", "Jeff Wright", "Paul Krause", "Bobby Bryant"],
    answer: 3
  },
  {
    question: "In the 1975 divisional playoff loss to Dallas, what controversial play ended the Vikings' season?",
    options: ["The Hail Mary to Drew Pearson", "Blocked field goal returned for TD", "Missed extra point in OT", "Fumbled kickoff return"],
    answer: 0
  },
  {
    question: "Which Vikings linebacker led the team in tackles during the 1976 season and was known for his cerebral play?",
    options: ["Jeff Siemon", "Matt Blair", "Roy Winston", "Fred McNeill"],
    answer: 0
  },
  {
    question: "What was the final score of Super Bowl IX against the Pittsburgh Steelers?",
    options: ["16–6", "21–7", "14–6", "24–10"],
    answer: 0
  },
  {
    question: "Which Vikings offensive lineman was a 5-time Pro Bowler in the 1970s and anchored the left side?",
    options: ["Ed White", "Ron Yary", "Mick Tingelhoff", "Steve Riley"],
    answer: 1
  },
  {
    question: "During the 1971 season, which Vikings kicker set an NFL record with 33 field goals made?",
    options: ["Fred Cox", "Jan Stenerud", "Garo Yepremian", "Jim Turner"],
    answer: 0
  },
  {
    question: "In the 1973 season, which Vikings running back rushed for over 1,000 yards for the first time in his career?",
    options: ["Chuck Foreman", "Bill Brown", "Dave Osborn", "Oscar Reed"],
    answer: 2
  },
  {
    question: "Which Vikings defender recovered a fumble for a touchdown in Super Bowl VIII?",
    options: ["Wally Hilgenberg", "Jim Marshall", "Carl Eller", "Alan Page"],
    answer: 2
  },
  {
    question: "What was unique about the Vikings' defense in the 1970 season regarding points allowed?",
    options: ["Fewest points allowed in NFL history for a 14-game season", "Most safeties recorded in a season", "No rushing touchdowns allowed", "Shutouts in half their games"],
    answer: 0
  },
  {
    question: "Which Vikings quarterback set a franchise single-game passing yardage record in 1979 with 466 yards?",
    options: ["Fran Tarkenton", "Tommy Kramer", "Bob Lee", "Gary Cuozzo"],
    answer: 1
  }
];


const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const nextButton = document.getElementById("next-button");
const quizContainer = document.getElementById("quiz-container");
const scoreContainer = document.getElementById("score-container");
const scoreDisplay = document.getElementById("score-display");
const restartButton = document.getElementById("restart-button");
const startContainer = document.getElementById("start-container");
const startButton = document.getElementById("start-button");
const progressBar = document.getElementById("progress-bar");


let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let correctAnswer;

// ==============================
// Load Start Page
// ==============================
startButton.onclick = () => {
  shuffle(quizData); // Shuffle questions before starting
  currentQuestionIndex = 0;
  score = 0;
  startContainer.classList.add("hidden");
  quizContainer.classList.remove("hidden");
  loadQuestion();
};

// Hide quiz on load, show start page
quizContainer.classList.add("hidden");
scoreContainer.classList.add("hidden");
startContainer.classList.remove("hidden");

function updateProgressBar() {
  const percent = ((currentQuestionIndex) / quizData.length) * 100;
  progressBar.style.width = `${percent}%`;
}

// ==============================
// Load a Question
// ==============================
function loadQuestion() {
  const { question, options, answer } = quizData[currentQuestionIndex];
  questionContainer.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}: ${question}`;
  optionsContainer.innerHTML = "";
  correctAnswer = answer;

  updateProgressBar(); // <-- Add this line
  
  // Render choices
  options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.onclick = () => selectOption(index);
    optionsContainer.appendChild(btn);
  });

  nextButton.classList.add("hidden"); // Hide "Next" until answered
  answered = false; 
}

// ==============================
// Handles Answer Selection
// ==============================

function selectOption(selected) {
 if (answered) return; // Prevent multiple scoring
  answered = true;

  Array.from(optionsContainer.children).forEach((btn, i) => {
    if (i === correctAnswer) {
      btn.disabled = false; // Correct answer stays enabled
      btn.classList.add("correct"); // Highlight correct
    } else {
      btn.disabled = true; // Disable all other options
      btn.classList.remove("correct");
      // Highlight selected incorrect answer
      if (i === selected && selected !== correctAnswer) {
        btn.classList.add("incorrect");
      } else {
        btn.classList.remove("incorrect");
      }
    }
  });

  // Update score if correct
  if (selected === correctAnswer) score++;
  nextButton.classList.remove("hidden"); // Show "Next" button
}


// ==============================
// Move to Next Question or Show Score
// ==============================
nextButton.onclick = () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < quizData.length) {
    loadQuestion(); // Load next question
  } else {
    showScore(); // Show final score
  }
};

// ==============================
// Display Final Score
// ==============================
function showScore() {
  quizContainer.classList.add("hidden"); // Hide quiz container
  scoreContainer.classList.remove("hidden"); // Show score container
  scoreDisplay.textContent = `You scored ${score} out of ${quizData.length}`;
  progressBar.style.width = `100%`; // Fill bar at end
}

// ==============================
// Restart Quiz
// ==============================
restartButton.onclick = () => {
  currentQuestionIndex = 0;
  score = 0;
  scoreContainer.classList.add("hidden"); // Hide score container
  quizContainer.classList.remove("hidden"); // Show quiz container
  loadQuestion(); // Restart quiz
};


// ==============================
// Question Shuffler
// ==============================
function shuffle(array) {
  array.sort(() => Math.random() - 0.5);
}

// ==============================
// Start Quiz
// ==============================

loadQuestion();
