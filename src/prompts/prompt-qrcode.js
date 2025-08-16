import chalk from "chalk";

export const promptQrCode = [
  {
    name: "link",
    description: chalk.yellow("Digite o link para gerar o QR CODE")
  },
  {
    name:"type",
    description: chalk.yellow("Escolha entre o tipo (1- Normal ou 2 - Terminal)"),
    pattern: /^[1-2]+$/,
    message: chalk.italic.red('Escolha entre 1 e 2')
  }
]