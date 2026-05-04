console.log("Hello World !!");

function getComputerChoice(){
    let a = Math.floor(Math.random()*3);
    if(a == 0){
        return "Rock";
    }
    else if(a == 1){
        return "Paper";
    }
    else{
        return "Scissors";
    }
}
// console.log(getComputerChoice());
function getHumanChoice(){
    let sign = prompt("Choose Rock, Paper Or Scissors - ");
    let choice = sign.toLowerCase();
    if(sign === "rock"){
        return "Rock";
    }
    else if(sign === "paper"){
        return "Paper";
    }
    else{
        return "Scissors";
    }
}
// console.log(getHumanChoice());

function playGame(){
    let humanScore = 0;
    let computerScore = 0;  

function playRound(humanChoice , computerChoice){
    const playerSelection = humanChoice.toLowerCase();
    const computerSelection = computerChoice.toLowerCase();
    if(playerSelection === computerSelection){
        return "It's a tie.";
    }
    else if(playerSelection === "rock" && computerSelection === "scissors"){
        return "You Win!" + " " +  humanChoice + " beats " + computerChoice;
    }
    else if(playerSelection === "paper" && computerSelection === "rock"){
        return "You Win!" + " " +  humanChoice + " beats " + computerChoice;
    }
    else if(playerSelection === "scissors" && computerSelection === "paper"){
        return "You Win!" + " " +  humanChoice + " beats " + computerChoice;
    }
    else{
        return "You Lose!" + " " +  computerChoice + " beats " + humanChoice;
    }
}
    for(let i = 0 ; i < 5 ; i++){
        let result = playRound(getHumanChoice() , getComputerChoice());
        if(result.includes("Win")){
            humanScore++;
        }
        else if (result.includes("Lose")){
            computerScore++;
        }
        console.log(result);
        console.log("Scores -> Human: " + humanScore + " | Computer: " + computerScore);
    }
    if(humanScore > computerScore){
        console.log("Final Result - You Won !!!");
    }
    else if(computerScore > humanScore){
        console.log("Final Result - You Lose !!!");
    }
    else{
        console.log("It's a tie !!!");
    }
}
playGame();