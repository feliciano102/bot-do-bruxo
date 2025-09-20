exports.commandCep = async (args, enviarMensagem) => {

    if (args.length < 8 || args.length > 9) {
        await enviarMensagem("Voce precisa digitar um cep valido para consulta!")
        return
    }

    try {

        const response = await fetch(`https://viacep.com.br/ws/${args}/json/`);

        const address = await response.json()

        const cepUser = `Informações sobre o cep ${address.cep}\n\nDDD: ${address.ddd}\nEstado: ${address.uf}\nBairro: ${address.bairro}\nLogradouro: ${address.logradouro}`

        enviarMensagem(cepUser)


    } catch (error) {
        console.log(error)
        await enviarMensagem("Nao foi possivel encontrar este cep, tente novamente!")
    }


}