function buttonClick() {
    let chosenLine = document.getElementById("chosenLine");
    if (chosenLine === null) {
        chosenLine = document.createElement("p");
        chosenLine.id = "chosenLine";
        chosenLine.className = "largeElement";
    }
    var lineList = document.getElementsByTagName("textarea")[0].value.split("\n").filter(Boolean);
    chosenLine.innerText = lineList[Math.floor(Math.random()*lineList.length)];
    if (lineList.length > 0) document.getElementsByTagName("main")[0].appendChild(chosenLine);
}