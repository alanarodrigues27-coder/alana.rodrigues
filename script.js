let sort = Math.floor(Math.random()*100)+1;
console.log(sort);
let tentativas = 5;
document.getElementById("chances").innerHTML = "Tentativas: " + tentativas;

function clique(){
    let valor = document.getElementById("input").value;
    let saida = document.getElementById("output");

    if(valor > 0 && valor <=100){
        if(valor == sort){
            saida.innerHTML = "Acertou";
        } if (valor < sort){
            saida.innerHTML = " O numero sorteado é maior";
        } if (valor > sort){
            saida.innerHTML = " O numero sorteado é menor";
        }
    } else {
        saida.innerHTML = "Está fora do intervalo";
    }

    tentativas--;
    document.getElementById("chances").innerHTML = "Tentativas: " + tentativas;
    if (tentativas > 0){

    }

}