
document.getElementById("btnComparar").addEventListener("click", function() {
    
    // Captura os valores digitados e converte para tipo numérico
    let n1 = Number(document.getElementById("num1").value);
    let n2 = Number(document.getElementById("num2").value);
    let resposta = "";

    
    if (n1 > n2) {
        resposta = `O primeiro número (${n1}) é o maior.`;
    } else if (n2 > n1) {
        resposta = `O segundo número (${n2}) é o maior.`;
    } else {
        resposta = "Os dois números são iguais.";
    }

    
    document.getElementById("resultado").innerText = resposta;
});
