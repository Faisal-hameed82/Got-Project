function getUrlVars() {
    var vars = {};
    var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi, function(m,key,value) {
        vars[key] = value;
    });
    return vars;
}

var winner =  getUrlVars()["wp"]; 
var win =  getUrlVars()["p"]; 

var won = document.getElementById("won"); 
if(winner != "" || winner != null){
  won.innerHTML = "Player " + win + " Wins";
    showWinner(winner);   
}


showWinner (winner);
function showWinner(fp){

    var g1 = document.getElementById("winner"); 
      
    
    if(fp == 0)     { g1.src = "media/images/jon-snow.png"; }
    else if(fp == 1){ g1.src = "media/images/tyrian.png"; }
    else if(fp == 2){ g1.src = "media/images/dynerios.png"; } 
    else if(fp == 3){ g1.src = "media/images/aria.png"; } 
    else if(fp == 4){ g1.src = "media/images/sophie.png"; }
    else if(fp == 5){ g1.src = "media/images/jon-stark.png"; }
    else if(fp == 6){ g1.src = "media/images/khal.png"; }
    else if(fp == 7){ g1.src = "media/images/jamie.png"; }
    else if(fp == 8){ g1.src = "media/images/cersie.png"; }
    else if(fp == 9){ g1.src = "media/images/jorah.png"; } 
    
    
}
