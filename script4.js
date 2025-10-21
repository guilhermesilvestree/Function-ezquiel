let metroEntrada = Number(prompt('Conversor de metros em centimetros.'))
let cm = convertMemCM(metroEntrada)

function convertMemCM(metro) {
    let cmConvertido = metro * 100
    alert('A conversão foi de: ' + cmConvertido)
    return cmConvertido
}