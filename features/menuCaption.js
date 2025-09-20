const { PREFIX, BOT_NAME } = require("../settings.json")

exports.menuCaption = (userName) =>{
  return`
≥ Bot: ${BOT_NAME}
≥ Prefix: ${PREFIX} 
≥ Usuário: ${userName}

*Usuarios*

→ ${PREFIX}Cep
→ ${PREFIX}Ping
→ ${PREFIX}Perfil
→ ${PREFIX}Correio

*Brincadeiras*
→ ${PREFIX}Beijar @
→ ${PREFIX}Advinhar

*Administrador*

→ ${PREFIX}Ban
→ ${PREFIX}Deletar
→ ${PREFIX}BemVindo
→ ${PREFIX}MarcarTodos
`
}