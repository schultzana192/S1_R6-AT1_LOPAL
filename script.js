let produtos = [];

for (let i = 0; i < 5; i++) {
    let nomePro;

    while (true){
        nomePro = prompt("Digite o nome do produto");
        if (nomePro.trim() == "") {
            alert("nome invalido");
     }else {
        break;
     } 
    }
        
   let preço; 

    while (true){
        preço = Number(prompt("Digite o preço do produto"));

        if (isNaN(preço)){
            alert("você não digitou um número");
        } else {
            break;
        }
    }

    produtos[i] = {
        nomeProduto: nomePro,
        preçoProduto: preço
    }
}


let mensagem = "=== PRODUTOS E SOMA ===\n\n\n\n";

for (let i = 0; i < produtos.length; i++) {
    mensagem += "produto: "+produtos[i].nomeProduto + "\n";
    mensagem += "preço: R$"+produtos[i].preçoProduto + "\n";
    mensagem += "------------------\n";

}
let soma = 0;

for (let i = 0; i < produtos.length; i++) {
    soma += produtos[i].preçoProduto;
}

mensagem += `Soma dos preços: R$${soma}`;
alert(mensagem);