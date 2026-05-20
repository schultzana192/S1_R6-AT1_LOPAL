let persona = [];

for (let i = 0; i < 3; i++) {
    let nome;

    while (true){
        nome = prompt("Digite o nome do personagem");

        if (nome.trim() == "") {
            alert("nome invalido");
     }else {
        break; 
     } 
    }
        
   let obra; 

    while (true){
        obra = prompt("coloque o nome da obra");

        if (obra.trim() == "") {
            alert("nome da obra invalido");
        } else {
            break;
        }
    }

    let tipo;

    while (true){
        tipo = prompt("coloque o tipo da obra(filme/série/jogo)");

        if (tipo.trim() == "") {
            alert("tipo invalido");
        } else {
            break;
        }
    }

    persona[i] = {
        nomePersona: nome,
        obraNome: obra,
        tipoObra: tipo
    }
}


let mensagem = "=== TIPOS ===\n\n";

for (let i = 0; i < persona.length; i++) {
    mensagem += "nome: "+persona[i].nomePersona + "\n";
    mensagem += "obra: "+persona[i].obraNome + "\n";
    mensagem += "tipo: "+persona[i].tipoObra + "\n";
    mensagem += "------------------\n";

}
alert(mensagem);