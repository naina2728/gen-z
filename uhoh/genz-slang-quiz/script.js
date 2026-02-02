// Quiz Questions Data
const questions = [
    {
        slang: "RIZZ",
        unit: 1,
        correct: 0,
        options: [
            "Charisma / Charm",
            "Respect / Power",
            "Money / Wealth",
            "A type of cheese"
        ]
    },
    {
        slang: "NO CAP",
        unit: 1,
        correct: 1,
        options: [
            "No hats allowed",
            "No lie / For real",
            "No limits",
            "No problem"
        ]
    },
    {
        slang: "SLAY",
        unit: 1,
        correct: 2,
        options: [
            "To defeat someone",
            "To sleep all day",
            "To do something exceptionally well",
            "To be very tired"
        ]
    },
    {
        slang: "BUSSIN",
        unit: 2,
        correct: 0,
        options: [
            "Really good / Delicious",
            "Taking the bus",
            "Being busy",
            "Talking too much"
        ]
    },
    {
        slang: "LOWKEY",
        unit: 2,
        correct: 3,
        options: [
            "Very loudly",
            "A musical term",
            "Being sad",
            "Secretly / Kinda"
        ]
    },
    {
        slang: "CAUGHT IN 4K",
        unit: 2,
        correct: 1,
        options: [
            "Taking a photo",
            "Caught red-handed with proof",
            "Watching in high definition",
            "Being photographed"
        ]
    },
    {
        slang: "BET",
        unit: 3,
        correct: 2,
        options: [
            "To gamble money",
            "To argue about something",
            "Okay / Sounds good / Agree",
            "To make a guess"
        ]
    },
    {
        slang: "MID",
        unit: 3,
        correct: 0,
        options: [
            "Average / Mediocre / Not impressive",
            "In the middle of something",
            "Very good",
            "Halfway done"
        ]
    },
    {
        slang: "HITS DIFFERENT",
        unit: 3,
        correct: 3,
        options: [
            "Punches differently",
            "Sounds wrong",
            "Makes no sense",
            "Feels uniquely special"
        ]
    },
    {
        slang: "IT'S GIVING",
        unit: 4,
        correct: 1,
        options: [
            "Being generous",
            "It has the vibe/energy of...",
            "It's donating to charity",
            "Sharing with others"
        ]
    }
];

// Feedback messages
const successMessages = [
    { title: "SLAY!", message: "You understood the assignment!" },
    { title: "NO CAP!", message: "That's literally correct!" },
    { title: "PERIOD!", message: "You ate and left no crumbs!" },
    { title: "FR FR!", message: "You're lowkey a genius!" },
    { title: "BUSSIN!", message: "Your brain cells are thriving!" }
];

const errorMessages = [
    { title: "BIG OOF", message: "That ain't it, bestie" },
    { title: "NOT THE VIBE", message: "Let's pretend that didn't happen" },
    { title: "BRUH", message: "The answer was right there 💀" },
    { title: "L + RATIO", message: "Better luck next time!" },
    { title: "SUS ANSWER", message: "You might need to touch grass" }
];

const resultsTitles = {
    perfect: { title: "YOU ATE THAT!", subtitle: "No crumbs left behind 👑" },
    great: { title: "SLAY BESTIE!", subtitle: "You understood the assignment" },
    good: { title: "NOT BAD!", subtitle: "You're on your way to fluency" },
    mid: { title: "KINDA MID", subtitle: "You might need to watch more TikTok" },
    bad: { title: "BIG OOF", subtitle: "Time to study up, bestie" }
};

// Game State
let currentQuestion = 0;
let score = 0;
let lives = 3;
let selectedOption = null;
let bestStreak = 0;
let currentStreak = 0;
let answered = false;

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const feedbackModal = document.getElementById('feedback-modal');

function startQuiz() {
    // Reset game state
    currentQuestion = 0;
    score = 0;
    lives = 3;
    selectedOption = null;
    bestStreak = 0;
    currentStreak = 0;
    answered = false;

    // Update lives display
    updateLivesDisplay();

    // Switch screens
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');

    // Load first question
    loadQuestion();
}

function loadQuestion() {
    answered = false;
    selectedOption = null;

    const question = questions[currentQuestion];

    // Update progress bar
    const progress = (currentQuestion / questions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;

    // Update question text
    document.getElementById('slang-word').textContent = question.slang;
    document.getElementById('unit-number').textContent = question.unit;

    // Update mascot
    document.getElementById('mascot-face').textContent = '^_^';

    // Update stickers
    const stickers = ['NO CAP', 'SLAY', 'FR FR', 'BUSSIN', 'BET'];
    document.getElementById('sticker-1').textContent = stickers[Math.floor(Math.random() * stickers.length)];

    // Generate options
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const optionEl = document.createElement('div');
        optionEl.className = 'option';
        optionEl.onclick = () => selectOption(index);
        optionEl.innerHTML = `
            <div class="option-number">${index + 1}</div>
            <div class="option-text">${option}</div>
        `;
        optionsContainer.appendChild(optionEl);
    });

    // Disable check button
    document.getElementById('check-btn').disabled = true;
}

function selectOption(index) {
    if (answered) return;

    selectedOption = index;

    // Update visual selection
    const options = document.querySelectorAll('.option');
    options.forEach((opt, i) => {
        opt.classList.remove('selected');
        if (i === index) {
            opt.classList.add('selected');
        }
    });

    // Enable check button
    document.getElementById('check-btn').disabled = false;
}

function checkAnswer() {
    if (selectedOption === null || answered) return;

    answered = true;
    const question = questions[currentQuestion];
    const isCorrect = selectedOption === question.correct;

    // Update option styles
    const options = document.querySelectorAll('.option');
    options.forEach((opt, i) => {
        if (i === question.correct) {
            opt.classList.add('correct');
        } else if (i === selectedOption && !isCorrect) {
            opt.classList.add('incorrect');
        }
    });

    // Update mascot
    const mascotFace = document.getElementById('mascot-face');

    if (isCorrect) {
        score++;
        currentStreak++;
        if (currentStreak > bestStreak) {
            bestStreak = currentStreak;
        }
        mascotFace.textContent = '^o^';
        showFeedback(true);
    } else {
        currentStreak = 0;
        lives--;
        updateLivesDisplay();
        mascotFace.textContent = '>_<';
        showFeedback(false);
    }
}

function showFeedback(isCorrect) {
    const modal = document.getElementById('feedback-modal');
    const modalContent = document.getElementById('modal-content');
    const modalIcon = document.getElementById('modal-icon');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');

    if (isCorrect) {
        const feedback = successMessages[Math.floor(Math.random() * successMessages.length)];
        modalContent.className = 'modal-content success';
        modalIcon.textContent = '✓';
        modalTitle.textContent = feedback.title;
        modalMessage.textContent = feedback.message;
    } else {
        const feedback = errorMessages[Math.floor(Math.random() * errorMessages.length)];
        modalContent.className = 'modal-content error';
        modalIcon.textContent = '✗';
        modalTitle.textContent = feedback.title;
        modalMessage.textContent = feedback.message;

        // Show correct answer
        const correctAnswer = questions[currentQuestion].options[questions[currentQuestion].correct];
        modalMessage.textContent = `${feedback.message}\nCorrect: ${correctAnswer}`;
    }

    modal.classList.add('active');
}

function nextQuestion() {
    feedbackModal.classList.remove('active');

    // Check if game over (no lives or finished all questions)
    if (lives <= 0 || currentQuestion >= questions.length - 1) {
        showResults();
        return;
    }

    currentQuestion++;
    loadQuestion();
}

function updateLivesDisplay() {
    const hearts = document.querySelectorAll('#quiz-screen .heart');
    hearts.forEach((heart, index) => {
        if (index >= lives) {
            heart.classList.add('lost');
        } else {
            heart.classList.remove('lost');
        }
    });
}

function showResults() {
    quizScreen.classList.remove('active');
    resultsScreen.classList.add('active');

    // Determine result message
    let resultKey;
    const percentage = (score / questions.length) * 100;

    if (percentage === 100) resultKey = 'perfect';
    else if (percentage >= 80) resultKey = 'great';
    else if (percentage >= 60) resultKey = 'good';
    else if (percentage >= 40) resultKey = 'mid';
    else resultKey = 'bad';

    const result = resultsTitles[resultKey];

    // Update result display
    document.getElementById('results-title').textContent = result.title;
    document.getElementById('results-subtitle').textContent = result.subtitle;

    // Animate score
    animateScore();

    // Update stats
    document.getElementById('streak-stat').textContent = bestStreak;
    document.getElementById('lives-stat').textContent = lives;

    // Update mascot
    const resultsFace = document.getElementById('results-face');
    if (percentage >= 60) {
        resultsFace.textContent = '^o^';
        document.getElementById('results-mascot').classList.add('celebrating');
    } else {
        resultsFace.textContent = '>_<';
        document.getElementById('results-mascot').classList.remove('celebrating');
    }

    // Add badges
    addBadges();

    // Start confetti
    if (percentage >= 60) {
        startConfetti();
    }
}

function animateScore() {
    const scoreEl = document.getElementById('score-number');
    let current = 0;
    const target = score;
    const duration = 1000;
    const increment = target / (duration / 50);

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        scoreEl.textContent = Math.floor(current);
    }, 50);
}

function addBadges() {
    const badgeContainer = document.getElementById('badge-container');
    badgeContainer.innerHTML = '';

    const badges = [];

    if (score === questions.length) {
        badges.push('👑'); // Perfect score
    }
    if (bestStreak >= 5) {
        badges.push('🔥'); // Hot streak
    }
    if (lives === 3) {
        badges.push('💪'); // No mistakes with lives
    }
    if (score >= 7) {
        badges.push('⭐'); // Great performance
    }
    if (bestStreak >= 3) {
        badges.push('✨'); // Good streak
    }

    // Always give at least one badge for participation
    if (badges.length === 0) {
        badges.push('🎯'); // Participation
    }

    badges.forEach(emoji => {
        const badge = document.createElement('div');
        badge.className = 'badge';
        badge.textContent = emoji;
        badgeContainer.appendChild(badge);
    });
}

function startConfetti() {
    const container = document.getElementById('confetti-container');
    const colors = ['#ffd93d', '#ff6b9d', '#4ade80', '#d8b4f8', '#a8e6cf', '#ff6b6b'];

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = `${2 + Math.random() * 2}s`;
            confetti.style.animationDelay = `${Math.random() * 0.5}s`;

            // Random shapes
            const shapes = ['', 'border-radius: 50%;', 'transform: rotate(45deg);'];
            confetti.style.cssText += shapes[Math.floor(Math.random() * shapes.length)];

            container.appendChild(confetti);

            // Remove confetti after animation
            setTimeout(() => confetti.remove(), 4000);
        }, i * 50);
    }
}

function restartQuiz() {
    // Clear confetti
    document.getElementById('confetti-container').innerHTML = '';

    // Reset mascot
    document.getElementById('results-mascot').classList.remove('celebrating');

    // Switch to start screen
    resultsScreen.classList.remove('active');
    startScreen.classList.add('active');
}

function shareResults() {
    const text = `🎮 Gen Z 101 Quiz Results\n\n📊 Score: ${score}/${questions.length}\n🔥 Best Streak: ${bestStreak}\n♥ Lives Left: ${lives}\n\nThink you can beat me? Try the Gen Z Slang Quiz!`;

    if (navigator.share) {
        navigator.share({
            title: 'Gen Z 101 Quiz',
            text: text
        }).catch(() => {
            copyToClipboard(text);
        });
    } else {
        copyToClipboard(text);
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Show a temporary notification
        const btn = document.querySelector('.btn-secondary');
        const originalText = btn.textContent;
        btn.textContent = 'COPIED! ✓';
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
    });
}

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (!quizScreen.classList.contains('active')) return;

    if (e.key >= '1' && e.key <= '4') {
        selectOption(parseInt(e.key) - 1);
    } else if (e.key === 'Enter' && selectedOption !== null) {
        if (feedbackModal.classList.contains('active')) {
            nextQuestion();
        } else {
            checkAnswer();
        }
    }
});
