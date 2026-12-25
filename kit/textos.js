/* gerado por juntar.js; edite os .json */
const TEXTOS = {
 "pt": {
  "titulo": "Antes de dar a senha à sua IA",
  "lead": "Marque o que você pensa em entregar ao assistente, ou o que já entregou. A página mostra a resposta e o que fazer. Ela não pede nenhuma senha.",
  "modos": {
   "penso": "Estou pensando em dar",
   "dei": "Já dei"
  },
  "assistente": "Qual assistente?",
  "outro": "Outro",
  "marque": "Marque pelo menos um item.",
  "respostas": {
   "nao": "NÃO ENTREGUE",
   "olhando": "SÓ COM VOCÊ OLHANDO",
   "pode": "PODE PEDIR"
  },
  "itens": {
   "banco": {
    "nome": "A senha do banco",
    "porque": "Senha não se compartilha, nem com programa. Quem tem a senha entra sem você.",
    "troca": "Abra o banco você mesmo. Se quiser ajuda com as contas, copie só os números, sem agência, conta nem senha."
   },
   "codigo": {
    "nome": "O código que chega no celular",
    "porque": "Esse código é a segunda tranca. Entregue junto com a senha, ele abre a porta inteira.",
    "troca": "Digite o código só no site ou no aplicativo oficial."
   },
   "cartao": {
    "nome": "Os dados do cartão",
    "porque": "A própria OpenAI avisa: nunca cole dados de pagamento na conversa.",
    "troca": "Deixe a IA escolher o produto. Quem paga é você, na página da loja."
   },
   "senha": {
    "nome": "A senha do e-mail ou de outro site",
    "porque": "Senha escrita na conversa fica no histórico. E quem entra no seu e-mail pode pedir senha nova de outros sites.",
    "troca": "Se precisar mesmo entrar num site, use o formulário de login seguro do assistente, nunca a conversa."
   },
   "logado": {
    "nome": "O banco já aberto, para ele mexer",
    "porque": "A Anthropic desaconselha fortemente usar o Claude no navegador para cuidar de contas financeiras.",
    "troca": "Peça que ele explique o passo a passo. Quem clica é você."
   },
   "assinatura": {
    "nome": "Assinar um contrato por mim",
    "porque": "Contrato e documento legal também estão na lista do que a Anthropic desaconselha deixar com o Claude no navegador.",
    "troca": "Peça um resumo e as dúvidas a levantar. Leia e assine você."
   },
   "apps": {
    "nome": "Ligar meu e-mail, agenda ou arquivos",
    "porque": "Ligado o aplicativo, ele alcança o que está lá dentro. A OpenAI recomenda dar só o acesso que a tarefa precisa.",
    "troca": "Ligue um aplicativo por vez e desligue quando a tarefa acabar."
   },
   "compra": {
    "nome": "Fazer uma compra ou reserva",
    "porque": "O assistente deve pedir a sua confirmação antes de pagar. Confirmar sem ler é o mesmo que não ter confirmação.",
    "troca": "Confira loja, valor e endereço antes de dizer sim."
   },
   "segredo": {
    "nome": "Contar uma dor ou um segredo",
    "porque": "Com a memória ligada, o que você conta pode ser guardado. Apagar a conversa nem sempre apaga a memória.",
    "troca": "Use a conversa temporária (ChatGPT) ou anônima (Claude) e não cite nomes."
   },
   "tarefa": {
    "nome": "Pesquisar, resumir ou escrever, sem entrar em conta nenhuma",
    "porque": "Sem senha e sem conta aberta, não há porta para fechar depois.",
    "troca": "Só confira o resultado antes de usar."
   }
  },
  "tInstead": "Em vez disso",
  "tFonte": "Fonte",
  "tPlano": "Se você já entregou, faça nesta ordem",
  "tPlanoSub": "Primeiro feche a porta e confira o dinheiro. Depois limpe o que ficou.",
  "nadaAFazer": "Nada para desfazer aqui.",
  "copiar": "Copiar a minha lista",
  "copiado": "Lista copiada",
  "passos": {
   "trocar": {
    "nome": "Troque a senha",
    "como": "No site ou aplicativo oficial. Se você usa a mesma senha em outro lugar, troque lá também."
   },
   "cartao": {
    "nome": "Fale com o banco sobre o cartão",
    "como": "Pelo aplicativo ou pelo telefone que está no verso do cartão. Pergunte sobre bloquear e pedir outro."
   },
   "fatores": {
    "nome": "Ligue a verificação em duas etapas",
    "como": "Assim, só a senha não basta para entrar."
   },
   "sessao": {
    "nome": "Feche a sessão que ficou aberta",
    "como": {
     "chatgpt": "No ChatGPT: Configurações, Navegador na nuvem, Dados do navegador, Cookies. Apagar os dados do site encerra o login.",
     "claude": "Saia da conta no próprio site. Se usou a extensão do Claude no Chrome: ícone do Claude, três pontos, \"Extension settings\" (configurações da extensão). Ali você retira a permissão do site.",
     "outro": "Saia da conta no site e procure, na segurança da conta, a opção de encerrar as outras sessões."
    }
   },
   "desligarapp": {
    "nome": "Desligue o aplicativo",
    "como": "Desconecte nas configurações do assistente. Se ligou a conta Google, abra a página de aplicativos vinculados do Google e exclua o vínculo. Isso não apaga o que o aplicativo já recebeu."
   },
   "documento": {
    "nome": "Leia o que foi assinado",
    "como": "Guarde uma cópia e fale com a outra parte. Se envolve dinheiro ou prazo, procure um advogado."
   },
   "apagar": {
    "nome": "Apague a memória e também a conversa",
    "como": {
     "chatgpt": "No ChatGPT: Configurações, Personalização, Memória. Apague o item e depois a conversa em que você contou. Uma coisa não apaga a outra.",
     "claude": "No Claude: Settings, Your Claude, Claude's memory. Apague o item e depois a conversa. Uma coisa não apaga a outra.",
     "outro": "Procure a memória nas configurações. Apague o item e depois a conversa em que você contou."
    }
   },
   "extrato": {
    "nome": "Confira o extrato",
    "como": "Olhe os lançamentos recentes e ligue o aviso de movimentação. Se algo não foi você, fale com o banco na hora."
   }
  },
  "rodape": "Nada do que você marca sai do seu aparelho. Orientação geral, não é serviço do banco nem das empresas citadas. Caminhos dos menus segundo as páginas oficiais em 25/12/2026; eles podem mudar.",
  "guia": "Ver o guia",
  "itensDei": {
   "logado": "O banco aberto, para ele mexer",
   "assinatura": "Deixei assinar um contrato",
   "apps": "Liguei meu e-mail, agenda ou arquivos",
   "compra": "Deixei fazer uma compra ou reserva",
   "segredo": "Contei uma dor ou um segredo",
   "tarefa": "Só pedi pesquisa, resumo ou texto, sem conta nenhuma"
  },
  "tDinheiro": "Saiu dinheiro que não foi você? Fale com o banco antes de tudo, pelo aplicativo ou pelo telefone do verso do cartão.",
  "ver": "Ver a minha lista",
  "desc": "Marque o que você pensa em entregar ao assistente, ou o que já entregou. A página mostra a resposta e o que fazer. Ela não pede nenhuma senha."
 },
 "en": {
  "titulo": "Before you give your AI your password",
  "lead": "Check what you are thinking of handing to the assistant, or what you have already handed over. The page shows the answer and what to do. It does not ask for any password.",
  "modos": {
   "penso": "I'm thinking of giving it",
   "dei": "I already gave it"
  },
  "assistente": "Which assistant?",
  "outro": "Other",
  "marque": "Check at least one item.",
  "respostas": {
   "nao": "DON'T HAND IT OVER",
   "olhando": "ONLY WHILE YOU WATCH",
   "pode": "OK TO ASK"
  },
  "itens": {
   "banco": {
    "nome": "Your bank password",
    "porque": "A password is not something you share, not even with a program. Whoever has the password can get in without you.",
    "troca": "Open the bank yourself. If you want help with the math, copy only the numbers, without account numbers or passwords."
   },
   "codigo": {
    "nome": "The code sent to your phone",
    "porque": "This code is the second lock. Handed over together with the password, it opens the whole door.",
    "troca": "Type the code only on the official website or app."
   },
   "cartao": {
    "nome": "Your card details",
    "porque": "OpenAI itself warns: never paste payment details into the chat.",
    "troca": "Let the AI pick the product. You are the one who pays, on the store's page."
   },
   "senha": {
    "nome": "The password for your email or another site",
    "porque": "A password typed into the chat stays in the history. And whoever gets into your email can ask for a new password on other sites.",
    "troca": "If you really need to sign in to a site, use the assistant's secure login form, never the chat."
   },
   "logado": {
    "nome": "Your bank already open, for it to use",
    "porque": "Anthropic strongly advises against using Claude in the browser to handle financial accounts.",
    "troca": "Ask it to explain the steps one by one. You are the one who clicks."
   },
   "assinatura": {
    "nome": "Signing a contract for me",
    "porque": "Contracts and legal documents are also on the list of things Anthropic advises against leaving to Claude in the browser.",
    "troca": "Ask for a summary and the questions you should raise. Read and sign it yourself."
   },
   "apps": {
    "nome": "Connecting my email, calendar or files",
    "porque": "Once the app is connected, the assistant can reach what is inside it. OpenAI recommends giving only the access the task needs.",
    "troca": "Connect one app at a time and disconnect it when the task is done."
   },
   "compra": {
    "nome": "Making a purchase or a booking",
    "porque": "The assistant should ask for your confirmation before paying. Confirming without reading is the same as having no confirmation.",
    "troca": "Check the store, the amount and the address before you say yes."
   },
   "segredo": {
    "nome": "Sharing something painful or a secret",
    "porque": "With memory turned on, what you share can be saved. Deleting the chat does not always delete the memory.",
    "troca": "Use a temporary chat (ChatGPT) or an incognito chat (Claude) and don't mention names."
   },
   "tarefa": {
    "nome": "Researching, summarizing or writing, without signing in to any account",
    "porque": "With no password and no open account, there is no door to close afterwards.",
    "troca": "Just check the result before you use it."
   }
  },
  "tInstead": "Instead",
  "tFonte": "Source",
  "tPlano": "If you already handed it over, do this in order",
  "tPlanoSub": "First close the door and check your money. Then clean up what was left behind.",
  "nadaAFazer": "Nothing to undo here.",
  "copiar": "Copy my list",
  "copiado": "List copied",
  "passos": {
   "trocar": {
    "nome": "Change the password",
    "como": "On the official website or app. If you use the same password somewhere else, change it there too."
   },
   "cartao": {
    "nome": "Talk to your bank about the card",
    "como": "Through the app or the phone number on the back of the card. Ask about blocking it and getting a new one."
   },
   "fatores": {
    "nome": "Turn on two-step verification",
    "como": "That way, the password alone is not enough to get in."
   },
   "sessao": {
    "nome": "Close the session that was left open",
    "como": {
     "chatgpt": "In ChatGPT: Settings, Cloud browser, Browser data, Cookies. Deleting the site's data ends the login.",
     "claude": "Sign out of the account on the site itself. If you used the Claude extension in Chrome: Claude icon, three dots, \"Extension settings\". There you revoke the site's permission.",
     "outro": "Sign out of the account on the site and look, in the account's security settings, for the option to end other sessions."
    }
   },
   "desligarapp": {
    "nome": "Disconnect the app",
    "como": "Disconnect it in the assistant's settings. If you connected your Google account, open Google's linked apps page and remove the link. This does not delete what the app has already received."
   },
   "documento": {
    "nome": "Read what was signed",
    "como": "Keep a copy and talk to the other party. If it involves money or a deadline, see a lawyer."
   },
   "apagar": {
    "nome": "Delete the memory and the chat too",
    "como": {
     "chatgpt": "In ChatGPT: Settings, Personalization, Memory. Delete the item and then the chat where you shared it. One does not delete the other.",
     "claude": "In Claude: Settings, Your Claude, Claude's memory. Delete the item and then the chat. One does not delete the other.",
     "outro": "Look for memory in the settings. Delete the item and then the chat where you shared it."
    }
   },
   "extrato": {
    "nome": "Check your statement",
    "como": "Look at the recent transactions and turn on activity alerts. If something wasn't you, contact the bank right away."
   }
  },
  "rodape": "Nothing you check leaves your device. This is general guidance, not a service of the bank or of the companies mentioned. Menu paths are based on the official pages as of December 25, 2026; they may change.",
  "guia": "See the guide",
  "itensDei": {
   "logado": "My bank already open, for it to use",
   "assinatura": "I let it sign a contract",
   "apps": "I connected my email, calendar or files",
   "compra": "I let it make a purchase or a booking",
   "segredo": "I shared something painful or a secret",
   "tarefa": "I only asked for research, summaries or writing, with no account"
  },
  "tDinheiro": "Is money missing that you didn't send? Contact your bank before anything else, through the app or the phone number on the back of your card.",
  "ver": "See my list",
  "desc": "Check what you are thinking of handing to the assistant, or what you have already handed over. The page shows the answer and what to do. It does not ask for any password."
 },
 "es": {
  "titulo": "Antes de darle la contraseña a tu IA",
  "lead": "Marca lo que piensas entregarle al asistente, o lo que ya le entregaste. La página muestra la respuesta y qué hacer. No pide ninguna contraseña.",
  "modos": {
   "penso": "Estoy pensando en darlo",
   "dei": "Ya lo di"
  },
  "assistente": "¿Qué asistente?",
  "outro": "Otro",
  "marque": "Marca al menos un elemento.",
  "respostas": {
   "nao": "NO LO ENTREGUES",
   "olhando": "SOLO CONTIGO MIRANDO",
   "pode": "PUEDES PEDIRLO"
  },
  "itens": {
   "banco": {
    "nome": "La contraseña del banco",
    "porque": "La contraseña no se comparte, ni siquiera con un programa. Quien tiene la contraseña entra sin ti.",
    "troca": "Abre el banco tú mismo. Si quieres ayuda con las cuentas, copia solo los números, sin sucursal, cuenta ni contraseña."
   },
   "codigo": {
    "nome": "El código que llega al celular",
    "porque": "Ese código es la segunda cerradura. Si lo entregas junto con la contraseña, abre la puerta entera.",
    "troca": "Escribe el código solo en el sitio o en la aplicación oficial."
   },
   "cartao": {
    "nome": "Los datos de la tarjeta",
    "porque": "La propia OpenAI lo advierte: nunca pegues datos de pago en la conversación.",
    "troca": "Deja que la IA elija el producto. Quien paga eres tú, en la página de la tienda."
   },
   "senha": {
    "nome": "La contraseña del correo o de otro sitio",
    "porque": "La contraseña escrita en la conversación queda en el historial. Y quien entra en tu correo puede pedir una contraseña nueva de otros sitios.",
    "troca": "Si de verdad necesitas entrar en un sitio, usa el formulario de inicio de sesión seguro del asistente, nunca la conversación."
   },
   "logado": {
    "nome": "El banco ya abierto, para que él lo maneje",
    "porque": "Anthropic desaconseja firmemente usar Claude en el navegador para manejar cuentas financieras.",
    "troca": "Pídele que te explique el paso a paso. Quien hace clic eres tú."
   },
   "assinatura": {
    "nome": "Firmar un contrato por mí",
    "porque": "Los contratos y documentos legales también están en la lista de lo que Anthropic desaconseja dejar en manos de Claude en el navegador.",
    "troca": "Pide un resumen y las dudas que conviene plantear. Lee y firma tú."
   },
   "apps": {
    "nome": "Conectar mi correo, agenda o archivos",
    "porque": "Una vez conectada la aplicación, el asistente alcanza lo que hay dentro. OpenAI recomienda dar solo el acceso que la tarea necesita.",
    "troca": "Conecta una aplicación a la vez y desconéctala cuando termine la tarea."
   },
   "compra": {
    "nome": "Hacer una compra o una reserva",
    "porque": "El asistente debe pedir tu confirmación antes de pagar. Confirmar sin leer es lo mismo que no tener confirmación.",
    "troca": "Revisa la tienda, el monto y la dirección antes de decir que sí."
   },
   "segredo": {
    "nome": "Contar un dolor o un secreto",
    "porque": "Con la memoria activada, lo que cuentas puede quedar guardado. Borrar la conversación no siempre borra la memoria.",
    "troca": "Usa la conversación temporal (ChatGPT) o de incógnito (Claude) y no menciones nombres."
   },
   "tarefa": {
    "nome": "Buscar, resumir o escribir, sin entrar en ninguna cuenta",
    "porque": "Sin contraseña y sin cuenta abierta, no hay puerta que cerrar después.",
    "troca": "Solo revisa el resultado antes de usarlo."
   }
  },
  "tInstead": "En lugar de eso",
  "tFonte": "Fuente",
  "tPlano": "Si ya lo entregaste, hazlo en este orden",
  "tPlanoSub": "Primero cierra la puerta y revisa el dinero. Después limpia lo que quedó.",
  "nadaAFazer": "Nada que deshacer aquí.",
  "copiar": "Copiar mi lista",
  "copiado": "Lista copiada",
  "passos": {
   "trocar": {
    "nome": "Cambia la contraseña",
    "como": "En el sitio o en la aplicación oficial. Si usas la misma contraseña en otro lugar, cámbiala allí también."
   },
   "cartao": {
    "nome": "Habla con el banco sobre la tarjeta",
    "como": "Por la aplicación o por el teléfono que aparece en el reverso de la tarjeta. Pregunta por bloquearla y pedir otra."
   },
   "fatores": {
    "nome": "Activa la verificación en dos pasos",
    "como": "Así, la contraseña sola no basta para entrar."
   },
   "sessao": {
    "nome": "Cierra la sesión que quedó abierta",
    "como": {
     "chatgpt": "En ChatGPT: Configuración, Navegador en la nube, Datos del navegador, Cookies. Borrar los datos del sitio cierra la sesión.",
     "claude": "Cierra la sesión en el propio sitio. Si usaste la extensión de Claude en Chrome: icono de Claude, tres puntos, \"Extension settings\" (configuración de la extensión). Ahí le quitas el permiso al sitio.",
     "outro": "Sal de la cuenta en el sitio y busca, en la seguridad de la cuenta, la opción de cerrar las demás sesiones."
    }
   },
   "desligarapp": {
    "nome": "Desconecta la aplicación",
    "como": "Desconéctala en la configuración del asistente. Si conectaste la cuenta de Google, abre la página de aplicaciones vinculadas de Google y elimina el vínculo. Eso no borra lo que la aplicación ya recibió."
   },
   "documento": {
    "nome": "Lee lo que se firmó",
    "como": "Guarda una copia y habla con la otra parte. Si hay dinero o plazos de por medio, busca un abogado."
   },
   "apagar": {
    "nome": "Borra la memoria y también la conversación",
    "como": {
     "chatgpt": "En ChatGPT: Configuración, Personalización, Memoria. Borra el elemento y después la conversación en la que lo contaste. Una cosa no borra la otra.",
     "claude": "En Claude: Settings, Your Claude, Claude's memory. Borra el elemento y después la conversación. Una cosa no borra la otra.",
     "outro": "Busca la memoria en la configuración. Borra el elemento y después la conversación en la que lo contaste."
    }
   },
   "extrato": {
    "nome": "Revisa el estado de cuenta",
    "como": "Mira los movimientos recientes y activa el aviso de movimientos. Si algo no lo hiciste tú, habla con el banco de inmediato."
   }
  },
  "rodape": "Nada de lo que marcas sale de tu dispositivo. Orientación general; no es un servicio del banco ni de las empresas mencionadas. Rutas de los menús según las páginas oficiales al 25/12/2026; pueden cambiar.",
  "guia": "Ver la guía",
  "itensDei": {
   "logado": "El banco abierto, para que lo maneje",
   "assinatura": "Dejé que firmara un contrato",
   "apps": "Conecté mi correo, agenda o archivos",
   "compra": "Dejé que hiciera una compra o una reserva",
   "segredo": "Conté un dolor o un secreto",
   "tarefa": "Solo pedí búsquedas, resúmenes o textos, sin ninguna cuenta"
  },
  "tDinheiro": "¿Salió dinero y no fuiste tú? Habla con el banco antes que nada, por la aplicación o por el teléfono del reverso de la tarjeta.",
  "ver": "Ver mi lista",
  "desc": "Marca lo que piensas entregarle al asistente, o lo que ya le entregaste. La página muestra la respuesta y qué hacer. No pide ninguna contraseña."
 }
};
if (typeof module !== "undefined") module.exports = TEXTOS;
