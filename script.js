// const { createElement } = require("react");

console.log("Hello World !!");

function getComputerChoice() {
    let a = Math.floor(Math.random() * 3);
    if (a == 0) {
        return "Rock";
    }
    else if (a == 1) {
        return "Paper";
    }
    else {
        return "Scissors";
    }
}
// console.log(getComputerChoice());
function getHumanChoice() {
    let sign = prompt("Choose Rock, Paper Or Scissors - ");
    let choice = sign.toLowerCase();
    if (sign === "rock") {
        return "Rock";
    }
    else if (sign === "paper") {
        return "Paper";
    }
    else {
        return "Scissors";
    }
}
// console.log(getHumanChoice());

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        const playerSelection = humanChoice.toLowerCase();
        const computerSelection = computerChoice.toLowerCase();
        if (playerSelection === computerSelection) {
            return "It's a tie.";
        }
        else if (playerSelection === "rock" && computerSelection === "scissors") {
            return "You Win!" + " " + humanChoice + " beats " + computerChoice;
        }
        else if (playerSelection === "paper" && computerSelection === "rock") {
            return "You Win!" + " " + humanChoice + " beats " + computerChoice;
        }
        else if (playerSelection === "scissors" && computerSelection === "paper") {
            return "You Win!" + " " + humanChoice + " beats " + computerChoice;
        }
        else {
            return "You Lose!" + " " + computerChoice + " beats " + humanChoice;
        }
    }
    const main_div = document.createElement("div");
    document.body.appendChild(main_div);
    const rock = document.createElement("button");
    rock.textContent = "Rock";
    const paper = document.createElement("button");
    paper.textContent = "Paper";
    const scissors = document.createElement("button");
    scissors.textContent = "Scissors";
    main_div.appendChild(rock);
    main_div.appendChild(paper);
    main_div.appendChild(scissors);
    const round_result = document.createElement("div");
    document.body.appendChild(round_result);
    const running_score = document.createElement("div");
    document.body.appendChild(running_score);
    rock.addEventListener('click', () => {
        const result = playRound("rock", getComputerChoice());
        round_result.textContent = result;
        if (result.includes("Win")) {
            humanScore++;
        }
        else if (result.includes("Lose")) {
            computerScore++;
        }

        running_score.textContent = "Player: " + humanScore + " | Computer: " + computerScore;
        if (humanScore === 5) {
            round_result.textContent = "GAME OVER! YOU ARE THE ULTIMATE WINNER!";
        }
        else if (computerScore === 5) {
            round_result.textContent = "GAME OVER! THE COMPUTER DEFEATED YOU!";
        }
    });
    paper.addEventListener('click', () => {
        const result = playRound("paper", getComputerChoice());
        round_result.textContent = result;
        if (result.includes("Win")) {
            humanScore++;
        }
        else if (result.includes("Lose")) {
            computerScore++;
        }
        running_score.textContent = "Player: " + humanScore + " | Computer: " + computerScore;
        if (humanScore === 5) {
            round_result.textContent = "GAME OVER! YOU ARE THE ULTIMATE WINNER!";
        }
        else if (computerScore === 5) {
            round_result.textContent = "GAME OVER! THE COMPUTER DEFEATED YOU!";
        }
    });
    scissors.addEventListener('click', () => {
        const result = playRound("scissors", getComputerChoice());
        round_result.textContent = result;
        if (result.includes("Win")) {
            humanScore++;
        }
        else if (result.includes("Lose")) {
            computerScore++;
        }
        running_score.textContent = "Player: " + humanScore + " | Computer: " + computerScore;
        if (humanScore === 5) {
            round_result.textContent = "GAME OVER! YOU ARE THE ULTIMATE WINNER!";
        }
        else if (computerScore === 5) {
            round_result.textContent = "GAME OVER! THE COMPUTER DEFEATED YOU!";
        }
    });
}
playGame();