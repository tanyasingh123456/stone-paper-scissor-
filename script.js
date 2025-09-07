        const choices = document.querySelectorAll(".choice");
        const msg = document.getElementById("msg");
        const userScorePara = document.getElementById("user-score");
        const compScorePara = document.getElementById("comp-score");

        let userScore = 0;
        let compScore = 0;

        const genCompChoice = () => {
            const options = ["rock", "paper", "scissors"];
            const randIndex = Math.floor(Math.random() * 3);
            return options[randIndex];
        };

        const drawGame = () => {
            msg.innerText = "It's a draw!";
            msg.style.color = "orange";
        };

        const showWinner = (userWin, userChoice, compChoice) => {
            if (userWin) {
                userScore++;
                userScorePara.innerText = userScore;
                msg.innerText = `You win! ${userChoice} beats ${compChoice}`;
                msg.style.color = "green";
            } else {
                compScore++;
                compScorePara.innerText = compScore;
                msg.innerText = `You lose! ${compChoice} beats ${userChoice}`;
                msg.style.color = "red";
            }
        };

        const playGame = (userChoice) => {
            const compChoice = genCompChoice();

            if (userChoice === compChoice) {
                drawGame();
            } else {
                let userWin = false;
                if (
                    (userChoice === "rock" && compChoice === "scissors") ||
                    (userChoice === "paper" && compChoice === "rock") ||
                    (userChoice === "scissors" && compChoice === "paper")
                ) {
                    userWin = true;
                }
                showWinner(userWin, userChoice, compChoice);
            }
        };

        choices.forEach(choice => {
            choice.addEventListener("click", () => {
                const userChoice = choice.getAttribute("id");
                playGame(userChoice);
            });
        });
