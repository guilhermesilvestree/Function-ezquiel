let metroEntrada = Number(prompt('Conversor de metros em centimetros.'))
let cm = convertMemCM(metroEntrada)
let condicao = prompt('Deseja converter M em MM (s)/(n)')


if (condicao === 's') {
    let mm = convertCMemMM(cm)
    console.log(mm)
} else {
    console.log('OK!')
}

function convertMemCM(metro) {
    let cmConvertido = metro * 100
    alert('A conversão foi de: ' + cmConvertido)
    return cmConvertido
}

function convertCMemMM(cm) {
    let mmConvertido = cm * 10
    alert('A conversão de Centrimetro em Milimetro foi de: ' + mmConvertido)
    return mmConvertido
}