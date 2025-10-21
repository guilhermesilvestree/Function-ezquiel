
function SolicitarRespostas() {
    let nome = prompt('Digite seu nome')

    let resposta = prompt('Digite sua você está bem? (sim/não)').toLowerCase() 
    olaAnonimo(nome, resposta)
}

function olaAnonimo(nome, humor) {
    if (nome === '' || humor === '') {
        SolicitarRespostas()
    }

    console.log(`Seja bem vindo! ${nome}`)
    VerificarEstar(humor)  
}

function VerificarEstar(resp) { 
    if (resp === 'sim' || resp === 's') {
        alert('Que otimo! estou aqui se precisa.')
    } else if (resp === 'não' || resp === 'nao' || resp === 'n') {
        alert('Que pena! espero que fique bem!')
    } else {
        alert('Me desculpa, não entendi sua resposta!')
        SolicitarRespostas()
    }
}

SolicitarRespostas()

