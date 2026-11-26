if("serviceWorker" in navigator) {
    window.addEventListener("load", ()=> {
        navigator.serviceWorker.register("sw.js")
        .then(registration => {
            console.log("SW registerd");
        })
        .catch(error => {
            console.log("SW registration failed: ", error);
        });
    });
}

function pocitej() {
    //konstanty pro operandy
    //rovnou nactene stringy prevedeme na float
    const op1 = parseFloat(document.getElementById("operand1").value);
    const op2 = parseFloat(document.getElementById("operand2").value);

    //stahneme i operaci - ta nam staci jako string
    const operace = document.getElementById("operace").value;

    //promenna pro vysledek
    let vysledek;

    //kontrolni vypis 
    console.log("oper1: " + op1);
    console.log("oper2: " + op2);
    console.log("operace: " + operace);
    
    //kontrola vstupu
    if(isNaN(op1) || isNaN(op2)) {
        //minimanlne jeden operand je NaN -> chyba
        vysledek = "Neplatne vstupy";
    } else if((operace === "divide") && (op2 === 0)) {
        vysledek = "Nelze delit nulou";
    } else {
        //mam oba operandy -> mohu pocitat
        switch(operace) {
            case "add":
                vysledek = op1 + op2;
                break;
            case "subtract":
                vysledek = op1 - op2;
                break;
            case "multiply":
                vysledek = op1 * op2;
                break;
            case "divide":
                vysledek = op1 / op2;
                break;
        }
    }

    //vypis vysledku
    document.getElementById("vysledek").innerText = vysledek;   

}