import chalk from "chalk";

const qrCodePrompt = [
    {
        name: "link",
        description: chalk.yellow("Digite o link para gerar o QR Code"),
    },
    {
        name: "type",
        description: chalk.yellow("Escolha o tipo de QR Code 1-Normal ou 2-Terminal"),
        pattern: /^[1-2]+$/,
        message: chalk.red("Escolha entre 1 e 2"),
        require: true
    },
    
];

export default qrCodePrompt;