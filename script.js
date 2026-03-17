// script.js

// Datos de quizzes
const quizzes = {
    conditionals: {
        title: "Condicionales",
        questions: [
            {
                question: "¿Cuál es el condicional correcto para una situación hipotética en el presente?",
                options: ["If I have time, I will go.", "If I had time, I would go.", "If I will have time, I go.", "If I have time, I went."],
                correct: 0,
                explanation: "El first conditional se usa para situaciones reales en el futuro."
            },
            {
                question: "Completa: If it rains tomorrow, we _____ the picnic.",
                options: ["cancel", "will cancel", "would cancel", "cancelled"],
                correct: 1,
                explanation: "First conditional: If + present simple, will + infinitive."
            },
            {
                question: "If I _____ rich, I would travel the world.",
                options: ["am", "was", "were", "be"],
                correct: 2,
                explanation: "Second conditional: If + past simple, would + infinitive."
            },
            {
                question: "If I had studied harder, I _____ the exam.",
                options: ["pass", "would pass", "passed", "will pass"],
                correct: 1,
                explanation: "Third conditional: If + past perfect, would have + past participle."
            },
            {
                question: "Unless you leave now, you _____ late.",
                options: ["are", "will be", "were", "be"],
                correct: 1,
                explanation: "First conditional con unless."
            }
        ]
    },
    modals: {
        title: "Modales",
        questions: [
            {
                question: "¿Qué modal se usa para dar consejo?",
                options: ["Can", "Must", "Should", "May"],
                correct: 2,
                explanation: "Should se usa para recomendaciones."
            },
            {
                question: "You _____ smoke here. It's not allowed.",
                options: ["can", "must", "should", "may"],
                correct: 1,
                explanation: "Must not se usa para prohibiciones."
            },
            {
                question: "_____ I borrow your pen?",
                options: ["Can", "Could", "May", "Might"],
                correct: 2,
                explanation: "May se usa para pedir permiso formalmente."
            },
            {
                question: "She _____ swim when she was five.",
                options: ["can", "could", "may", "might"],
                correct: 1,
                explanation: "Could se usa para habilidades pasadas."
            },
            {
                question: "You _____ eat your vegetables to stay healthy.",
                options: ["can", "must", "should", "may"],
                correct: 1,
                explanation: "Must se usa para obligación fuerte."
            }
        ]
    },
    animals: {
        title: "Animales",
        questions: [
            {
                question: "¿Qué animal es conocido como 'king of the jungle'?",
                options: ["Lion", "Tiger", "Elephant", "Giraffe"],
                correct: 0,
                explanation: "El león es llamado el rey de la selva."
            },
            {
                question: "A baby dog is called a _____.",
                options: ["puppy", "kitten", "foal", "cub"],
                correct: 0,
                explanation: "Puppy es el nombre para un cachorro de perro."
            },
            {
                question: "Which animal can fly without wings?",
                options: ["Bat", "Bird", "Butterfly", "Bee"],
                correct: 0,
                explanation: "Los murciélagos vuelan con alas membranosas."
            },
            {
                question: "What do you call a group of lions?",
                options: ["Pride", "Herd", "Pack", "Flock"],
                correct: 0,
                explanation: "A pride of lions."
            },
            {
                question: "Which animal is known for its long neck?",
                options: ["Elephant", "Giraffe", "Zebra", "Horse"],
                correct: 1,
                explanation: "Las jirafas tienen cuellos largos."
            }
        ]
    },
    tech: {
        title: "Tecnología",
        questions: [
            {
                question: "¿Qué significa 'AI'?",
                options: ["Artificial Intelligence", "Advanced Internet", "Automated Interface", "Application Integration"],
                correct: 0,
                explanation: "AI es Inteligencia Artificial."
            },
            {
                question: "What does 'CPU' stand for?",
                options: ["Central Processing Unit", "Computer Power Unit", "Control Program Unit", "Central Program Utility"],
                correct: 0,
                explanation: "CPU es la Unidad Central de Procesamiento."
            },
            {
                question: "Which of these is a programming language?",
                options: ["HTML", "HTTP", "URL", "IP"],
                correct: 0,
                explanation: "HTML es un lenguaje de marcado para web."
            },
            {
                question: "What is 'cloud computing'?",
                options: ["Storing data on the internet", "Using a physical server", "Programming in the sky", "Wireless internet"],
                correct: 0,
                explanation: "Cloud computing permite almacenar y acceder datos en línea."
            },
            {
                question: "Which device is used to input text into a computer?",
                options: ["Monitor", "Keyboard", "Printer", "Mouse"],
                correct: 1,
                explanation: "El teclado se usa para ingresar texto."
            }
        ]
    },
    exam: {
        title: "Examen de Rango",
        questions: [
            {
                question: "¿Cuál es el mejor uso del segundo condicional?",
                options: ["Hábitos en el pasado", "Situaciones hipotéticas", "Hechos científicos", "Órdenes"],
                correct: 1,
                explanation: "El segundo condicional se usa para situaciones hipotéticas o irreales."
            },
            {
                question: "Complete: She _____ go to the party if she had time.",
                options: ["will", "would", "can", "must"],
                correct: 1,
                explanation: "would es correcto con situaciones condicionales irreales."
            },
            {
                question: "What modal gives permission?",
                options: ["Must", "Should", "May", "Have to"],
                correct: 2,
                explanation: "May es usado para pedir o dar permiso."
            },
            {
                question: "A baby cat is called a _____.",
                options: ["puppy", "kitten", "foal", "cub"],
                correct: 1,
                explanation: "Kitten es cachorro de gato."
            },
            {
                question: "What does CPU stand for?",
                options: ["Central Processing Unit", "Computer Power Unit", "Control Program Unit", "Central Program Utility"],
                correct: 0,
                explanation: "CPU es Unidad Central de Procesamiento."
            }
        ]
    }
};

// Variables globales para quiz
let currentQuiz = null;
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 300; // 5 minutos
let timerInterval;
let streak = 0; // Racha de respuestas correctas
let correctCount = 0; // Número de respuestas correctas
let examUnlocked = false; // Estado del examen disponible

function checkExamEligibility(progress) {
    const requiredModules = ['conditionals', 'modals', 'animals', 'tech'];
    examUnlocked = requiredModules.every(module => (progress[module] || 0) >= 80);

    const examBtn = document.getElementById('exam-start-btn');
    const examInfo = document.getElementById('exam-info');
    if (examBtn && examInfo) {
        if (examUnlocked) {
            examBtn.disabled = false;
            examInfo.textContent = '¡Listo! Todos los módulos con 80% o más. Presenta el examen para subir de rango.';
        } else {
            examBtn.disabled = true;
            examInfo.textContent = 'Completa al menos 80% en cada módulo para desbloquear el examen.';
        }
    }
}

// Funciones básicas para dashboard
function loadProgress() {
    const progress = JSON.parse(localStorage.getItem('progress') || '{}');
    const points = parseInt(localStorage.getItem('points') || '0');
    const rank = getRank(points);

    document.getElementById('user-points').textContent = `Puntos: ${points}`;
    document.getElementById('user-rank').textContent = `Rango: ${rank}`;

    // Actualizar barras de progreso
    const modules = ['conditionals', 'modals', 'animals', 'tech'];
    let totalProgress = 0;
    let completedModules = 0;
    modules.forEach(module => {
        const moduleProgress = progress[module] || 0;
        const elem = document.getElementById(`${module}-progress`);
        if (elem) {
            elem.style.width = `${moduleProgress}%`;
            elem.textContent = `${moduleProgress}%`;
        }
        totalProgress += moduleProgress;
        if (moduleProgress >= 100) completedModules++;
    });
    const overall = totalProgress / modules.length;
    const overallElem = document.getElementById('overall-progress');
    if (overallElem) {
        overallElem.style.width = `${overall}%`;
        overallElem.textContent = `${Math.round(overall)}%`;
    }

    checkExamEligibility(progress);

    // Actualizar perfil
    document.getElementById('profile-rank').textContent = rank;
    document.getElementById('profile-points').textContent = points;
    document.getElementById('profile-modules').textContent = completedModules;

    loadAchievements();
}

function getRank(points) {
    const achievements = JSON.parse(localStorage.getItem('achievements') || '[]');
    if (achievements.includes('Examen de Rango superado')) {
        return 'Elite Scholar';
    }
    if (points < 500) return 'Beginner Learner';
    if (points < 1500) return 'Intermediate Challenger';
    if (points < 3000) return 'Advanced Competitor';
    return 'Expert Master';
}

function loadAchievements() {
    const achievements = JSON.parse(localStorage.getItem('achievements') || '[]');
    const list = document.getElementById('achievements-list');
    if (list) {
        list.innerHTML = '';
        achievements.forEach(ach => {
            const div = document.createElement('div');
            div.className = 'achievement';
            div.textContent = ach;
            list.appendChild(div);
        });
    }
}

function startQuiz(module) {
    if (module === 'exam' && !examUnlocked) {
        alert('No puedes iniciar el examen aun. Completa primero el mínimo del 80% en cada módulo.');
        return;
    }
    window.location.href = `quiz.html?module=${module}`;
}

function showProfile() {
    document.getElementById('progress').style.display = 'none';
    document.getElementById('modules').style.display = 'none';
    document.getElementById('achievements').style.display = 'none';
    document.getElementById('profile').style.display = 'block';
}

function showSection(sectionId) {
    const sections = ['progress', 'modules', 'achievements', 'profile'];
    sections.forEach(id => {
        document.getElementById(id).style.display = id === sectionId ? 'block' : 'none';
    });
}

// Inicializar si estamos en index.html
if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
    loadProgress();
    showSection('modules'); // Mostrar módulos por defecto
}

// Funciones para quiz
function initQuiz() {
    const urlParams = new URLSearchParams(window.location.search);
    const module = urlParams.get('module');
    currentQuiz = quizzes[module];
    if (!currentQuiz) {
        alert('Módulo no encontrado');
        return;
    }
    document.getElementById('quiz-title').textContent = currentQuiz.title;
    currentQuestionIndex = 0;
    score = 0;
    streak = 0;
    correctCount = 0;
    startTimer();
    showQuestion();
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        document.getElementById('timer').textContent = `Tiempo: ${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        if (timeLeft <= 0) {
            endQuiz();
        }
    }, 1000);
}

function showQuestion() {
    if (currentQuestionIndex >= currentQuiz.questions.length) {
        endQuiz();
        return;
    }
    const question = currentQuiz.questions[currentQuestionIndex];
    document.getElementById('question').textContent = question.question;
    const optionsDiv = document.getElementById('options');
    optionsDiv.innerHTML = '';
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.textContent = option;
        btn.onclick = () => selectAnswer(index);
        optionsDiv.appendChild(btn);
    });
    document.getElementById('next-btn').style.display = 'none';
    document.getElementById('feedback').style.display = 'none';

    // permite solo una selección por pregunta
    optionsDiv.querySelectorAll('button').forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('selected', 'disabled-option');
    });
}

function selectAnswer(selectedIndex) {
    const question = currentQuiz.questions[currentQuestionIndex];
    const optionsBtns = document.getElementById('options').querySelectorAll('button');

    optionsBtns.forEach((btn, index) => {
        btn.disabled = true;
        if (index === selectedIndex) {
            btn.classList.add('selected');
        } else {
            btn.classList.add('disabled-option');
        }
    });

    const feedback = document.getElementById('feedback');
    let pointsEarned = 0;
    if (selectedIndex === question.correct) {
        correctCount++;
        streak++;
        pointsEarned = 10 + (streak > 1 ? streak * 2 : 0); // Bonus por racha
        score += pointsEarned;
        feedback.textContent = `¡Correcto! +${pointsEarned} puntos. Racha: ${streak}. ${question.explanation}`;
        feedback.style.color = 'green';
    } else {
        streak = 0;
        feedback.textContent = `Incorrecto. Racha terminada. ${question.explanation}`;
        feedback.style.color = 'red';
    }
    feedback.style.display = 'block';
    document.getElementById('next-btn').style.display = 'block';
    document.getElementById('next-btn').onclick = nextQuestion;
}

function nextQuestion() {
    currentQuestionIndex++;
    showQuestion();
}

function endQuiz() {
    clearInterval(timerInterval);
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('results').style.display = 'block';
    document.getElementById('score').textContent = `Puntuación: ${score} puntos (${correctCount}/${currentQuiz.questions.length} correctas)`;

    // Guardar progreso
    const urlParams = new URLSearchParams(window.location.search);
    const module = urlParams.get('module');
    const progress = JSON.parse(localStorage.getItem('progress') || '{}');
    // Calcular progreso basado en respuestas correctas, no puntos exactos
    const moduleProgress = Math.min(100, (correctCount / currentQuiz.questions.length) * 100);
    progress[module] = moduleProgress;

    if (module === 'exam') {
        const examPassed = (correctCount / currentQuiz.questions.length) >= 0.8;
        if (examPassed) {
            const examAchievements = JSON.parse(localStorage.getItem('achievements') || '[]');
            if (!examAchievements.includes('Examen de Rango superado')) {
                examAchievements.push('Examen de Rango superado');
                localStorage.setItem('achievements', JSON.stringify(examAchievements));
            }
            const basePoints = parseInt(localStorage.getItem('points') || '0');
            const bonus = 200;
            localStorage.setItem('points', (basePoints + bonus).toString());
            alert('¡Felicitaciones! Examen aprobado. Has recibido bonus de 200 puntos y aumentaste tu rango.');
            progress[module] = 100; // examen completado
        } else {
            alert('Aún no alcanzas el puntaje requerido para aprobar el examen. Intenta de nuevo.');
            progress[module] = moduleProgress;
        }
        // actualizar el rank de inmediato en la próxima carga de dashboard
    }

    localStorage.setItem('progress', JSON.stringify(progress));

    const points = parseInt(localStorage.getItem('points') || '0') + (module !== 'exam' ? score : 0);
    localStorage.setItem('points', points.toString());

    // Logros básicos
    const achievements = JSON.parse(localStorage.getItem('achievements') || '[]');
    if (score === currentQuiz.questions.length * 10 && !achievements.includes('Perfect Score')) {
        achievements.push('Perfect Score');
    }
    localStorage.setItem('achievements', JSON.stringify(achievements));
}

// Inicializar quiz si estamos en quiz.html
if (window.location.pathname.endsWith('quiz.html')) {
    initQuiz();
}