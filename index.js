const player = "Ayo"
const opponent = "Morenike"
const game = "AmazingFighter"

let points = 0 
let hasWon = false


points += 100
hasWon = true

if (hasWon) { 
    console.log(`${player} got ${points} points and won the game`)
} else {
    console.log(`The winner is ${opponent}! ${player} lost the game`)
}