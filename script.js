const feestdagOutput = document.querySelector("#feestdagOutput");

const huidigJaar = new Date().getFullYear();
const url = "https://date.nager.at/api/v3/PublicHolidays/" + huidigJaar + "/NL";

fetch(url)
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        const vandaag = new Date();

        // zoek de eerstvolgende feestdag
        let eerstvolgende = null;

        for (let i = 0; i < data.length; i++) {
            const feestdagDatum = new Date(data[i].date);

            if (feestdagDatum >= vandaag) {
                eerstvolgende = data[i];
                break;
            }
        }

        if (eerstvolgende !== null) {
            feestdagOutput.innerHTML = eerstvolgende.localName + " - " + eerstvolgende.date;
        } else {
            feestdagOutput.innerHTML = "Geen feestdagen meer dit jaar.";
        }
    })
    .catch(function(error) {
        feestdagOutput.innerHTML = "Er is iets fout gegaan.";
        console.log(error);
    });
