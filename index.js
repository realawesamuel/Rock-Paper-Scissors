const choice =  ["rock","paper","scissors"]
const playerDisplay = document.getElementById("playerDisplay");
const computerDisplay = document.getElementById("computerDisplay");
const resultDisplay = document.getElementById("resultDisplay");
const playerScoreDisplay = document.getElementById("playerScoreDisplay");``
const computerScoreDisplay = document.getElementById("computerScoreDisplay");
playerScore = 0;
computerScore = 0;

function playGame(playerChoice){
  const computerChoice = choice[Math.floor(Math.random() * choice.length)];
  let result = ""
  if (computerChoice === playerChoice){
    result = "DRAW";
  }
  else{
    switch(playerChoice){
      case "rock":
        result = (computerChoice === "scissors") ? "YOU WIN" : "YOU LOSE";
        break;
      case "paper":
        result = (computerChoice === "rock") ? "YOU WIN" : "YOU LOSE";
        break;
      case "scissors":
        result = (computerChoice === "paper") ? "YOU WIN" : "YOU LOSE";
    }
  }

  playerDisplay.textContent = `PLAYER: ${playerChoice}`;
  computerDisplay.textContent = `COMPUTER: ${computerChoice}`;
  resultDisplay.textContent = result;

  switch(result){
    case "YOU WIN":
      playerScore++;
      playerScoreDisplay.textContent = playerScore;
      break;
    case "YOU LOSE":
      computerScore++;
      computerScoreDisplay.textContent = computerScore;
  }
}