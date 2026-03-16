// Array of questions and answers
const questions = [
    {
        question: "1. Which of the following languages is an interpreted language?",
        options: ["C++", "Python", "C", "Java"],
        correctAnswer: 1
    },
    {
        question: "2. Which of the following is not a programming language?",
        options: ["Python", "Java", "C", "HTML"],
        correctAnswer: 3
    },
    {
        question: "3. Which of the following is used to style web pages?",
        options: ["HTML", "CSS", "Javascript", "SQL"],
        correctAnswer: 1
    },

    {
        question: "4. Which HTML tag is used to define an internal style sheet?",
        options: ["<Script>", "<Style>", "<Link>", "<Css>"],
        correctAnswer: 1
    },
    {
        question: "5. What does HTTP stand for?",
        options: ["HyperText Transfer Protocol", "Hyper Transfer Text Protocol", "Hyper Text Technology Protocol"," High Text Transmission Protocol"],
        correctAnswer: 0
    },
    {
        question: "6. What does DBMS stand for?",
        options: ["Data Base Management System", "Data Bank Management System", " Digital Base Management System", "Data Backup Management System"],
        correctAnswer: 0
    },

    {
        question: "7. What does HTML stand for?",
        options: ["Hyper Transfer Markup Language", "HighText Machine Language", "HyperText Modeling Language", "HyperText Markup Language"],
        correctAnswer: 3
    },

    {
        question: "8.  What does CSS stand for?",
        options: ["Creative Style Sheets", "Computer Style Sheets", "Cascading Style Sheets", "Centralized Style Sheets"],
        correctAnswer: 2
    },
    {
        question: "9.  In which year was Python developed?",
        options: ["1987", "1991", "1952", "1953"],
        correctAnswer: 1
    },
    {
        question: "10. Who developed the C programming language?",
        options: ["Bjarne Stroustrup", "Ken Thompson", " Dennis Ritchie", "James Gosling"],
        correctAnswer: 2
    }




];

let currentQuestionIndex = 0;
let score = 0;

// Function to load the current question
function loadQuestion() {
    const question = questions[currentQuestionIndex];
    document.getElementById("question").innerText = question.question;
    const answerButtons = document.querySelectorAll(".answer-btn");
    answerButtons.forEach((button, index) => {
        button.innerText = question.options[index];
        button.disabled = false;
    });
    document.getElementById("next-button").disabled = true;
}

// Function to check the selected answer
function checkAnswer(selectedIndex) {
    const question = questions[currentQuestionIndex];
    if (selectedIndex === question.correctAnswer) {
        score++;
        alert(" Correct Answer ");
        
    }
    else {
        alert(" Wrong Answer The correct answer was : " + question.options[question.correctAnswer]);
    }

    // Disable all buttons after answer
    const answerButtons = document.querySelectorAll(".answer-btn");
    answerButtons.forEach(button => {
        button.disabled = true;
    });

    // Enable the next button
    document.getElementById("next-button").disabled = false;

    // Update score
    document.getElementById("score").innerText = score;
}

// Function to move to the next question
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        alert("Quiz Completed! Your final score is : " + score,"/10");
        document.getElementById("quiz").innerHTML = "<h2>Quiz Completed! Your final score is: " + score +"/10","</h2>";
    }
}

// Initialize the first question
loadQuestion();