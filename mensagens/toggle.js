const fs = require("fs");
const { setupMessagingServices } = require("../messagingServices/setupMessagingServices.js");
const { extractMessages } = require("../extractMessages");

exports.toggle = async (messageDetails, sock, jsonFile, modo, jsonFilePath) => {

  const { from, args } = await extractMessages(messageDetails, sock);

  const { enviarMensagem } = setupMessagingServices(sock, from, messageDetails)

  const isActive = jsonFile.includes(from)

  if (args[0] !== "1" && args[0] !== "0") {
    await enviarMensagem("Digite 1 para ativar e zero para desativar!")
    return
  }

  if (args[0] == "1" && isActive) {
    await enviarMensagem(`O modo ${modo} ja esta ativo!`)
    return
  }

  if (args[0] == "1" && !isActive) {
    await enviarMensagem(`o modo ${modo} foi ativado`)
    jsonFile.push(from)
    fs.writeFileSync(jsonFilePath, JSON.stringify(jsonFile))

  }

  if (args[0] == "0" && !isActive) {
    await enviarMensagem(`o modo ${modo} ja esta desativado`)
    return
  }

  if (args[0] == "0") {
    const groupIndex = jsonFile.indexOf(from);
    jsonFile.splice(groupIndex, 1)

    fs.writeFileSync(jsonFilePath, JSON.stringify(jsonFile))

    await enviarMensagem(`o modo ${modo} foi desativado!`)
  }


}