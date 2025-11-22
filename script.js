// Use a different storage key for scores to include course name,
// so scores for different quizzes are tracked separately.
let quizData = [
    {
      Program: "BSIT/BSCS",
      Course: "Computer Fundamentals",
      Question: [
        {
            question: "What does CPU stand for?",
            options: ["Central Processing Unit", "Computer Personal Unit", "Central Performance Unit", "Control Processing Unit"],
            answer: "Central Processing Unit"
        },
        {
            question: "Which of the following is an input device?",
            options: ["Monitor", "Keyboard", "Printer", "Speaker"],
            answer: "Keyboard"
        },
        {
            question: "What is the main function of an operating system?",
            options: ["To manage hardware and software resources", "To perform calculations", "To store data", "To connect to the internet"],
            answer: "To manage hardware and software resources"
        },
        {
            question: "Which of the following is NOT a programming language?",
            options: ["Python", "Java", "Php", "Windows"],
            answer: "Windows"
        },
        {
            question: "What does RAM stand for?",
            options: ["Random Access Memory", "Read Access Memory", "Run Access Memory", "Readily Available Memory"],
            answer: "Random Access Memory"
        }
      ]
    },
    {
        Program: "BSIT/BSCS",
        Course: "Data Structures",
        Question: [
            {
                question: "Which data structure uses LIFO (Last In First Out) principle?",
                options: ["Queue", "Stack", "Array", "Linked List"],
                answer: "Stack"
            },
            {
                question: "What is the time complexity of accessing an element in an array?",
                options: ["O(1)", "O(n)", "O(log n)", "O(n^2)"],
                answer: "O(1)"
            },
            {
                question: "Which data structure is uses FIFO (First in, First out?",
                options: ["Queue", "Stack", "Tree", "Graph"],
                // NOTE: I corrected the typo in the answer key from "Queque" to "Queue"
                answer: "Queue" 
            },
            {
                question: "Which of the following is a non-linear data structure?",
                options: ["Array", "Linked List", "Tree", "Stack"],
                answer: "Tree"
            },
            {
                question: "what is a linked list?",
                options: ["A collection of nodes", "A type of array", "A linear data structure", "A type of stack"],
                answer: "A collection of nodes"
            }
        ]
    },
    {
        Program: "BSIT/",
        Course: "Web Development",
        Question: [
            {
                question: "What does HTML stand for?",
                options: ["HyperText Markup Language", "HyperText Makeup Language", "HyperTool Markup Language", "HyperTool Makeup Language"],
                answer: "HyperText Markup Language"
            },
            {
                question: "Which of the following is a CSS framework?",
                options: ["Bootstrap", "jQuery", "React", "Angular"],
                answer: "Bootstrap"
            },
            {
                question: "What is the purpose of JavaScript in web development?",
                options: ["To style web pages", "To structure web pages", "To add interactivity to web pages", "To store data"],
                answer: "To add interactivity to web pages"
            },
            {
                question: "What is not a JavaScript library?",
                options: ["jQuery", "React", "Angular", "Django"],
                answer: "Django"
            },
            {
                question: "What does DOM stand for in web development?",
                options: ["Document Object Model", "Data Object Model", "Document Oriented Model", "Data Oriented Model"],
                answer: "Document Object Model"
            }

        ]
    },
    {
        Program: "BSIT/BSCS",
        Course: "Database Management Systems",
        Question: [
            {
                question: "What does SQL stand for?",
                options: ["Structured Query Language", "Simple Query Language", "Structured Question Language", "Simple Question Language"],
                answer: "Structured Query Language"
            },
            {
                question: "Which of the following is a type of database model?",
                options: ["Relational", "Hierarchical", "Network", "All of the above"],
                answer: "All of the above"
            },
            {
                question: "What is a primary key in a database?",
                options: ["A unique identifier for a record", "A field that can be null", "A field that stores large data", "A field that links to another table"],
                answer: "A unique identifier for a record"
            },
            {
                question: "Which SQL command is used to retrieve data from a database?",
                options: ["SELECT", "INSERT", "UPDATE", "DELETE"],
                answer: "SELECT"
            },
            {
                question: "What is normalization in database design?",
                options: ["The process of organizing data to reduce redundancy", "The process of backing up data", "The process of encrypting data", "The process of indexing data"],
                answer: "The process of organizing data to reduce redundancy"
            }
        ]
        
    },
    {
        Program: "BSIT/BSCS",
        Course: "Networking Fundamentals",
        Question: [
            {
                question: "What does IP stand for in networking?",
                options: ["Internet Protocol", "Internal Protocol", "Internet Program", "Internal Program"],
                answer: "Internet Protocol"
            },
            {
                question: "Which device is used to connect multiple devices in a network?",
                options: ["Router", "Switch", "Modem", "Firewall"],
                answer: "Switch"
            },
            {
                question: "What is the purpose of a firewall in a network?",
                options: ["To block unauthorized access", "To connect devices", "To store data", "To route traffic"],
                answer: "To block unauthorized access"
            },
            {
                question: "What does DNS stand for?",
                options: ["Domain Name System", "Data Name System", "Domain Network System", "Data Network System"],
                answer: "Domain Name System"
            },
            {
                question: "Which protocol is used for secure communication over the internet?",
                options: ["HTTP", "FTP", "HTTPS", "SMTP"],
                answer: "HTTPS"
            }
        ]
    } 
];

// Global state variables
let currentCourseIndex = -1; // -1 means no course selected, will be set when quiz starts
let currentQuestion = 0;
let score = 0;

// Fetch scores from localStorage. Scores are stored as an object where keys are course names.
const getScores = () => JSON.parse(localStorage.getItem('quizScores')) || {};
const setScores = (scores) => localStorage.setItem('quizScores', JSON.stringify(scores));

document.addEventListener('DOMContentLoaded', () => {
    loadCourseSelection();
    displayScores();
});

// Event Listeners
document.getElementById('submit-btn').addEventListener('click', checkAnswer);
document.getElementById('next-btn').addEventListener('click', nextQuestion);
document.getElementById('retake-btn').addEventListener('click', retakeQuiz);
document.getElementById('reset-btn').addEventListener('click', resetAllScores);
document.getElementById('new-quiz-btn').addEventListener('click', loadCourseSelection);
document.getElementById('back-to-courses-btn').addEventListener('click', loadCourseSelection);

function loadCourseSelection() {
    // Hide other containers and show selection
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('result-container').style.display = 'none';
    document.getElementById('course-selection-container').style.display = 'block';

    const courseListDiv = document.getElementById('course-list');
    courseListDiv.innerHTML = ''; // Clear previous buttons

    quizData.forEach((quiz, index) => {
        const button = document.createElement('button');
        button.className = 'course-btn';
        button.innerText = `${quiz.Course} (${quiz.Question.length} Questions)`;
        button.onclick = () => startQuiz(index);
        courseListDiv.appendChild(button);
    });
}

function startQuiz(index) {
    currentCourseIndex = index;
    currentQuestion = 0;
    score = 0;

    // Hide selection and show quiz
    document.getElementById('course-selection-container').style.display = 'none';
    document.getElementById('quiz-container').style.display = 'block';

    loadQuestion();
}

function loadQuestion() {
    const course = quizData[currentCourseIndex];
    const question = course.Question[currentQuestion];

    // Update the display elements
    document.getElementById('program').innerText = `Program: ${course.Program}`;
    document.getElementById('course').innerText = `Course: ${course.Course}`;
    document.getElementById('question-number').innerText = `Question ${currentQuestion + 1} of ${course.Question.length}`;
    document.getElementById('question').innerText = question.question;

    let optionsHtml = '';
    question.options.forEach((option, index) => {
        // We use a label/span structure to make the whole list item clickable
        optionsHtml += `
            <li onclick="document.getElementById('option-${index}').checked = true;">
                <input type="radio" id="option-${index}" name="option" value="${option}">
                <span style="user-select: none;">${option}</span>
            </li>
        `;
    });
    document.getElementById('options').innerHTML = optionsHtml;
    
    // Reset buttons state
    document.getElementById('submit-btn').style.display = 'block';
    document.getElementById('next-btn').style.display = 'none';
}

function checkAnswer() {
    let selectedOption = document.querySelector('input[name="option"]:checked');
    if (!selectedOption) {
        // Simple message box instead of alert()
        alert("Please select an answer before submitting.");
        return;
    }

    const course = quizData[currentCourseIndex];
    const correct = selectedOption.value === course.Question[currentQuestion].answer;

    if (correct) {
        score++;
    }

    // Disable options after checking
    document.querySelectorAll('input[name="option"]').forEach(input => input.disabled = true);

    // Provide visual feedback for correct/incorrect answer
    document.querySelectorAll('#options li').forEach(li => {
        const input = li.querySelector('input[type="radio"]');
        if (input.value === course.Question[currentQuestion].answer) {
            li.style.backgroundColor = '#d4edda'; // Green for correct answer
        } else if (input.checked) {
            li.style.backgroundColor = '#f8d7da'; // Red for incorrect selected answer
        }
    });


    document.getElementById('submit-btn').style.display = 'none';
    document.getElementById('next-btn').style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;
    const course = quizData[currentCourseIndex];

    if (currentQuestion < course.Question.length) {
        loadQuestion();
    } else {
        displayResult();
    }
}

function displayResult() {
    const course = quizData[currentCourseIndex];
    const courseName = course.Course;
    const totalQuestions = course.Question.length;
    
    // Show result container
    document.getElementById('quiz-container').style.display = 'none';
    document.getElementById('result-container').style.display = 'block';
    document.getElementById('result').innerText = `Course: ${courseName}\nYour score: ${score}/${totalQuestions}`;

    // Save score
    const allScores = getScores();
    if (!allScores[courseName]) {
        allScores[courseName] = [];
    }
    allScores[courseName].push(score);
    setScores(allScores);
    
    // Update score list
    displayScores();
}

function retakeQuiz() {
    document.getElementById('result-container').style.display = 'none';
    startQuiz(currentCourseIndex); // Simply restart the quiz for the same course
}

function displayScores() {
    const allScores = getScores();
    const scoresUl = document.getElementById('scores');
    scoresUl.innerHTML = '';
    
    let scoresHtml = '';
    
    for (const courseName in allScores) {
        scoresHtml += `<li><strong>${courseName}:</strong></li>`;
        const courseScores = allScores[courseName];
        const quizObject = quizData.find(q => q.Course === courseName);
        const totalQuestions = quizObject ? quizObject.Question.length : 'N/A'; // Get total questions for context

        courseScores.forEach((s, index) => {
            scoresHtml += `<li> &bull; Attempt ${index + 1}: ${s}/${totalQuestions}</li>`;
        });
    }

    if (scoresHtml === '') {
        scoresHtml = '<li>No scores recorded yet.</li>';
    }

    scoresUl.innerHTML = scoresHtml;
}

function resetAllScores() {
    // Removed the problematic 'confirm' dialog and replaced it with a direct action
    // and a custom alert for feedback.
    localStorage.removeItem('quizScores');
    displayScores();
    alert("All scores have been reset.");
}

// Simple alert replacement function
function alert(message) {
    const alertBox = document.createElement('div');
    alertBox.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        padding: 20px;
        background-color: #f8d7da;
        color: #721c24;
        border: 1px solid #f5c6cb;
        border-radius: 5px;
        box-shadow: 0 4px 8px rgba(0,0,0,0.2);
        z-index: 1000;
        font-weight: bold;
    `;
    alertBox.innerText = message;
    document.body.appendChild(alertBox);
    setTimeout(() => {
        document.body.removeChild(alertBox);
    }, 2500);
}