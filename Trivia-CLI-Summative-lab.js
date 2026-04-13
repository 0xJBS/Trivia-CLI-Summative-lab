/**
 * Flatburger Trivia Game
 */

const readline = require('readline');

// Questions
const triviaData = [
  {
    question: "What is the main ingredient in a Flatburger?",
    options: ["Beef", "Chicken", "Portobello", "Tofu"],
    answer: "Beef"
  },
  {
    question: "Which keyword is used to declare a block-scoped variable?",
    options: ["var", "let", "define", "global"],
    answer: "let"
  },
  {
    question: "Which method adds an element to the end of an array?",
    options: [".pop()", ".shift()", ".push()", ".concat()"],
    answer: ".push()"
  }
];

// Game state
let score = 0;
let currentQuestionIndex = 0;
let timer = null;
let timeLimit = 10;

// CLI
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Start game
function startGame() {
  console.log("\nWelcome to the Trivia Game");
  console.log("You have " + timeLimit + " seconds for each question");
  askQuestion();
}

// Ask question
function askQuestion() {
  if (currentQuestionIndex >= triviaData.length) {
    endGame();
    return;
  }

  let q = triviaData[currentQuestionIndex];

  console.log("\nQuestion " + (currentQuestionIndex + 1));
  console.log(q.question);

  for (let i = 0; i < q.options.length; i++) {
    console.log((i + 1) + ". " + q.options[i]);
  }

  // start timer
  timer = setTimeout(function() {
    console.log("\nTime is up!");
    currentQuestionIndex++;
    askQuestion();
  }, timeLimit * 1000);

  rl.question("Enter your answer: ", function(answer) {
    clearTimeout(timer);

    let index = parseInt(answer) - 1;
    let selected = q.options[index];

    if (selected && selected.toLowerCase() === q.answer.toLowerCase()) {
      console.log("Correct");
      score++;
    } else {
      console.log("Incorrect. Correct answer is " + q.answer);
    }

    currentQuestionIndex++;
    askQuestion();
  });
}

// End game
function endGame() {
  console.log("\nGame finished");
  console.log("Score: " + score + "/" + triviaData.length);
  rl.close();
}

// Start
startGame();