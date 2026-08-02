// Rock Paper Scissors Game
// Plays a game of RPS with the computer

//// Computer Choice Logic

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

//// Round playing Logic

function playRound(player, computer) {
    // Takes player and computer choices. Returns who wins as string.
    
    // Print out the choices for testing
    //console.log(`Player choice: ${player}`)
    //console.log(`Computer choice: ${computer}`)

    //Compare player choice to computer choice and declares a winner.
    switch (player.toLowerCase()) { //convert player choice to lower case for comparison
        case "rock":
            if (computer === "paper") {
                return "computer"
                break
            } else if (computer === "scissors") {
                return "player"
                break
            } else {
                return "tie"
                break
            }
        case "paper":
            if (computer === "paper") {
                return "tie"
                break
            } else if (computer === "scissors") {
                return "computer"
                break
            } else {
                return "player"
                break
            }
        case "scissors":
            if (computer === "paper") {
                return "player"
                break
            } else if (computer === "scissors") {
                return "tie"
                break
            } else {
                return "computer"
                break
            }
        default:
            return "error"
    }

}

//// Button Logic


// takes outcome, updates score
function decideResults(outcome) { 

    if (outcome === "player") {
        playerScore++
        console.log("player won!")
    } else if (outcome === "computer")  {
        computerScore++
        console.log("computer won!")
    } else if (outcome === "tie") {
        console.log("tie!")
    } else {
        console.log("There was an error somewhere!")
    }

    
}

// handles display changes until a score reaches 5, then annouces winner
function displayResults(){

    if (playerScore === 5 || computerScore === 5) {
  
        console.log("game reached 5 points!")
  
        if (playerScore > computerScore) {
            currentScoreDisplay.textContent = "Player Won!"
            console.log("Player Won the Game!")
        } else if (computerScore > playerScore) {
            currentScoreDisplay.textContent = "Computer Won!"
            console.log("Computer Won he Game!")
        } else {
            console.log("Tied?")
        }

    } else {
        currentScoreDisplay.textContent = `Player: ${playerScore} Computer: ${computerScore}`
        console.log("Game not yet at 5 points!")
    }


}


//// Set up HTML Variables and initial state of display

const display = document.querySelector("#display")
let currentScoreDisplay = document.createElement("p")

currentScoreDisplay.textContent = `Player: None Computer: None` //initial state of score, hard coded
display.appendChild(currentScoreDisplay)


//// Main play and score logic

let computerScore = 0
let playerScore = 0

// add each button to a variable

let rockBtn = document.querySelector("#Rock")
let paperBtn = document.querySelector("#Paper")
let scissorsBtn = document.querySelector("#Scissors")


// add event listener to buttons that plays a round when one is clicked

rockBtn.addEventListener('click', () => {

    //figure results and update score 
    
    decideResults(playRound("rock", getComputerChoice()))

    // update the display to show current score

    displayResults()

})
paperBtn.addEventListener('click', () => {
    
    //figure results and update score 
    
    decideResults(playRound("paper", getComputerChoice()))

    // update the display to show current score

    displayResults()

})
scissorsBtn.addEventListener('click', () => {
    
    //figure results and update score 
    
    decideResults(playRound("scissors", getComputerChoice()))

    // update the display to show current score

    displayResults()

})

// console.log(`Final Score: Computer: ${computerScore} Player: ${playerScore}`)

// if (playerScore > computerScore) {
//     console.log("Player Won!")
// } else if (computerScore > playerScore) {
//     console.log("Computer Won!")
// } else {
//     console.log("Tied?")
// }
