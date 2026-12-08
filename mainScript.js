let italKod = null;
let meret = null;
let egyenleg = 500;
let ar = 0;

const outputText = document.querySelector('.outputText');

function Kave1() {
    italKod = "K1";
    italvalasztas();
    document.querySelector('.termek').style.display = "none";
    document.querySelector('.meret').style.display = "inline";
}

function Kave2() {
    italKod = "K2";
    italvalasztas();
    document.querySelector('.termek').style.display = "none";
    document.querySelector('.meret').style.display = "inline";
}

function Tea1() {
    italKod = "T1";
    italvalasztas();
    document.querySelector('.termek').style.display = "none";
    document.querySelector('.meret').style.display = "inline";
}

function small() {
    meret = "S";
    meretvalasztas();
    arszamolas();
    document.querySelector('.meret').style.display = "none";
}

function mid() {
    meret = "M";
    meretvalasztas();
    arszamolas();
    document.querySelector('.meret').style.display = "none";
}

function large() {
    meret = "L";
    meretvalasztas();
    arszamolas();
    document.querySelector('.meret').style.display = "none";
}

function italvalasztas() {
    switch (italKod) { //ár meghatározás
        case "K1":
            ar = 450;
            console.log("Espresso -", ar, "Ft");
            break;
        case "K2":
            ar = 650;
            console.log("Capuccino -", ar, "Ft");
            break;
        case "T1":
            ar = 400;
            console.log("Zöld tea -", ar, "Ft");
            break;
        default:
            outputText.innerHTML = "Érvénytelen italkód!";
    }
}

function meretvalasztas() {
    if (ar > 0) {
        switch (meret) {
            case "S":
            case "kicsi":
                break;
            case "M":
            case "közepes":
                ar += 150;
                break;
            case "L":
            case "nagy":
                ar += 300;
                break;
            default:
                outputText.innerHTML = "Ismeretlen méret, kicsi (S) mérettel számolunk!";
                meret = "S";
        }
    }
}

function arszamolas() {
    outputText.innerHTML = `<b>Fizetendő összeg:</b> ${ar} Ft`;

    if (egyenleg >= ar) {
        egyenleg -= ar;
        outputText.innerHTML += `<br><b>Megmaradt egyenleg:</b> ${egyenleg} Ft`;
    }
    else {
        outputText.innerHTML += `<br><br><b>Nincs elég egyenleged!<br>Hiányzó összeg:</b> ${ar - egyenleg} Ft`;
    }
}