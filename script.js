const btnSteen = document.querySelector("#btnSteen");
const btnPapier = document.querySelector("#btnPapier");
const btnSchaar = document.querySelector("#btnSchaar");

const spelerOutput = document.querySelector("#spelerOutput");
const computerOutput = document.querySelector("#computerOutput");
const resultaatOutput = document.querySelector("#resultaatOutput");

let spelerKeuze;

btnSteen.addEventListener("click", function(event) {
    spelerKeuze = "steen";
    spelerOutput.innerHTML = spelerKeuze;

    const getal = Math.floor(Math.random() * 3) + 1;
    let computerKeuze;

    if (getal === 1) {
        computerKeuze = "steen";
    } else if (getal === 2) {
        computerKeuze = "papier";
    } else {
        computerKeuze = "schaar";
    }

    computerOutput.innerHTML = computerKeuze;

    if (spelerKeuze === computerKeuze) {
        resultaatOutput.innerHTML = "Gelijkspel!";
    } else if (spelerKeuze === "steen" && computerKeuze === "schaar") {
        resultaatOutput.innerHTML = "Jij wint!";
    } else {
        resultaatOutput.innerHTML = "Computer wint!";
    }
});

btnPapier.addEventListener("click", function(event) {
    spelerKeuze = "papier";
    spelerOutput.innerHTML = spelerKeuze;

    const getal = Math.floor(Math.random() * 3) + 1;
    let computerKeuze;

    if (getal === 1) {
        computerKeuze = "steen";
    } else if (getal === 2) {
        computerKeuze = "papier";
    } else {
        computerKeuze = "schaar";
    }

    computerOutput.innerHTML = computerKeuze;

    if (spelerKeuze === computerKeuze) {
        resultaatOutput.innerHTML = "Gelijkspel!";
    } else if (spelerKeuze === "papier" && computerKeuze === "steen") {
        resultaatOutput.innerHTML = "Jij wint!";
    } else {
        resultaatOutput.innerHTML = "Computer wint!";
    }
});

btnSchaar.addEventListener("click", function(event) {
    spelerKeuze = "schaar";
    spelerOutput.innerHTML = spelerKeuze;

    const getal = Math.floor(Math.random() * 3) + 1;
    let computerKeuze;

    if (getal === 1) {
        computerKeuze = "steen";
    } else if (getal === 2) {
        computerKeuze = "papier";
    } else {
        computerKeuze = "schaar";
    }

    computerOutput.innerHTML = computerKeuze;

    if (spelerKeuze === computerKeuze) {
        resultaatOutput.innerHTML = "Gelijkspel!";
    } else if (spelerKeuze === "schaar" && computerKeuze === "papier") {
        resultaatOutput.innerHTML = "Jij wint!";
    } else {
        resultaatOutput.innerHTML = "Computer wint!";
    }
});
