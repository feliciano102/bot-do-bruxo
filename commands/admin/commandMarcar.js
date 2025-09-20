exports.commandMarcar = async ( isAdmin, isBotAdmin, args, sock, from, enviarMensagem) =>{
  
           if(!isAdmin){
                enviarMensagem("voce precisa ser adm")
                return
              }
              
            if(!isBotAdmin){
              enviarMensagem("O bot precisa ser adm")
              return
            }
  
  const {participants} = await sock.groupMetadata(from)
  
  if(!args.length){
    enviarMensagem("Digite o motivo")
    return
  }
  
  let marcacaoText = `atencao\nMotivo: ${args}\n\n`
  
  const marcarMembros = participants?.map(participant => participant.id) || []
  
  const marcarMembrosNoId = marcarMembros.map(item => "@" + item.replace(/@s.whatsapp.net/g, ""))
  
marcacaoText += marcarMembrosNoId.join("\n")

enviarMensagem(marcacaoText, marcarMembros)
  
  
  
}