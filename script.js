let saldo = 1000.00 // guarda um valor que pode mudar por isso se usa "let"


const $inputSaque = document.getElementById('valorsaque')
const displaySaldo= document.getElementById('saldo')
const displayMensagem= document.getElementById('mensagem')

displaySaldo.innerText = saldo // mostra o valor do saldo

function realizarsaque(){
    
    //console.log($input.value) // mostra no console o valor dentro do input
    const valorASacar = Number($inputSaque.value)

    // impede que mude para texto || impede que o usuario saque numeros negativos
    if(isNaN (valorASacar) || valorASacar < 0){
        displayMensagem.innerText= ("Valor digitado inválido")
        return
    }

    // condição para quando o saque for maior que o saldo atual
    if( valorASacar > saldo){
        console.log(" Saldo insuficiente.") // mostra essa mensagem no console
        
       displayMensagem.innerText = "saldo insuficiente" // mensagem
    }

    else{
        console.log("\n Saldo suficiente.") // mostra essa mensagem no console

        console.log("antes", saldo) // mostra valor do saldo
        saldo = saldo - valorASacar
        console.log("depois", saldo) // mostra valor do saldo

       displayMensagem.innerText = "saldo retirado" // mensagem
    }


    displaySaldo.innerText = saldo.toFixed(2) // mostra o valor do saldo | fixa 2 casas depois da virgula 
    

    return
}

