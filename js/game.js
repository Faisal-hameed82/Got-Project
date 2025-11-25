function getUrlVars() {
    var vars = {};
    var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m,key,value) {
        vars[key] = value;
    });
    return vars;
}

var pb = 30;
var player1b = new Array(pb).fill(false);
var player2b = new Array(pb).fill(false);
var choosenPlayer1 =  getUrlVars()["p1"]; 
var choosenPlayer2 = getUrlVars()["p2"]; 

if(choosenPlayer1 == "" || choosenPlayer2 == "" || choosenPlayer1 == null || choosenPlayer2 == null){
    window.location.href = "gamepage.html";
}
// For Showing Players Images
document.getElementById("gamer1").src = playersImagePath(choosenPlayer1);
document.getElementById("gamer2").src = playersImagePath(choosenPlayer2);        

function playersImagePath(x){
    if(x == 0)     { return "media/images/jon-snow.png"; }
    else if(x == 1){ return "media/images/tyrian.png"; }
    else if(x == 2){ return "media/images/dynerios.png"; } 
    else if(x == 3){ return "media/images/aria.png"; } 
    else if(x == 4){ return "media/images/sophie.png"; }
    else if(x == 5){ return "media/images/jon-stark.png"; }
    else if(x == 6){ return "media/images/khal.png"; }
    else if(x == 7){ return "media/images/jamie.png"; }
    else if(x == 8){ return "media/images/cersie.png"; }
    else if(x == 9){ return "media/images/jorah.png"; }
}

function showDice(diceNumber){
    var showDiceImage = document.getElementById("showDImg");
    
    if(diceNumber == 1){
    showDiceImage.src = "media/images/dice/dice1.png";
    showDiceImage.classList.add('roatater');
    
    }
    else if(diceNumber == 2){
    showDiceImage.src = "media/images/dice/dice2.png";
    showDiceImage.classList.add('roatater');
    }
    
    else if(diceNumber == 3){
    showDiceImage.src = "media/images/dice/dice3.png";
    showDiceImage.classList.add('roatater');
    
    
    }
    else if(diceNumber == 4){
    showDiceImage.src = "media/images/dice/dice4.png"; 
    showDiceImage.classList.add('roatater');
    
    }
    else if(diceNumber == 5){
    showDiceImage.src = "media/images/dice/dice5.png";
    showDiceImage.classList.add('roatater');
    }
    else if(diceNumber == 6){
    showDiceImage.src = "media/images/dice/dice6.png";
    showDiceImage.classList.add('roatater');
    }
    
}

var playerTurn = true;
var whichPlayer;
var isallowedPlayer1 = false;
var isallowedPlayer2 = false;
var boardPos = document.getElementsByClassName("boardP");
cell1  = boardPos[0];
cell2  = boardPos[1];
cell3  = boardPos[2];
cell4  = boardPos[3];
cell5  = boardPos[4];
cell6  = boardPos[5];
cell7  = boardPos[6];
cell8  = boardPos[7];
cell9  = boardPos[8];
cell10 = boardPos[9];
cell11 = boardPos[10];
cell12 = boardPos[11];
cell13 = boardPos[12];
cell14 = boardPos[13];
cell15 = boardPos[14];
cell16 = boardPos[15];  
cell17 = boardPos[16];
cell18 = boardPos[17];
cell19 = boardPos[18];
cell20 = boardPos[19];
cell21 = boardPos[20];
cell22 = boardPos[21];
cell23 = boardPos[22];
cell24 = boardPos[23];
cell25 = boardPos[24];
cell26 = boardPos[25];
cell27 = boardPos[26];
cell28 = boardPos[27];
cell29 = boardPos[28];
cell30 = boardPos[29];


function rollYourDice(){ 
    
    var dice = Math.floor( Math.random() * 6 ) +1;
   
    showDice(dice);
   
    if(playerTurn){
        if(dice == 6){
            isallowedPlayer1 = true;
            playerTurn = true;
            
        }
        else{
            playerTurn = false;
        }
        if(isallowedPlayer1){
            whichPlayer = 1;
            playerOnTheBoard(dice, whichPlayer);
        }
        
    }else{
        if(dice == 6){
            isallowedPlayer2 = true;
            playerTurn = false;
           
        }
        else{
            playerTurn = true;
        }
        if(isallowedPlayer2){
            whichPlayer = 2;
            playerOnTheBoard(dice, whichPlayer);
        }
     
    }
    if(playerTurn){
        document.getElementById("playerTurnText").innerText="Player1 Turn";
        document.getElementById("gamer1").style.borderBottom ="3px solid white";
        document.getElementById("gamer2").style.borderBottom ="transparent";
       
    }else{
        document.getElementById("playerTurnText").innerText="Player2 Turn";
        document.getElementById("gamer1").style.borderBottom ="transparent";
        document.getElementById("gamer2").style.borderBottom ="3px solid white";
    }
}
 
var calculatedValueForPlayer1 = -1;
var calculatedValueForPlayer2= -1;

function  playerOnTheBoard(currentNumberOnDice, whoseTurn){    
    if(whoseTurn == 1){
        clearCell(calculatedValueForPlayer2); 
        var previousCalculatedValueForPlayer1 = calculatedValueForPlayer1;
        calculatedValueForPlayer1 = calculatedValueForPlayer1 + currentNumberOnDice;    
        if(calculatedValueForPlayer1 >= 0 && calculatedValueForPlayer1 <= 29){
            calculatepos(currentNumberOnDice,calculatedValueForPlayer1,playersImagePath(choosenPlayer1),whoseTurn);   
        }
        else{
             calculatedValueForPlayer1 = previousCalculatedValueForPlayer1;
            calculatepos(currentNumberOnDice,calculatedValueForPlayer1,playersImagePath(choosenPlayer1),whoseTurn);
            playerTurn = false;
        }
    }      
    if(whoseTurn == 2){
        clearCell(calculatedValueForPlayer1);
        var previousCalculatedValueForPlayer2 = calculatedValueForPlayer2;
        calculatedValueForPlayer2 = calculatedValueForPlayer2 + currentNumberOnDice;    
        if(calculatedValueForPlayer2 >= 0 && calculatedValueForPlayer2 <= 29){
            calculatepos(currentNumberOnDice,calculatedValueForPlayer2,playersImagePath(choosenPlayer2),whoseTurn);
                         
        }
        else{
            calculatedValueForPlayer2 = previousCalculatedValueForPlayer2;
            calculatepos(currentNumberOnDice,calculatedValueForPlayer2,playersImagePath(choosenPlayer),whoseTurn);
            playerTurn = true;
        }
     }  
 }  

function calculatepos(number_on_dice,calNum,player_with_turn,whoseTurn)
{
   if(number_on_dice == 1){
       cell(calNum,player_with_turn,whoseTurn);
    }else  if(number_on_dice == 2){
        cell(calNum,player_with_turn,whoseTurn);
    }else  if(number_on_dice == 3){
        cell(calNum,player_with_turn,whoseTurn);
    }else  if(number_on_dice == 4){
        cell(calNum,player_with_turn,whoseTurn);
    }else  if(number_on_dice == 5){
        cell(calNum,player_with_turn,whoseTurn);
    }else  if(number_on_dice == 6){
        cell(calNum,player_with_turn,whoseTurn);
    }
}


function cell(calculatedNumber, player,whoseTurn){
    
          if( calculatedNumber == 0){  cell30.src  = player;
    }else if( calculatedNumber == 1){  cell29.src  = player;
    }else if( calculatedNumber == 2){  cell28.src  = player;
    }else if( calculatedNumber == 3){  cell27.src  = player;
    }else if( calculatedNumber == 4){  cell26.src  = player;
    }else if( calculatedNumber == 5){  cell25.src  = player;
    }else if( calculatedNumber == 6){  cell24.src  = player;
    }else if( calculatedNumber == 7){  cell23.src  = player;
    }else if( calculatedNumber == 8){  cell22.src  = player;
    }else if( calculatedNumber == 9){  
        // alert("10 belongs to whitewalker go back 4 steps");

        if( whoseTurn == 1){
            calculatedValueForPlayer1 = 5;
        } 
        else if( whoseTurn == 2){
            calculatedValueForPlayer2 = 5;
        }
        cell25.src = player;
    }else if( calculatedNumber == 10){ cell20.src = player;
    }else if( calculatedNumber == 11){ cell19.src = player;
    }else if( calculatedNumber == 12){ cell18.src = player;
    }else if( calculatedNumber == 13){ 
        // alert("14 belongs to whitewalker go back 5 steps");

        if( whoseTurn == 1){
            calculatedValueForPlayer1 = 8;
        } 
        else if( whoseTurn == 2){
            calculatedValueForPlayer2 = 8;
        }
        cell22.src = player;
    }else if( calculatedNumber == 14){ cell16.src = player;
    }else if( calculatedNumber == 15){ cell15.src = player;
    }else if( calculatedNumber == 16){ cell14.src = player;
    }else if( calculatedNumber == 17){ cell13.src = player;
    }else if( calculatedNumber == 18){ cell12.src = player;
    }else if( calculatedNumber == 19){ cell11.src = player;
    }else if( calculatedNumber == 20){ cell10.src = player;
    }else if( calculatedNumber == 21){ cell9.src = player;
    }else if( calculatedNumber == 22){ 
        // alert("23 belongs to whitewalker go back 4 steps");

        if( whoseTurn == 1){
            calculatedValueForPlayer1 = 18;
        } 
        else if( whoseTurn == 2){
            calculatedValueForPlayer2 = 18;
        }
        cell12.src = player;
        previousLocation = 18;
    }else if( calculatedNumber == 23){ cell7.src = player; 
        previousLocation = 23; 
    }else if( calculatedNumber == 24){ cell6.src = player;
        previousLocation = 24;
    }else if( calculatedNumber == 25){ cell5.src = player;
        previousLocation = 25;
    }else if( calculatedNumber == 26){ 
        // alert("27 belongs to whitewalker go back 5 steps");

        if( whoseTurn == 1){
            calculatedValueForPlayer1 = 21;
        } 
        else if( whoseTurn == 2){
            calculatedValueForPlayer2 = 21;
        }
        
        cell9.src = player;
    }else if( calculatedNumber == 27){ cell3.src = player;
    }else if( calculatedNumber == 28){ cell2.src = player;
    }else if( calculatedNumber == 29){ cell1.src = player;
    if(whoseTurn == 1){
        window.location.href = "thankyou.html?wp="+choosenPlayer1 + "&p="+whoseTurn;
    }
    else if(whoseTurn = 2){
        window.location.href = "thankyou.html?wp="+choosenPlayer2 + "&p="+whoseTurn;

    }
    // alert("Player "+whoseTurn+" is the winner");
    }

}

function clearCell(skipCell){
    if( skipCell != 0) { cell30.src  = "#";
    } 
    if( skipCell != 1) { cell29.src  = "#";
    }
    if( skipCell != 2) { cell28.src  = "#";
    }
    if( skipCell != 3) { cell27.src  = "#";
    }
    if( skipCell != 4) { cell26.src  = "#";
    }
    if( skipCell != 5) { cell25.src  = "#";
    }
    if( skipCell != 6) { cell24.src  = "#";
    }
    if( skipCell != 7) { cell23.src  = "#";
    }
    if( skipCell != 8) { cell22.src  = "#"; 
    }
    if( skipCell != 9) { cell21.src  = "#";
    }
    if( skipCell != 10){ cell20.src  = "#";
    }
    if( skipCell != 11){ cell19.src  = "#";
    }
    if( skipCell != 12){ cell18.src  = "#";
    }
    if( skipCell != 13){ cell17.src  = "#";
    }
    if( skipCell != 14){ cell16.src  = "#";
    }
    if( skipCell != 15){ cell15.src  = "#";
    }
    if( skipCell != 16){ cell14.src  = "#";
    }
    if( skipCell != 17){ cell13.src  = "#";
    }
    if( skipCell != 18){ cell12.src  = "#";
    }
    if( skipCell != 19){ cell11.src  = "#";
    }
    if( skipCell != 20){ cell10.src  = "#";
    }
    if( skipCell != 21){ cell9.src  = "#";
    }
    if( skipCell != 22){ cell8.src  = "#";
    }
    if( skipCell != 23){ cell7.src  = "#";
    }
    if( skipCell != 24){ cell6.src  = "#";
    }
    if( skipCell != 25){ cell5.src  = "#";
    }
    if( skipCell != 26){ cell4.src  = "#";
    }
    if( skipCell != 27){ cell3.src  = "#";        
    }
    if( skipCell != 28){ cell2.src  = "#";        
    }
    if( skipCell != 29){ cell1.src  = "#";        
    }              
}

