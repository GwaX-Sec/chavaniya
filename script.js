document.addEventListener('DOMContentLoaded', () => {
    const questions = [
        {
            text: "Hi… I want to ask you something 💌",
            yesText: "Tell me! 💖",
            noText: "Maybe later 🙊"
        },
        {
            text: "Do you like cute surprises? 🎀",
            yesText: "I love them! 🥰",
            noText: "Not really 😅"
        },
        {
            text: "Do you believe in destiny? ✨",
            yesText: "Yes, I do! 🌌",
            noText: "I'm not sure 🎲"
        },
        {
            text: "Do you think someone secretly likes you? 😊",
            yesText: "I hope so! 😍",
            noText: "Probably not 🤷‍♀️"
        },
        {
            text: "Would you go on a cute date if someone asked? 🍨",
            yesText: "Definitely! 🍦",
            noText: "I'd think about it 🧐"
        },
        {
            text: "Promise you’ll answer the next question honestly? 🤞",
            yesText: "I promise! 😇",
            noText: "I'll try 😇"
        }
    ];

    const loopQuestions = [
        {
            text: "Are you serious? 🥺",
            yesText: "Just kidding! ❤️",
            noText: "I am serious... 😶"
        },
        {
            text: "Think again... do you REALLY mean that? 💔",
            yesText: "No, I'm sorry! ❤️",
            noText: "I mean it... 😢"
        },
        {
            text: "My heart can't take this many NOs... please? ❤️",
            yesText: "Okay, fine! 🥰",
            noText: "Still NO 🙊"
        },
        {
            text: "Is that your final answer? (Hint: YES is better) 🙊",
            yesText: "Maybe not... 😉",
            noText: "Yes, it is 🙅‍♀️"
        },
        {
            text: "You're joking, right? Say YES! 🥰",
            yesText: "I'm joking! YES! ❤️",
            noText: "No jokes 📉"
        },
        {
            text: "I'll ask again... pretty please? 🌸",
            yesText: "Okay, ask me! 😊",
            noText: "Go away 🙈"
        }
    ];

    let currentQuestionIndex = 0;
    let noCount = 0;
    let inLoop = false;
    let loopIndex = 0;

    const questionContainer = document.getElementById('question-container');
    const questionText = document.getElementById('question-text');
    const proposalContainer = document.getElementById('proposal-container');
    const successContainer = document.getElementById('success-container');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');
    const heartsBg = document.getElementById('hearts-bg');
    const messagePortal = document.getElementById('message-portal');

    // Choice buttons for questions
    const yesChoiceBtn = document.getElementById('yes-choice');
    const noChoiceBtn = document.getElementById('no-choice');

    const funnyMessages = [
        "Are you sure? 🥺",
        "Maybe try YES instead",
        "Nice try 😂",
        "That option seems broken",
        "System error: NO not allowed",
        "Are you absolutely sure?",
        "My heart can’t take that 💔",
        "Rejection not detected",
        "Access denied 🚫",
        "Hmm… I don’t think so",
        "Try pressing YES ❤️",
        "That button is shy",
        "Wrong answer detected",
        "Destiny says YES",
        "Think again…",
        "Error 404: NO not found",
        "Love algorithm disagrees",
        "Come on… you know you want to",
        "That button keeps running away",
        "Plot twist: only YES works"
    ];

    // Background Hearts
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = ['❤️', '💖', '💗', '💕', '🌸'][Math.floor(Math.random() * 5)];
        const startX = Math.random() * 100;
        const duration = 4 + Math.random() * 4;
        const size = 10 + Math.random() * 20;

        heart.style.left = `${startX}%`;
        heart.style.fontSize = `${size}px`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.animationDelay = `${Math.random() * 5}s`;
        
        heartsBg.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, (duration + 5) * 1000);
    }

    // Initialize hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(createHeart, Math.random() * 3000);
    }
    setInterval(createHeart, 800);

    // Initial Question Setup
    function setupInitialQuestion() {
        const q = questions[0];
        questionText.innerText = q.text;
        yesChoiceBtn.innerText = q.yesText;
        noChoiceBtn.innerText = q.noText;
    }
    setupInitialQuestion();

    // Question Flow Logic
    function handleChoice(isYes) {
        if (inLoop) {
            if (isYes) {
                inLoop = false;
                loopIndex = 0;
                currentQuestionIndex++;
                proceed();
            } else {
                loopIndex = (loopIndex + 1) % loopQuestions.length;
                showLoopQuestion();
            }
            return;
        }

        if (!isYes) {
            noCount++;
        }

        if (!isYes && noCount >= 3) {
            inLoop = true;
            showLoopQuestion();
            return;
        }

        currentQuestionIndex++;
        proceed();
    }

    function proceed() {
        if (currentQuestionIndex < questions.length) {
            transitionToNextQuestion();
        } else {
            showProposalScreen();
        }
    }

    function showLoopQuestion() {
        questionContainer.classList.add('fade-out');
        setTimeout(() => {
            const q = loopQuestions[loopIndex];
            questionText.innerText = q.text;
            yesChoiceBtn.innerText = q.yesText;
            noChoiceBtn.innerText = q.noText;
            
            questionContainer.classList.remove('fade-out');
            questionContainer.classList.add('fade-in');
        }, 300);
    }

    yesChoiceBtn.addEventListener('click', () => handleChoice(true));
    noChoiceBtn.addEventListener('click', () => handleChoice(false));

    function transitionToNextQuestion() {
        questionContainer.classList.add('fade-out');
        setTimeout(() => {
            const q = questions[currentQuestionIndex];
            questionText.innerText = q.text;
            yesChoiceBtn.innerText = q.yesText;
            noChoiceBtn.innerText = q.noText;
            
            questionContainer.classList.remove('fade-out');
            questionContainer.classList.add('fade-in');
        }, 300);
    }

    function showProposalScreen() {
        questionContainer.classList.add('hidden');
        proposalContainer.classList.remove('hidden');
        proposalContainer.classList.add('fade-in');
    }

    // "NO" Button Logic (Sneaky only for Final Proposal)
    noBtn.addEventListener('mouseover', moveNoButton);
    noBtn.addEventListener('click', moveNoButton);

    function moveNoButton() {
        const mainCard = document.querySelector('.glass-card');
        const cardRect = mainCard.getBoundingClientRect();
        const btnRect = noBtn.getBoundingClientRect();

        const maxX = cardRect.width - btnRect.width - 40;
        const maxY = cardRect.height - btnRect.height - 40;

        const randomX = Math.max(20, Math.random() * maxX);
        const randomY = Math.max(100, Math.random() * maxY);

        noBtn.style.position = 'absolute';
        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
        noBtn.style.margin = '0';
        noBtn.style.zIndex = '1000';

        showFunnyMessage();
    }

    function showFunnyMessage() {
        const msg = funnyMessages[Math.floor(Math.random() * funnyMessages.length)];
        const bubble = document.createElement('div');
        bubble.className = 'funny-bubble';
        bubble.innerText = msg;
        
        const btnRect = noBtn.getBoundingClientRect();
        bubble.style.position = 'fixed';
        bubble.style.left = `${btnRect.left + 10}px`;
        bubble.style.top = `${btnRect.top - 40}px`;
        bubble.style.zIndex = '1001';
        
        document.body.appendChild(bubble);
        
        setTimeout(() => bubble.remove(), 2000);
    }

    // "YES" Button Logic (Final)
    yesBtn.addEventListener('click', () => {
        proposalContainer.classList.add('hidden');
        successContainer.classList.remove('hidden');
        successContainer.classList.add('fade-in');
        triggerSuccessEffects();
    });

    function triggerSuccessEffects() {
        for (let i = 0; i < 50; i++) {
            setTimeout(createHeart, Math.random() * 2000);
        }
    }
});
