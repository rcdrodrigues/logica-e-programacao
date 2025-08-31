function somarDoisNumeros (valor1, valor2){
    const resultado = valor1 + valor2;
    return resultado;
}

function calcularMediaDeDoisNumeros (valo1, valor2){
    //1.somar todos os valores
    const resultadoSomaDeDoisvalores = somarDoisNumeros (valo1,valor2);

    //2.Divide pela quantidade de múmeros passados
    const resultadoDaMediaDeDoisValores = resultadoSomaDeDoisvalores /2;

    //3.Retornar o resultado
    return resultadoDaMediaDeDoisValores;
}

module.exports = {
    somarDoisNumeros
}