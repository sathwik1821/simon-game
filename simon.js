let userSeq=[];
let computerSeq=[];
let colors=["pink","green","blue","orange"];
let isGameStart=false;
let level=0;

document.addEventListener("keydown",function()
{
    if(!isGameStart)
    {
        isGameStart=true;
        levelUp();
    }
});


function checkAns(idx)
{
    if(userSeq[idx]===computerSeq[idx])
    {
        if(userSeq.length===computerSeq.length)
        {
            setTimeout(() => levelUp(), 500);
        }
    }
    else
    {
        document.querySelector(".score").innerHTML=`Game Over.Your score is ${level-1}.Press any key to start`;
        reset();
    }
}



function levelUp()
{
    level++;
    document.querySelector(".score").innerHTML=`Level-${level}`;
    let randColorIdx=Math.floor(Math.random()*4);
    let randColor=colors[randColorIdx];
    let btn=document.querySelector(`.${randColor}`);
    computerSeq.push(randColor);
    btnFlashGame(btn);
    

}



let btns=document.querySelectorAll(".btn")
.forEach((btn)=>
{
    btn.addEventListener("click",function ()
    {
        btnFlashUser(this);
    });
});


function btnFlashUser(btn)
{
    btn.classList.add("btn-flash");
    setTimeout(()=>
    {
        btn.classList.remove("btn-flash");
    },200);
    //finding which button was clicked
    if(level==0)
    {
        setTimeout(() => levelUp(), 500);
    }
    else
    {
        let userColor=btn.getAttribute("id");
        userSeq.push(userColor);
        checkAns(userSeq.length-1);
    }
}


function btnFlashGame(btn)
{
    btn.classList.add("btn-flash");
    setTimeout(()=>
    {
        btn.classList.remove("btn-flash");
    },200);
    userSeq=[];
}


function reset()
{
    level=0;
    isGameStart=false;
    computerSeq=[];
}