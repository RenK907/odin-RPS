// Rock Paper Scissors Game
// Plays a game of RPS with the computer


// Get Player choice

function getHumanChoice() {
    return prompt("Rock, Paper, or Scissors?")
}

let playerChoice = "Rock"
playerChoice = playerChoice.toLocaleLowerCase()
console.log("Player: " + playerChoice) // Test to see what info is sent


// Get computer choice

function getComputerChoice() {
    let randomNum = Math.random()

    if (randomNum < 0.33) {
        return "rock"
    } else if (randomNum > 0.33 && randomNum < 0.66) {
        return "paper"
    } else {
        return "scissors"
    }
}

let computerChoice = getComputerChoice()

console.log("Computer: " + computerChoice)


// Play round

let computerScore = 0
let playerScore = 0

switch (playerChoice) {
    case "rock":
        if (computerChoice === "paper") {
            console.log("Computer wins!")
            computerScore++
            break
        } else if (computerChoice === "scissors") {
            console.log("Player Wins!")
            playerScore++
            break
        } else {
            console.log("Tie!")
            break
        }
    case "paper":
        if (computerChoice === "paper") {
            console.log("Tie!")
            break
        } else if (computerChoice === "scissors") {
            console.log("Computer Wins!")
            computerScore++
            break
        } else {
            console.log("Player Wins!")
            playerScore++
            break
        }
    case "sissors":
        if (computerChoice === "paper") {
            console.log("Player wins!")
            playerScore++
            break
        } else if (computerChoice === "scissors") {
            console.log("Tie!")
            break
        } else {
            console.log("Computer wins!")
            computerScore++
            break
        }
    default:
        console.log("Error! how did we get here?")
}

console.log(`Final Score: Computer: ${computerScore} Player: ${playerScore}`)



// Print the winner of that round


// Add to and Save score for each round


// Print the results after 5 rounds.