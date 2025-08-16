import chalk from 'chalk'


export const mainPrompt = [
  {
    name: "select",
    description: chalk.bold.yellow("Escolha a ferramenta (1 - QRCODE ou 2- Password)"),
    pattern: /^[1-2]+$/,
    message: chalk.italic.red( "Escolha apenas entre 1 e 2"),
    required: true
  }
]
