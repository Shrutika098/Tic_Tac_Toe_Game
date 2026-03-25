console.log("Welcome to Tic Tac Toe")
let music = new Audio("images/music.mp3")
let audioTurn = new Audio("images/ting.mp3")
let gameover = new Audio("images/gameover.mp3")
let turn ="X"
let isgameover =false;

//FUNCTION T CHNAGE THE TURN
const changeTurn = ()=> {
    return turn === "X"?"0": "X"
}

// FUNCTION TO CHECK FOR A WIN
const checkWin =()=>{
    let wins = [
        [0, 1, 2],
        [3,4,5],
        [6,7,8]
    ]
    wins.forEach(e =>{
        if((boxtext[e[0]].innerText === boxtext[e[1]].innerText) && (boxtext[e[2]].innerText === boxtext[e[1]].innerText) && (boxtext[e[0]].innerText !== "") ){
            document.querySelector('.info').innerText = boxtext[e[0]].innerText + " Won"
            isgameover = true
            document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width = "200px";
            document.querySelector(".line").style.transform = `translate(${e[3]}vw, ${e[4]}vw) rotate(${e[5]}deg)`
            document.querySelector(".line").style.width = "20vw";
        }
    })
}



// GAME LOGIC 
let boxes = document.getElementsByClassName("box");
Array.from(boxes).forEach(element =>{
    let boxtext =element.querySelector('.boxtext');
    element.addEventListener('click',()=> {
        if(boxtext.innerText === ''){
            boxtext.innerText = turn;
           turn= changeTurn();
            audioTurn.play();
            checkWin();
            if(!isgameover){
            document.getElementsByClassName("info")[0].innerText = "Turn for" +turn;
            }
        }

    })

})