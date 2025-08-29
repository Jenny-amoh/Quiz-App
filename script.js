const quizData = [
  {
    question: "In Javascript, how do you create a function?",

    answers: ["create function myFunction()", 
        "def function myFunction()", 
        "func myFunction()",
        "function myFunction()"],

    correctAnswer: 3
  },
  {
    question: "What is the largest ocean in the world?",
    answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: 3
  },
  // Add more quiz questions and answers here
];

const programmingQuestions = [
  {
    question: "What is the output of the following code: `console.log(typeof null);`?",
    answers: [
      {text: "object", correct: true},
      {text: "null", correct: false},
      {text: "undefined", correct: false},
      {text: "number", correct: false}
    ],
   // correctAnswer: 0 // "object"
  },
  {
    question: "What is the difference between `var` and `let` in JavaScript?",
    answers: [
      {text: "There is no difference, they are the same", correct: false},
      {text: "`var` is function-scoped, `let` is block-scoped", correct: true},
      {text: "`var` is global-scoped, `let` is function-scoped", correct: false},
      {text: "`var` is block-scoped, `let` is global-scoped", correct: false}   
    ],
    //correctAnswer: 1 // "`var` is function-scoped, `let` is block-scoped"
  },
  {
    question: "What is the purpose of the `this` keyword in JavaScript?",
    answers: [
      {text: "To refer to the current function", correct: false},
      {text: "To refer to the global object", correct: false},
      {text: "To refer to the current object", correct: true},
      {text: "To refer to the parent object", correct: false}    
    ],
    //correctAnswer: 2 // "To refer to the current object"
  },
  {
    question: "What is the output of the following code: `console.log(1 + '2' + '3');`?",
    answers: [
      {text: "6", correct: false},
      {text: "123", correct: true},
      {text: "12", correct: false},
      {text: "13", correct: false}    
    ],
    //correctAnswer: 1 // "123"
  },
  {
    question: "What is the purpose of the `reduce()` method in JavaScript?",
    answers: [
      {text: "To filter an array", correct: false},
      {text: "To transform an array", correct: false},
      {text: "To iterate over an array", correct: false},
      {text: "To accumulate a value from an array", correct: true}     
    ],
    //correctAnswer: 3 // "To accumulate a value from an array"
  }
];

const startQuizButton = document.getElementsByClassName('startQuiz')[0];
startQuizButton.addEventListener('click', displayQuestion);

const Qtn = document.getElementsByClassName('question')[0];
const optionList = document.getElementsByClassName('optionList')[0];
const nextBtn = document.getElementsByClassName('button')[0];

let qtnIndex = 0;
let score =0;

// 2. Display the quiz questions and options
function displayQuestion() {
    const qtnContainer = document.getElementsByClassName('secondContainer')[0];
    const landingPage = document.getElementsByClassName('firstContainer')[0];

   landingPage.style.display = "none"; 
   qtnContainer.style.display = "block";

   //Replacing the html qtn with the object qtn
   let currentQuestion = programmingQuestions[qtnIndex]; 
    let qtnNo = qtnIndex + 1;
    Qtn.innerHTML = qtnNo + ". " + currentQuestion.question;

    // Clear the existing options
    optionList.innerHTML = '';    

    currentQuestion.answers.forEach(answer =>{
        const button = document.createElement('button');
        button.classList.add('options');
        button.setAttribute('readonly', true);
        button.textContent = answer.text;
        optionList.appendChild(button);

        if (answer.correct){
            button.dataset.correct = answer.correct
        }
        button.addEventListener('click', handleOptionClick)
    })
}

// 6. Add additional features (optional)
function saveHighScore() {
  // Save the high score to local storage
}
function resetQuiz() {
    qtnIndex = 0;
    score = 0;
    nextBtn.innerHTML = "Next";
    displayQuestion();
}

const quizNavigation = document.getElementsByClassName('quizNavigation')[0];

// 3. Handle user input and answer selection
function handleOptionClick(e) {
  const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === 'true';
    if(isCorrect){
        selectedBtn.classList.add('correct');
        score++;
    } else{
        selectedBtn.classList.add('inCorrect');
    }
    Array.from(optionList.children).forEach(button =>{
        if(button.dataset.correct === 'true'){
            button.classList.add('correct');
        }
        button.disabled = true;
    });
    quizNavigation.style.display = "flex";
}

quizNavigation.addEventListener('click', () =>{
    if(qtnIndex < programmingQuestions.length){
        moveToNextQuestion()
    }else {
        resetQuiz()
    }
});

// 4. Manage the quiz flow and navigation
function moveToNextQuestion() {
    qtnIndex++
    if(qtnIndex < programmingQuestions.length){
        displayQuestion();
    }else{
        showFinalScore()
    }
  
}

// 5. Implement game completion and final score display
function showFinalScore() {
  resetState();
  Qtn.innerHTML = `You Scored ${score} out of ${programmingQuestions.length}!`;
  nextBtn.innerHTML = "Play Again"
}

