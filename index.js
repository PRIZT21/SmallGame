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


let myCourses = ["learn CSS Animation", "UI Design Fundamentals", "Intro to Clean Code"]

function logItems(arr){
    for (let i = 0; i < arr.length; i++){
        console.log(arr[i])
    }

}

logItems(myCourses)

localStorage.setItem("credits", "100")
let myCredits = localStorage.getItem("credits")
console.log(myCredits)



let data = [
    {
        player: "Jane",
        score: 52,
    },
    {
        player:"Mark",
        score: 41
    }
]

const btnEl = document.getElementById("button-el")

btnEl.addEventListener("click", function loadScore(){
    console.log(data[0].score)
})