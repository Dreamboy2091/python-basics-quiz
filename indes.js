const pythonQuestionBanks = {
    basics: [
        {
            question: "Which of the following is a valid variable name in Python?",
            options: ["1variable", "variable_1", "variable-1", "var 1"],
            answer: "variable_1"
        },
        {
            question: "What is the output of print(2 ** 3)?",
            options: ["6", "8", "9", "23"],
            answer: "8"
        },
        {
            question: "Which keyword is used to create a function in Python?",
            options: ["func", "define", "def", "function"],
            answer: "def"
        },
        {
            question: "What is the correct way to create a list in Python?",
            options: ["{1,2,3}", "[1,2,3]", "(1,2,3)", "<1,2,3>"],
            answer: "[1,2,3]"
        },
        {
            question: "How do you start a comment in Python?",
            options: ["//", "#", "/*", "--"],
            answer: "#"
        },
        {
            question: "Which data type is mutable in Python?",
            options: ["Tuple", "String", "List", "Integer"],
            answer: "List"
        },
        {
            question: "What does the 'len()' function do?",
            options: ["Returns the length of an object", "Converts to lowercase", "Rounds a number", "Returns the largest item"],
            answer: "Returns the length of an object"
        },
        {
            question: "Which operator is used for exponentiation in Python?",
            options: ["^", "**", "^^", "//"],
            answer: "**"
        },
        {
            question: "How do you create a dictionary in Python?",
            options: ["{key: value}", "[key: value]", "(key: value)", "<key: value>"],
            answer: "{key: value}"
        },
        {
            question: "What is the output of 'hello'[1:4]?",
            options: ["hel", "ell", "llo", "hell"],
            answer: "ell"
        }
    ],
    
    functions: [
        {
            question: "What is the default return value of a function without a return statement?",
            options: ["0", "None", "False", "Empty string"],
            answer: "None"
        },
        {
            question: "Which keyword is used to define an anonymous function?",
            options: ["lambda", "def", "function", "anon"],
            answer: "lambda"
        },
        {
            question: "What does the *args parameter allow in a function?",
            options: ["Multiple keyword arguments", "Variable number of arguments", "Only integer arguments", "Arguments with default values"],
            answer: "Variable number of arguments"
        },
        {
            question: "How do you specify a default parameter value?",
            options: ["param=value", "param:value", "default param value", "param value=default"],
            answer: "param=value"
        },
        {
            question: "What is a docstring used for?",
            options: ["Documenting functions", "Creating strings", "Debugging code", "Importing modules"],
            answer: "Documenting functions"
        }
    ],
    
    dataStructures: [
        {
            question: "Which method is used to add an element to a list?",
            options: ["append()", "add()", "insert()", "push()"],
            answer: "append()"
        },
        {
            question: "How do you access a dictionary value?",
            options: ["dict[key]", "dict.key", "dict.value(key)", "dict.get(key)"],
            answer: "dict[key]"
        },
        {
            question: "What is the result of 10 // 3?",
            options: ["3.33", "3", "4", "3.0"],
            answer: "3"
        },
        {
            question: "Which of these is NOT a Python built-in data type?",
            options: ["list", "tuple", "array", "dictionary"],
            answer: "array"
        },
        {
            question: "What does the 'range()' function return?",
            options: ["A list", "A tuple", "A range object", "A generator"],
            answer: "A range object"
        }
    ],
    
    oop: [
        {
            question: "Which keyword is used to create a class in Python?",
            options: ["class", "def", "struct", "object"],
            answer: "class"
        },
        {
            question: "What is the constructor method in a Python class?",
            options: ["__init__", "__construct__", "__new__", "__start__"],
            answer: "__init__"
        },
        {
            question: "How do you create inheritance in Python?",
            options: ["class Child(Parent)", "class Child extends Parent", "class Child : Parent", "class Child inherits Parent"],
            answer: "class Child(Parent)"
        },
        {
            question: "What does 'self' represent in a class method?",
            options: ["The class itself", "The current instance", "The parent class", "A static reference"],
            answer: "The current instance"
        },
        {
            question: "Which method is called when an object is printed?",
            options: ["__str__", "__print__", "__repr__", "__display__"],
            answer: "__str__"
        }
    ],
    
    advanced: [
        {
            question: "What is the output of bool('False')?",
            options: ["False", "True", "Error", "None"],
            answer: "True"
        },
        {
            question: "Which keyword is used to handle exceptions in Python?",
            options: ["catch", "except", "throw", "error"],
            answer: "except"
        },
        {
            question: "What does the 'strip()' method do?",
            options: ["Removes leading and trailing whitespace", "Splits a string", "Converts to uppercase", "Replaces characters"],
            answer: "Removes leading and trailing whitespace"
        },
        {
            question: "Which module is used for mathematical operations?",
            options: ["math", "calc", "numpy", "calculation"],
            answer: "math"
        },
        {
            question: "What is the result of 'abc' * 2?",
            options: ["abcabc", "abc2", "aabbcc", "Error"],
            answer: "abcabc"
        },
        {
            question: "How do you check if a key exists in a dictionary?",
            options: ["key in dict", "dict.has_key(key)", "dict.exists(key)", "key.exists(dict)"],
            answer: "key in dict"
        },
        {
            question: "What does the 'pass' statement do?",
            options: ["Skips the current iteration", "Exits the loop", "Does nothing", "Raises an exception"],
            answer: "Does nothing"
        },
        {
            question: "Which method is used to get the keys of a dictionary?",
            options: ["keys()", "get_keys()", "items()", "all_keys()"],
            answer: "keys()"
        },
        {
            question: "What is the output of round(3.14159, 2)?",
            options: ["3.14", "3.15", "3.1", "3.141"],
            answer: "3.14"
        },
        {
            question: "Which operator is used for floor division?",
            options: ["/", "//", "%", "**"],
            answer: "//"
        }
    ],
    
    modules: [
        {
            question: "How do you import a module in Python?",
            options: ["import module", "include module", "require module", "using module"],
            answer: "import module"
        },
        {
            question: "Which of these is used to create a virtual environment?",
            options: ["venv", "virtualenv", "pipenv", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "What does the 'join()' method do?",
            options: ["Combines strings in a list", "Splits a string", "Adds elements to a list", "Merges dictionaries"],
            answer: "Combines strings in a list"
        },
        {
            question: "Which of these is a correct way to import a module?",
            options: ["import module", "from module import *", "import module as m", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "How do you install a package using pip?",
            options: ["pip install package", "pip get package", "python install package", "install package"],
            answer: "pip install package"
        }
    ],
    
    fileHandling: [
        {
            question: "How do you open a file for reading in Python?",
            options: ["open('file.txt', 'r')", "open('file.txt', 'read')", "open('file.txt')", "read('file.txt')"],
            answer: "open('file.txt', 'r')"
        },
        {
            question: "Which method is used to read the entire file content?",
            options: ["read()", "readall()", "readfile()", "get()"],
            answer: "read()"
        },
        {
            question: "What is the correct way to ensure a file is closed?",
            options: ["Using with statement", "Calling close() manually", "Both A and B", "Files close automatically"],
            answer: "Both A and B"
        },
        {
            question: "Which mode opens a file for writing and creates it if it doesn't exist?",
            options: ["'w'", "'r'", "'a'", "'x'"],
            answer: "'w'"
        }
    ],
    
    libraries: [
        {
            question: "Which library is used for data analysis in Python?",
            options: ["pandas", "numpy", "matplotlib", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "What is NumPy primarily used for?",
            options: ["Numerical computing", "Web development", "Game development", "Mobile apps"],
            answer: "Numerical computing"
        },
        {
            question: "Which library is used for web scraping?",
            options: ["BeautifulSoup", "requests", "scrapy", "All of the above"],
            answer: "All of the above"
        },
        {
            question: "What is Django used for?",
            options: ["Web development", "Data science", "Machine learning", "Game development"],
            answer: "Web development"
        }
    ]
};

let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let usedQuestions = new Set(); 


const homeSection = document.getElementById('home');
const quizSection = document.getElementById('quiz');
const resultSection = document.getElementById('result');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const answerButtons = document.getElementById('answer-buttons');
const scoreElement = document.getElementById('score');
const currentQuestionElement = document.getElementById('current-question');
const totalQuestionsElement = document.getElementById('total-questions');
const progressBar = document.getElementById('progress-bar');
const scoreMessage = document.getElementById('score-message');


const loadingElement = document.createElement('div');
loadingElement.id = 'loading';
loadingElement.innerHTML = `
    <div class="loading-spinner"></div>
    <p>Preparing your Python quiz...</p>
`;
loadingElement.style.textAlign = 'center';
loadingElement.style.padding = '40px';

const loadingStyles = document.createElement('style');
loadingStyles.textContent = `
    .loading-spinner {
        border: 4px solid #f3f3f3;
        border-top: 4px solid #2a5298;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        animation: spin 1s linear infinite;
        margin: 0 auto 20px auto;
    }
    
    @keyframes spin {
        0% { transform: rotate(0deg); }
        100% { transform: rotate(360deg); }
    }
`;
document.head.appendChild(loadingStyles);


function getRandomQuestions() {
    const allQuestions = [];
    
    for (const category in pythonQuestionBanks) {
        allQuestions.push(...pythonQuestionBanks[category]);
    }
    const availableQuestions = allQuestions.filter(q => !usedQuestions.has(q.question));
    

    if (availableQuestions.length < 30) {
        usedQuestions.clear();
        return shuffleArray(allQuestions).slice(0, 30);
    }
    const selectedQuestions = shuffleArray(availableQuestions).slice(0, 30);
    

    selectedQuestions.forEach(q => usedQuestions.add(q.question));
    
    return selectedQuestions;
}


function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}


function showLoading() {
    quizSection.appendChild(loadingElement);
    return new Promise(resolve => setTimeout(resolve, 800)); 
}


async function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    
    homeSection.style.display = 'none';
    quizSection.style.display = 'block';
    resultSection.style.display = 'none';
    
    await showLoading();
    
    questions = getRandomQuestions();
    loadingElement.remove();
    
    if (questions.length > 0) {
        showQuestion();
    } else {
        questionText.textContent = "No questions available. Please try again.";
    }
}

function showQuestion() {
    resetState();
    
    const currentQuestion = questions[currentQuestionIndex];
    currentQuestionElement.textContent = currentQuestionIndex + 1;
    totalQuestionsElement.textContent = questions.length;
    

    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;
    
    questionText.textContent = currentQuestion.question;
    
    currentQuestion.options.forEach((option, index) => {
        const button = answerButtons.children[index];
        button.textContent = option;
        button.classList.remove('correct', 'wrong');
        button.disabled = false;
        button.addEventListener('click', () => selectAnswer(option, button));
    });
    
    nextBtn.style.display = 'none';
}

function resetState() {
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
    
    for (let i = 0; i < 4; i++) {
        const button = document.createElement('button');
        button.classList.add('answer-btn');
        answerButtons.appendChild(button);
    }
}

function selectAnswer(selectedOption, button) {
    const correctAnswer = questions[currentQuestionIndex].answer;
    const isCorrect = selectedOption === correctAnswer;
    

    Array.from(answerButtons.children).forEach(btn => {
        btn.disabled = true;
    });
    

    Array.from(answerButtons.children).forEach(btn => {
        if (btn.textContent === correctAnswer) {
            btn.classList.add('correct');
        } else if (btn === button && !isCorrect) {
            btn.classList.add('wrong');
        }
    });
if (isCorrect) {
        score++;
    }
    

    userAnswers.push({
        question: questions[currentQuestionIndex].question,
        userAnswer: selectedOption,
        correctAnswer: correctAnswer,
        isCorrect: isCorrect
    });
    
    nextBtn.style.display = 'block';
}


function showNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}


function showResults() {
    quizSection.style.display = 'none';
    resultSection.style.display = 'block';
    scoreElement.textContent = score;
    

    progressBar.style.width = '100%';
    
    const percentage = (score / questions.length) * 100;
    let message = '';
    let emoji = '';
    
    if (percentage >= 90) {
        message = 'Python Master! 🐍✨';
        emoji = '🎯';
    } else if (percentage >= 70) {
        message = 'Great job! Solid Python skills!';
        emoji = '👍';
    } else if (percentage >= 50) {
        message = 'Good progress! Keep practicing!';
        emoji = '📚';
    } else {
        message = 'Keep learning! You\'ll get better!';
        emoji = '💪';
    }
    
    scoreMessage.innerHTML = `${message} ${emoji}<br><small>You got ${score} out of ${questions.length} questions correct</small>`;
}


startBtn.addEventListener('click', initQuiz);
nextBtn.addEventListener('click', showNextQuestion);
restartBtn.addEventListener('click', initQuiz);


document.addEventListener('DOMContentLoaded', function() {
    console.log('Python Quiz loaded with', Object.values(pythonQuestionBanks).flat().length, 'total questions');
});