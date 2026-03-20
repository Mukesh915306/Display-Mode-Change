let modeBtn = document.querySelector("#mode");

let currMode = "light";
modeBtn.addEventListener("click", () => {
    if(currMode === "light"){
        currMode = "dark";
        let color = document.querySelector("body");
        color.style.backgroundColor = "black";
    }
    else{
        currMode = "light";
        let color = document.querySelector("body");
        color.style.backgroundColor = "white";
    }

    console.log(currMode);
});