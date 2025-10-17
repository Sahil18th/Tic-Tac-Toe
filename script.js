let box = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let turnContainer = document.querySelector(".turn-container");
let model = document.querySelector(".model");
let winMessage = document.querySelector(".win-message");
let playAgain = document.querySelector("#playagain");

let turn = "X";
let gameOver = false;

let checkWin = () =>
{
let win = 
 [
    [0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
  ]

for(let i=0; i<win.length; i++)
{
  let index = win[i];
  if(box[index?.[0]].innerHTML === box[index?.[1]].innerHTML && box[index?.[1]].innerHTML === box[index?.[2]].innerHTML && box[index?.[0]].innerHTML !== '')
  {
    turnContainer.innerHTML = `Player ${box[index?.[0]].innerHTML} won!`;

    gameOver = true;
    model.style.display = "flex";
    winMessage.innerHTML = `Player ${box[index?.[0]].innerHTML} Wins! 🎉`;

  }
}
}


let checkDraw = () =>
{
  let anyBoxEmpty = false;
  for(let i = 0; i<box.length; i++)
  {
    if(box[i].innerHTML === '')
    {
      anyBoxEmpty = true;
      break;
    }
  }

  if(anyBoxEmpty)
  {
    return;
  }

  if(gameOver === false &&  anyBoxEmpty === false)
  {
    model.style.display = "flex";
    winMessage.innerHTML = `It's a Draw! 🤝`;
  }
}

playAgain.addEventListener('click', () =>
{
  resetFunction();
});


for(let i=0; i<box.length; i++)
{
    box[i].addEventListener('click', (e) => 
    {
      if(e.target.innerHTML === '' && !gameOver)
      {
        e.target.innerHTML = turn;
        turn = turn === "X" ? "0" : "X";
      }
      turnContainer.innerHTML = `Turn for ${turn}`;

      checkWin();
      checkDraw();
    });
}

let resetFunction = () =>
{
    for(let i=0; i<box.length; i++)
    {
      box[i].innerHTML = '';
    }

    turn = "X";
    gameOver = false;
    turnContainer.innerHTML = `Turn for ${turn}`;
    model.style.display = "none";
  }


 reset.addEventListener('click', () =>
  {
    resetFunction();
  });
