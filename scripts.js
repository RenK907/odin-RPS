// Rock Paper Scissors Game
// Plays a game of RPS with the computer


// Get Player choice

function getHumanChoice() {
    return prompt("Rock, Paper, or Scissors?")
}

let playerChoice = getHumanChoice()

console.log(playerChoice) // Test to see what info is sent


// Get computer choice

function getComputerChoice() {
    let randomNum = Math.random()

    if (randomNum < 0.33) {
        return "Rock"
    } else if (randomNum > 0.33 && randomNum < 0.66) {
        return "Paper"
    } else {
        return "Scissors"
    }
}

let computerChoice = getComputerChoice()

console.log(computerChoice)


// Play round


// Print the winner of that round


// Add to and Save score for each round


// Print the results after 5 rounds.