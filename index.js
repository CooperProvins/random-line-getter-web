function buttonClick() {
    var lineList = document.getElementsByTagName("textarea")[0].value.split("\n").filter(Boolean);
    if (lineList.length > 1) {
        let chosenLine = document.getElementById("chosenLine");
        if (chosenLine === null) {
            chosenLine = document.createElement("p");
            chosenLine.id = "chosenLine";
            chosenLine.classList.add("largeElement", "shadow", "pop-In");
        }
        chosenLine.innerText = lineList[Math.floor(Math.random()*lineList.length)];
        document.getElementsByTagName("main")[0].appendChild(chosenLine)
    }
    else {
        var button = document.getElementsByTagName("button")[0];
        button.classList.remove("error-shake");
        void button.offsetWidth;
        button.classList.add("error-shake");
    }
}
