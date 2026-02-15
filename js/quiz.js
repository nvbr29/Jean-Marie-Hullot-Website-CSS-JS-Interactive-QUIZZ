const quizQuestions = [
    {
        question: "En quelle année Jean-Marie Hullot est-il décédé ?",
        answers: [
            { text: "2015", correct: false },
            { text: "2019", correct: true },
            { text: "2010", correct: false },
            { text: "2022", correct: false }
        ]
    },
    {
        question: "Quel organisme de recherche français Jean-Marie Hullot a-t-il rejoint au début de sa carrière ?",
        answers: [
            { text: "Inria", correct: false },
            { text: "CNRS", correct: true },
            { text: "CEA", correct: false },
            { text: "L'École Polytechnique", correct: false }
        ]
    },
    {
        question: "Quel langage orienté objet, influencé par Smalltalk-78, a été créé par Hullot ?",
        answers: [
            { text: "ObjC++", correct: false },
            { text: "CLOS", correct: false },
            { text: "ObjVlisp", correct: true },
            { text: "Smalltalk/NEXT", correct: false }
        ]
    },
    {
        question: "Dans quelle entreprise Hullot a-t-il développé le système de fenêtrage avancé nommé NeWS ?",
        answers: [
            { text: "Apple", correct: false },
            { text: "IBM", correct: false },
            { text: "NeXT", correct: false },
            { text: "Sun Microsystems", correct: true }
        ]
    },
    {
        question: "Son travail chez NeXT, notamment sur l'interface graphique NeXTSTEP, a posé les bases de quels systèmes d'exploitation actuels ?",
        answers: [
            { text: "Windows et Linux", correct: false },
            { text: "macOS et iOS", correct: true },
            { text: "Android et ChromeOS", correct: false },
            { text: "MS-DOS et OS/2", correct: false }
        ]
    },
    {
        question: "Parmi ces applications et services Apple, à quel développement Hullot a-t-il contribué ?",
        answers: [
            { text: "Final Cut Pro", correct: false },
            { text: "iChat et iTools", correct: true },
            { text: "GarageBand", correct: false },
            { text: "Apple Pay", correct: false }
        ]
    },
    {
        question: "Selon la page 'Biographie', quel type d'informatique Hullot a-t-il promu, en mettant l'accent sur la créativité et la simplicité ?",
        answers: [
            { text: "Une vision sécuritaire", correct: false },
            { text: "Une vision algorithmique", correct: false },
            { text: "Une vision humaniste", correct: true },
            { text: "Une vision commerciale", correct: false }
        ]
    },
    {
        question: "Laquelle de ces réalisations est directement citée dans la section 'Réalisations' de la biographie ?",
        answers: [
            { text: "Le premier iPod", correct: false },
            { text: "Le langage LISP", correct: false },
            { text: "Création d'ObjVlisp", correct: true },
            { text: "Le processeur Apple M1", correct: false }
        ]
    },
    {
        question: "En dehors de l'informatique, quel type d'initiative Hullot a-t-il cofondé avec son épouse ?",
        answers: [
            { text: "Une fondation pour l'éducation des jeunes développeurs", correct: false },
            { text: "Une fondation pour la conservation des écosystèmes naturels (Fondation IRIS)", correct: true },
            { text: "Un musée de l'histoire de l'informatique", correct: false },
            { text: "Une association d'aide aux chercheurs seniors", correct: false }
        ]
    },
    {
        question: "Quel concept ObjVlisp a-t-il mis en avant pour expérimenter la programmation orientée objet ?",
        answers: [
            { text: "Les pointeurs et les structures", correct: false },
            { text: "Un noyau minimal mettant en avant les classes et métaclasses", correct: true },
            { text: "Les interfaces à distance (remote interfaces)", correct: false },
            { text: "La compilation Juste-À-Temps (JIT)", correct: false }
        ]
    }
];


const questionNumberElement = document.getElementById("question-number");
const questionTextElement = document.getElementById("question-text");
const answerButtonsElement = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");
const finalScoreElement = document.getElementById("final-score");
const restartButton = document.getElementById("restart-btn");

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null; 

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    resultContainer.style.display = 'none';
    nextButton.style.display = 'block';
    nextButton.disabled = true;
    showQuestion();
}

function showQuestion() {
    resetState();
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const totalQuestions = quizQuestions.length;
    
    questionNumberElement.innerText = `Question ${currentQuestionIndex + 1}/${totalQuestions}`;
    questionTextElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerText = answer.text;
        button.classList.add("option-btn");
        
        if (answer.correct) {
            button.dataset.correct = "true";
        }
        
        button.addEventListener("click", selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    selectedAnswer = null;
    nextButton.disabled = true;
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;

    Array.from(answerButtonsElement.children).forEach(button => {
        button.classList.remove("selected");
        button.disabled = false; 
    });
    
    selectedAnswer = selectedButton; 
    
    selectedButton.classList.add("selected");
    
    nextButton.disabled = false;
}

function handleNextButton() {
    if (selectedAnswer) {
        const isCorrect = selectedAnswer.dataset.correct === "true";
        
        if (isCorrect) {
            score++;
        }

        Array.from(answerButtonsElement.children).forEach(button => {
            button.disabled = true; 
            button.classList.remove("selected"); 
            
            if (button.dataset.correct === "true") {
                button.classList.add("correct");
            } else if (button === selectedAnswer) {
                button.classList.add("incorrect");
            }
        });

        nextButton.disabled = true;
        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < quizQuestions.length) {
                showQuestion();
            } else {
                showResult();
            }
        }, 1000); 

    } else {
        alert("Veuillez sélectionner une réponse.");
    }
}

function showResult() {
    resetState();
    questionNumberElement.innerText = "Quiz Terminé !";
    questionTextElement.innerText = "Voici votre résultat :";
    
    finalScoreElement.innerText = `Vous avez obtenu ${score} sur ${quizQuestions.length}.`;
    
    nextButton.style.display = 'none';
    resultContainer.style.display = 'block';
}


nextButton.addEventListener("click", () => {
    handleNextButton();
});

restartButton.addEventListener("click", startQuiz);

startQuiz();