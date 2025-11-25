var modalP1 = document.getElementById("p1");
var modalP2 = document.getElementById("p2");
var modalP3 = document.getElementById("p3");
var modalP4 = document.getElementById("p4");
var modalP5 = document.getElementById("p5");
var modalP6 = document.getElementById("p6");
var modalP7 = document.getElementById("p7");
var modalP8 = document.getElementById("p8");
var modalP9 = document.getElementById("p9");
var modalP10 = document.getElementById("p10");

var player1 = null;
var player2 = null;

var p1C = 10;
var player1S = new Array(p1C).fill(false);

var p2C = 10;
var player2S = new Array(p2C).fill(false);

function choosePlayer(x){

if (x == 0) {
modalP1.checked = true;
modalP2.checked =false;
modalP3.checked =false;
modalP4.checked =false;
modalP5.checked =false;
modalP6.checked =false;
modalP7.checked =false;
modalP8.checked =false;
modalP9.checked =false;
modalP10.checked =false;
}
else if (x == 1) {
modalP1.checked =false;
modalP2.checked = true;
modalP3.checked =false;
modalP4.checked =false;
modalP5.checked =false;
modalP6.checked =false;
modalP7.checked =false;
modalP8.checked =false;
modalP9.checked =false;
modalP10.checked =false;
}
else if (x == 2) {

modalP1.checked =false;
modalP2.checked =false;
modalP3.checked = true;
modalP4.checked =false;
modalP5.checked =false;
modalP6.checked =false;
modalP7.checked =false;
modalP8.checked =false;
modalP9.checked =false;
modalP10.checked =false;
}
else if (x == 3) {

modalP1.checked =false;
modalP2.checked =false;
modalP3.checked =false;
modalP4.checked = true;
modalP5.checked =false;
modalP6.checked =false;
modalP7.checked =false;
modalP8.checked =false;
modalP9.checked =false;
modalP10.checked =false;
}
else if (x == 4) {

modalP1.checked =false;
modalP2.checked =false;
modalP3.checked =false;
modalP4.checked =false;
modalP5.checked = true;
modalP6.checked =false;
modalP7.checked =false;
modalP8.checked =false;
modalP9.checked =false;
modalP10.checked =false;
}
else if (x == 5) {

modalP1.checked =false;
modalP2.checked =false;
modalP3.checked =false;
modalP4.checked =false;
modalP5.checked =false;
modalP6.checked = true;
modalP7.checked =false;
modalP8.checked =false;
modalP9.checked =false;
modalP10.checked =false;
}
else if (x == 6) {

modalP1.checked =false;
modalP2.checked =false;
modalP3.checked =false;
modalP4.checked =false;
modalP5.checked =false;
modalP6.checked =false;
modalP7.checked = true;
modalP8.checked =false;
modalP9.checked =false;
modalP10.checked =false;
}
else if (x == 7) {

modalP1.checked =false;
modalP2.checked =false;
modalP3.checked =false;
modalP4.checked =false;
modalP5.checked =false;
modalP6.checked =false;
modalP7.checked =false;
modalP8.checked = true;
modalP9.checked =false;
modalP10.checked =false;
}
else if (x == 8) {

modalP1.checked =false;
modalP2.checked =false;
modalP3.checked =false;
modalP4.checked =false;
modalP5.checked =false;
modalP6.checked =false;
modalP7.checked =false;
modalP8.checked =false;
modalP9.checked = true;
modalP10.checked =false;
}
else if (x == 9) {

modalP1.checked =false;
modalP2.checked =false;
modalP3.checked =false;
modalP4.checked =false;
modalP5.checked =false;
modalP6.checked =false;
modalP7.checked =false;
modalP8.checked =false;
modalP9.checked =false;
modalP10.checked = true;
}

}
function player1Selection(){
    var player1img = document.getElementById('player1img');
    if (modalP1.checked == true){
        if (!player2S[0]) {
            for(var i=0; i <=9; i++){
                if(i == 0){
                    player1 = i;
                    player1S[i] = true;
                }else{
                    player1S[i] = false;
                }
            }
          
            player1img.src = "media/images/Jon-snow.png";
        
        }else{
            alert("Player already taken by Player 2");
        }
    }
    else if (modalP2.checked == true) {
        if (!player2S[1]) {

            for(var i=0; i <=9; i++){
                if(i == 1){
                    player1 = i;
                    player1S[i] = true;
                }else{
                    player1S[i] = false;
                }
            }           
        
            player1img.src = "media/images/tyrian.png";
        
        }else{
            alert("Player already selected");
        }
    }
    else if (modalP3.checked == true) {
        if (!player2S[2] ) {

            for(var i=0; i <=9; i++){
                if(i == 2){
                    player1 = i;
                    player1S[i] = true;
                }else{
                    player1S[i] = false;
                }
            }            
         
            player1img.src = "media/images/dynerios.png";
        
        }else{
            alert("Player already selected");
        }    
    }else if (modalP4.checked == true) {
        
        if (!player2S[3] ) {

            for(var i=0; i <=9; i++){
                if(i == 3){
                    player1 = i;
                    player1S[i] = true;
                }else{
                    player1S[i] = false;
                }
            }

           
            player1img.src = "media/images/aria.png";
        
        }else{
            alert("Player already selected");
        }

    }
    else if (modalP5.checked == true) {
        
        if (!player2S[4] ) {

            for(var i=0; i <=9; i++){
                if(i == 4){
                    player1 = i;
                    player1S[i] = true;
                }else{
                    player1S[i] = false;
                }
            }
           
            player1img.src = "media/images/sophie.png";
        
        }else{
            alert("Player already selected");
        }

    }
    else if (modalP6.checked == true) {
        
        if (!player2S[5] ) {


            for(var i=0; i <=9; i++){
                if(i == 5){
                    player1 = i;
                    player1S[i] = true;
                }else{
                    player1S[i] = false;
                }
            }

         
            player1img.src = "media/images/jon-stark.png";

        }else{
            alert("Player already selected");
        }

    }
    else if (modalP7.checked == true) {
        
        if (!player2S[6] ) {


            for(var i=0; i <=9; i++){
                if(i == 6){
                    player1 = i;
                    player1S[i] = true;
                }else{
                    player1S[i] = false;
                }
            }

          
            player1img.src = "media/images/khal.png";

        }else{
            alert("Player already selected");
        }

    }else if (modalP8.checked == true) {
        
        if (!player2S[7] ) {

            for(var i=0; i <=9; i++){
                if(i == 7){
                    player1 = i;
                    player1S[i] = true;
                }else{
                    player1S[i] = false;
                }
            }
           
            player1img.src = "media/images/jamie.png";

        }else{
            alert("Player already selected");
            
        }
    }
    else if (modalP9.checked == true) {
        if (!player2S[8] ) {


            for(var i=0; i <=9; i++){
                if(i == 8){
                    player1 = i;
                    player1S[i] = true;
                }else{
                    player1S[i] = false;
                }
            }
            
                player1img.src = "media/images/cersie.png";

            }else{
                alert("Player already selected");
        }
    }
    else if (modalP10.checked == true) {
        if (!player2S[9] ) {


            for(var i=0; i <=9; i++){
                if(i == 9){
                    player1 = i;
                    player1S[i] = true;
                }else{
                    player1S[i] = false;
                }
            }

           
            player1img.src = "media/images/jorah.png";
        
        }else{
            alert("Player already selected");
        }
    }
}
function player2Selection(){
var player2img = document.getElementById('player2img');
if (modalP1.checked == true){
    if (!player1S[0]) {
      
        for(var i=0; i <=9; i++){
            if(i == 0){
                player2 = i;
                player2S[i] = true;
            }else{
                player2S[i] = false;
            }
        }

        player2img.src = "media/images/Jon-snow.png";
        
    
    }else{
        alert("Player already taken by Player 2");
    }
}
else if (modalP2.checked == true) {
    if (!player1S[1]) {
        for(var i=0; i <=9; i++){
            if(i == 1){
                player2 = i;
                player2S[i] = true;
            }else{
                player2S[i] = false;
            }
        }
      
        player2img.src = "media/images/tyrian.png";
    
    }else{
        alert("Player already selected");
    }
}
else if (modalP3.checked == true) {
    if (!player1S[2] ) {
        for(var i=0; i <=9; i++){
            if(i == 2){
                player2 = i;
                player2S[i] = true;
            }else{
                player2S[i] = false;
            }
        }

        player2img.src = "media/images/dynerios.png";
    
    }else{
        alert("Player already selected");
    }    
}else if (modalP4.checked == true) {
    
    if (!player1S[3] ) {
        for(var i=0; i <=9; i++){
            if(i == 3){
                player2 = i;
                player2S[i] = true;
            }else{
                player2S[i] = false;
            }
        }
   
        player2img.src = "media/images/aria.png";
    
    }else{
        alert("Player already selected");
    }

}
else if (modalP5.checked == true) {
    
    if (!player1S[4] ) {

        for(var i=0; i <=9; i++){
            if(i == 4){
                player2 = i;
                player2S[i] = true;
            }else{
                player2S[i] = false;
            }
        }
      
        player2img.src = "media/images/sophie.png";
    
    }else{
        alert("Player already selected");
    }

}
else if (modalP6.checked == true) {
    
    if (!player1S[5] ) {

        for(var i=0; i <=9; i++){
            if(i == 5){
                player2 = i;
                player2S[i] = true;
            }else{
                player2S[i] = false;
            }
        }
        
        player2img.src = "media/images/jon-stark.png";

    }else{
        alert("Player already selected");
    }

}
else if (modalP7.checked == true) {
    
    if (!player1S[6] ) {

        for(var i=0; i <=9; i++){
            if(i == 6){
                player2 = i;
                player2S[i] = true;
            }else{
                player2S[i] = false;
            }
        }
    
        player2img.src = "media/images/khal.png";

    }else{
        alert("Player already selected");
    }

}else if (modalP8.checked == true) {
    
    if (!player1S[7] ) {
        for(var i=0; i <=9; i++){
            if(i == 7){
                player2 = i;
                player2S[i] = true;
            }else{
                player2S[i] = false;
            }
        }

      
        player2img.src = "media/images/jamie.png";

    }else{
        alert("Player already selected");
        
    }
}
else if (modalP9.checked == true) {
    if (!player1S[8]) {

        for(var i=0; i <=9; i++){
            if(i == 8){
                player2 = i;
                player2S[i] = true;
            }else{
                player2S[i] = false;
            }
        }
       
            player2img.src = "media/images/cersie.png";


        }else{
            alert("Player already selected");
    }
}
else if (modalP10.checked == true) {
    if (!player1S[9] ) {

        for(var i=0; i <=9; i++){
            if(i == 9){
                player2 = i;
                player2S[i] = true;
            }else{
                player2S[i] = false;
            }
        }
       
        player2img.src = "media/images/jorah.png";
    
    }else{
        alert("Player already selected");
    }
}
}

function modalBtn(){
if(player1 != null && player2 != null ) {
   
    window.location.href = "board.html?p1="+player1+"&p2="+player2;
}
else{
    alert("please choose the player");
}

}

var cardText = document.getElementsByClassName("card-text");
cardText[0].style.display = "none";
cardText[1].style.display = "none";
cardText[2].style.display = "none";
cardText[3].style.display = "none";
cardText[4].style.display = "none";
cardText[5].style.display = "none";
cardText[6].style.display = "none";
cardText[7].style.display = "none";
cardText[8].style.display = "none";
cardText[9].style.display = "none";

    var isTrue = 9;     
    var anycardtextShowing = new Array(isTrue).fill(false);

function btn_vm(x){

    if(x == 0){
        if(!anycardtextShowing[x]){
        cardText[x].style.display = "block";
        anycardtextShowing[x] = true;
        }else{

            cardText[x].style.display = "none";
            anycardtextShowing[x] = false;
        }
    }else if(x == 1){
        if(!anycardtextShowing[x]){
        cardText[x].style.display = "block";
        anycardtextShowing[x] = true;
        }else{

            cardText[x].style.display = "none";
            anycardtextShowing[x] = false;
        }

    }else if(x == 2){
        if(!anycardtextShowing[x]){
        cardText[x].style.display = "block";
        anycardtextShowing[x] = true;
        }else{

            cardText[x].style.display = "none";
            anycardtextShowing[x] = false;
        }
    }else if(x == 3){
        if(!anycardtextShowing[x]){
        cardText[x].style.display = "block";
        anycardtextShowing[x] = true;
        }else{

            cardText[x].style.display = "none";
            anycardtextShowing[x] = false;
        }
    }else if(x == 4){
        if(!anycardtextShowing[x]){
        cardText[x].style.display = "block";
        anycardtextShowing[x] = true;
        }else{

            cardText[x].style.display = "none";
            anycardtextShowing[x] = false;
        }
    }else if(x == 5){
        if(!anycardtextShowing[x]){
        cardText[x].style.display = "block";
        anycardtextShowing[x] = true;
        }else{

            cardText[x].style.display = "none";
            anycardtextShowing[x] = false;
        }
    }else if(x == 6){
        if(!anycardtextShowing[x]){
        cardText[x].style.display = "block";
        anycardtextShowing[x] = true;
        }else{

            cardText[x].style.display = "none";
            anycardtextShowing[x] = false;
        }
    }else if(x == 7){
        if(!anycardtextShowing[x]){
        cardText[x].style.display = "block";
        anycardtextShowing[x] = true;
        }else{

            cardText[x].style.display = "none";
            anycardtextShowing[x] = false;
        }
    }else if(x == 8){
        if(!anycardtextShowing[x]){
        cardText[x].style.display = "block";
        anycardtextShowing[x] = true;
        }else{

            cardText[x].style.display = "none";
            anycardtextShowing[x] = false;
        }
    }else if(x == 9){
        if(!anycardtextShowing[x]){
        cardText[x].style.display = "block";
        anycardtextShowing[x] = true;
        }else{

            cardText[x].style.display = "none";
            anycardtextShowing[x] = false;
        }
    }
}


var cardTitle = document.getElementsByClassName("card-title");

const urls = [
"https://anapioficeandfire.com/api/characters/583",
"https://anapioficeandfire.com/api/characters/1052",
"https://anapioficeandfire.com/api/characters/1303",
"https://anapioficeandfire.com/api/characters/148",
"https://anapioficeandfire.com/api/characters/957",
"https://anapioficeandfire.com/api/characters/584",
"https://anapioficeandfire.com/api/characters/1346",
"https://anapioficeandfire.com/api/characters/529",
"https://anapioficeandfire.com/api/characters/238",
"https://anapioficeandfire.com/api/characters/1560"

];

// using map() to perform a fetch and handle the response for each url
Promise.all(urls.map((url,index) =>
fetch(url)
.then((response) => {return response.json()
})
.then((result) => {
    updateCardsData(result,index);
})
));



function updateCardsData(data,x){
if(x >= 0 && x <= 9){
    cardTitle[x].innerHTML = data.name; 
    cardText[x].innerHTML = data.titles;    
}
}


