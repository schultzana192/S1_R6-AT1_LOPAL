let numero = [];

for (let i = 0; i < 5; i++) {
    let entrada

    while (true) {
        entrada = prompt("Digite o número");

        if (isNaN(entrada)) {
            alert("você não digitou um número");
        } else {
            break;
        }
    } 

    numero[i] = {
        valor: Number(entrada)
    }
}


let mensagem = "Digite os números: \n\n";

for (let i = 0; i < numero.length; i++) {
    mensagem += `${i + 1}º número: ${numero[i].valor}\n`;
    mensagem += "------------------\n";
}
alert(mensagem);