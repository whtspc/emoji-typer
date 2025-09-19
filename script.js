class EmojiTyperGame {
    constructor() {
        this.emojis = [
            '😀', '😂', '😍', '🤔', '😎', '🥳', '😢', '😡', '🤯', '😴',
            '🎮', '🎯', '🎨', '🎪', '🎭', '🎸', '🎺', '🎻', '🎹', '🎤',
            '🍕', '🍔', '🍟', '🍰', '🍭', '🍪', '🍫', '🍬', '🍩', '🍯',
            '⚽', '🏀', '🏈', '⚾', '🎾', '🏐', '🏉', '🎱', '🏓', '🏸',
            '🚗', '🚕', '🚙', '🚌', '🚎', '🏎️', '🚓', '🚑', '🚒', '🚐',
            '🌞', '🌙', '⭐', '🌟', '💫', '⚡', '🔥', '💧', '❄️', '🌈',
            '🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯',
            '🌹', '🌺', '🌻', '🌷', '🌸', '🌼', '🌿', '🍀', '🌾', '🌵',
            '👑', '💎', '🔮', '🎁', '🎀', '🎊', '🎉', '🎈', '🎂', '🍾',
            '🏆', '🥇', '🥈', '🥉', '🏅', '🎖️', '🏵️', '🎗️', '🎫', '🎟️'
        ];
        
        this.currentRound = 0;
        this.maxRounds = 10;
        this.times = [];
        this.startTime = 0;
        this.currentEmoji = '';
        this.gameActive = false;
        
        this.initializeElements();
        this.bindEvents();
        this.startGame();
    }
    
    initializeElements() {
        this.gameScreen = document.getElementById('gameScreen');
        this.resultsScreen = document.getElementById('resultsScreen');
        this.currentEmojiEl = document.getElementById('currentEmoji');
        this.emojiInput = document.getElementById('emojiInput');
        this.timerEl = document.getElementById('timer');
        this.currentRoundEl = document.getElementById('currentRound');
        this.totalTimeEl = document.getElementById('totalTime');
        this.averageTimeEl = document.getElementById('averageTime');
        this.individualTimesEl = document.getElementById('individualTimes');
        this.playAgainBtn = document.getElementById('playAgainBtn');
    }
    
    bindEvents() {
        this.emojiInput.addEventListener('input', (e) => this.handleInput(e));
        this.emojiInput.addEventListener('keypress', (e) => this.handleKeyPress(e));
        this.playAgainBtn.addEventListener('click', () => this.startGame());
        
        // Prevent zoom on double tap for mobile
        this.emojiInput.addEventListener('touchend', (e) => e.preventDefault());
    }
    
    startGame() {
        this.currentRound = 0;
        this.times = [];
        this.gameActive = true;
        
        this.gameScreen.style.display = 'block';
        this.resultsScreen.style.display = 'none';
        
        this.nextRound();
    }
    
    nextRound() {
        if (this.currentRound >= this.maxRounds) {
            this.endGame();
            return;
        }
        
        this.currentRound++;
        this.currentRoundEl.textContent = this.currentRound;
        
        // Select random emoji
        this.currentEmoji = this.emojis[Math.floor(Math.random() * this.emojis.length)];
        this.currentEmojiEl.textContent = this.currentEmoji;
        
        // Reset input
        this.emojiInput.value = '';
        this.emojiInput.className = '';
        this.emojiInput.focus();
        
        // Start timer
        this.startTime = performance.now();
        this.updateTimer();
        
        // Add bounce animation
        this.currentEmojiEl.style.animation = 'none';
        setTimeout(() => {
            this.currentEmojiEl.style.animation = 'bounce 0.6s ease-in-out';
        }, 10);
    }
    
    handleInput(e) {
        if (!this.gameActive) return;
        
        const input = e.target.value;
        
        if (input === this.currentEmoji) {
            this.correctAnswer();
        } else if (input.length > 0 && !this.currentEmoji.startsWith(input)) {
            this.emojiInput.className = 'incorrect';
        } else {
            this.emojiInput.className = '';
        }
    }
    
    handleKeyPress(e) {
        if (e.key === 'Enter' && this.emojiInput.value === this.currentEmoji) {
            this.correctAnswer();
        }
    }
    
    correctAnswer() {
        const endTime = performance.now();
        const timeTaken = (endTime - this.startTime) / 1000;
        
        this.times.push({
            emoji: this.currentEmoji,
            time: timeTaken
        });
        
        this.emojiInput.className = 'correct';
        
        // Brief pause to show correct state
        setTimeout(() => {
            this.nextRound();
        }, 500);
    }
    
    updateTimer() {
        if (!this.gameActive) return;
        
        const currentTime = performance.now();
        const elapsed = (currentTime - this.startTime) / 1000;
        this.timerEl.textContent = elapsed.toFixed(2) + 's';
        
        requestAnimationFrame(() => this.updateTimer());
    }
    
    endGame() {
        this.gameActive = false;
        
        // Calculate results
        const totalTime = this.times.reduce((sum, item) => sum + item.time, 0);
        const averageTime = totalTime / this.times.length;
        
        // Display results
        this.totalTimeEl.textContent = totalTime.toFixed(2) + 's';
        this.averageTimeEl.textContent = averageTime.toFixed(2) + 's';
        
        // Show individual times
        this.individualTimesEl.innerHTML = '<h3>Individual Times</h3>' +
            this.times.map((item, index) => `
                <div class="time-item">
                    <span class="emoji">${item.emoji}</span>
                    <span class="time">${item.time.toFixed(2)}s</span>
                </div>
            `).join('');
        
        // Show results screen
        this.gameScreen.style.display = 'none';
        this.resultsScreen.style.display = 'block';
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    new EmojiTyperGame();
});

// Prevent context menu on long press for mobile
document.addEventListener('contextmenu', (e) => e.preventDefault());

// Handle orientation change
window.addEventListener('orientationchange', () => {
    setTimeout(() => {
        // Refocus input if game is active
        const input = document.getElementById('emojiInput');
        if (input && input.offsetParent !== null) {
            input.focus();
        }
    }, 100);
});
