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

let produtoCaro = produtos[0];

for (let i = 1; i < produtos.length; i++) {
    if (produtos[i].preçoProduto > produtoCaro.preçoProduto) {
        produtoCaro = produtos[i];
    }
}

alert(`O produto mais caro é ${produtoCaro.nomeProduto} com o preço de R$${produtoCaro.preçoProduto.toFixed(2)}`);
 
let produtoBarato = produtos[0];

for (let i = 1; i < produtos.length; i++) {
    if (produtos[i].preçoProduto < produtoBarato.preçoProduto) {
        produtoBarato = produtos[i];
    }
}

alert(`O produto mais barato é ${produtoBarato.nomeProduto} com o preço de R$${produtoBarato.preçoProduto.toFixed(2)}`);