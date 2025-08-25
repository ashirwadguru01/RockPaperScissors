 class RockPaperScissors {
            constructor() {
                this.playerScore = 0;
                this.computerScore = 0;
                this.choices = ['rock', 'paper', 'scissors'];
                this.emojis = {
                    rock: '🪨',
                    paper: '📄',
                    scissors: '✂️'
                };
                this.init();
            }

            init() {
                this.bindEvents();
                this.updateScoreDisplay();
            }

            bindEvents() {
                const choiceButtons = document.querySelectorAll('.choice');
                const resetButton = document.getElementById('resetBtn');

                choiceButtons.forEach(button => {
                    button.addEventListener('click', () => {
                        const playerChoice = button.dataset.choice;
                        this.playRound(playerChoice);
                    });
                });

                resetButton.addEventListener('click', () => {
                    this.resetGame();
                });
            }

            playRound(playerChoice) {
                const computerChoice = this.getComputerChoice();
                const result = this.determineWinner(playerChoice, computerChoice);
                
                this.displayChoices(playerChoice, computerChoice);
                this.displayResult(result);
                this.updateScore(result);
                this.updateScoreDisplay();
            }

            getComputerChoice() {
                const randomIndex = Math.floor(Math.random() * this.choices.length);
                return this.choices[randomIndex];
            }

            determineWinner(playerChoice, computerChoice) {
                if (playerChoice === computerChoice) {
                    return 'tie';
                }

                const winConditions = {
                    rock: 'scissors',
                    paper: 'rock',
                    scissors: 'paper'
                };

                return winConditions[playerChoice] === computerChoice ? 'win' : 'lose';
            }

            displayChoices(playerChoice, computerChoice) {
                const battleArea = document.getElementById('battleArea');
                const playerDisplay = document.getElementById('playerDisplay');
                const computerDisplay = document.getElementById('computerDisplay');

                // Show battle area
                battleArea.classList.add('show');

                // Update displays
                playerDisplay.textContent = this.emojis[playerChoice];
                computerDisplay.textContent = this.emojis[computerChoice];

                // Add animation effect
                playerDisplay.style.animation = 'none';
                computerDisplay.style.animation = 'none';
                
                setTimeout(() => {
                    playerDisplay.style.animation = 'pulse 2s infinite';
                    computerDisplay.style.animation = 'pulse 2s infinite';
                }, 10);
            }

            displayResult(result) {
                const resultElement = document.getElementById('result');
                let message = '';
                let className = '';

                switch(result) {
                    case 'win':
                        message = '🎉 You Win!';
                        className = 'win';
                        break;
                    case 'lose':
                        message = '😔 You Lose!';
                        className = 'lose';
                        break;
                    case 'tie':
                        message = '🤝 It\'s a Tie!';
                        className = 'tie';
                        break;
                }

                resultElement.textContent = message;
                resultElement.className = `result ${className}`;
            }

            updateScore(result) {
                if (result === 'win') {
                    this.playerScore++;
                } else if (result === 'lose') {
                    this.computerScore++;
                }
            }

            updateScoreDisplay() {
                document.getElementById('playerScore').textContent = this.playerScore;
                document.getElementById('computerScore').textContent = this.computerScore;
            }

            resetGame() {
                this.playerScore = 0;
                this.computerScore = 0;
                this.updateScoreDisplay();
                
                // Hide battle area
                document.getElementById('battleArea').classList.remove('show');
                
                // Clear result
                document.getElementById('result').textContent = '';
                document.getElementById('result').className = 'result';
                
                // Reset displays
                document.getElementById('playerDisplay').textContent = '?';
                document.getElementById('computerDisplay').textContent = '?';
            }
        }

        // Initialize the game when the page loads
        document.addEventListener('DOMContentLoaded', () => {
            new RockPaperScissors();
        });
 