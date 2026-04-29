function mudarlogo(){
    let select = document.querySelector(".para").value;
    let mudarsimbolo = document.querySelector("#dolar");
    let mudardolar = document.querySelector("#euros");
    if (select == "EUR") {
        let mudarimagem = document.querySelector("#change-image");
        mudarimagem.src = "./img/euro.png";
        mudarsimbolo.innerText = "€";
        mudardolar.innerText = "Euro";
    } else {
        let mudarimagem = document.querySelector("#change-image");
        mudarimagem.src = "./img/usa.png";
        mudarsimbolo.innerText = "US$";
        mudardolar.innerText = "Dólar Americano";
    }
}

document.querySelector(".para").addEventListener("change", mudarlogo);

let moeda = document.querySelector("button");

function converter() {
    let selecao = document.querySelector(".para").value;
    let valor = document.querySelector(".saldo").value;
    conversao = valor * 5.25;
    document.getElementById("real").innerText = "R$" + valor;
    let resultado = document.querySelector("#dolar");
    resultado.innerText = "US$" + conversao.toFixed(2);
     if (selecao == "EUR") {
        let mudarimagem = document.querySelector("#change-image");
        let labelEuros = document.querySelector("#euros");
        mudarimagem.src = "./img/euro.png";
        labelEuros.innerText = "Euro";
        conversao = valor * 5.02;
        resultado.innerText = "R$" + conversao.toFixed(2);
        conversao = valor * 5.86;
        resultado.innerText = "€" + conversao.toFixed(2);

    }
}
moeda.addEventListener("click",converter);



