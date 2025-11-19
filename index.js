//Du ska hålla i en e-sports turnering, och vill skapa en webbapplikation för att bjuda in spelare som vill delta. 
// Du ska skapa två lag som kan ha max 5  spelare i varje lag - Lag A och Lag B.

//Ovanför listorna av spelare ska lagnamnet stå. 
// Ovanför varje lagnamn ska det även finnas ett textfält med en knapp där det står “Change Team name”, 
// som du kan klicka på för att ändra lagnamnen till valfritt namn.

//Skapa ett inputfält där du kan skriva in spelarnas namn, och en knapp bredvid med texten “Add player”.

//När en spelares namn läggs till, läggs spelaren till i Lag A tills att laget är fullt (max 5 spelare).

//Om Lag A är fullt när en spelare läggs till, placeras personen i Lag B.

//Om bägge lagen är fulla, ska det inte gå att lägga till fler spelare.

//Bredvid varje spelare ska det finnas en knapp där det står “Leave Team”, som tar bort spelaren från laget.

//(Svår) Bredvid varje spelare ska det också finnas en knapp där det står “Change Team”, som flyttar spelaren till motståndarlaget, men endast om det finns plats.

//(Svår) - Lägg till en knapp för att redigera en spelares namn.

let teamButton1 = document.querySelector(".team1button");
let teamButton2 = document.querySelector(".team2button");
let teamName1 = document.querySelector(".team1")
let teamName2 = document.querySelector(".team2")
let teamContainer1 = document.querySelector(".team1container")
let teamContainer2 = document.querySelector(".team2container")


teamButton1.addEventListener("click", () => {
    let teamInput1 = document.querySelector(".team1input").value;
    teamName1.innerText = teamInput1;
    teamContainer1.append(teamName1);
})

teamButton2.addEventListener("click", () => {
    let teamInput2 = document.querySelector(".team2input").value;
    teamName2.innerText = teamInput2;
    teamContainer2.append(teamName2);
})

let playerButton = document.querySelector(".playerbutton");
let playerList1 = document.querySelector(".playerlist1");
let playerList2 = document.querySelector(".playerlist2");
let fullTeam = 0;

playerButton.addEventListener( "click", () => {
    let playerInput = document.querySelector(".playerinput").value;
    let playerLi = document.createElement("li");
    let playerDel = document.createElement("button");
    let changeTeam1 = document.createElement("button");
    let changeTeam2 = document.createElement("button");
    playerDel.innerText = "Bench player";
    changeTeam1.innerText = "Change team";
    changeTeam2.innerText = "Change team";
    playerLi.style.marginBottom = "10px"
    playerDel.style.marginLeft = "25px"; 
    playerDel.style.marginRight = "25px"; 
    playerLi.innerText = playerInput
    if (fullTeam < 10) {
        if (fullTeam < 5) {
            playerList1.append(playerLi);
        } else {
            playerList2.append(playerLi);
        }
    } else {
        alert("Teams are full!")
    }
    playerLi.append(playerDel);
    if (fullTeam < 5) { 
        playerLi.append(changeTeam1)
    } else {
        playerLi.append(changeTeam2)
    }
    playerDel.addEventListener("click", () => {
        playerLi.remove();
        fullTeam--;
        fullTeam--;
    })

    changeTeam1.addEventListener("click", () => {
        if (fullTeam < 10) {
            playerLi.remove()
            playerList2.append(playerLi);
        }
    })

    changeTeam2.addEventListener("click", () => {
        if (fullTeam < 10) {
            playerLi.remove()
            playerList1.append(playerLi);
        }
    })
    fullTeam++;
})


