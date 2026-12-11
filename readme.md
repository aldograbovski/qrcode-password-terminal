# 📱 Gerador de QR Code & Senhas Aleatórias (CLI)

Uma ferramenta de linha de comando (CLI) desenvolvida em **Node.js** que permite gerar QR Codes diretamente no terminal e criar senhas seguras e aleatórias de forma rápida e prática.

---

## ✨ Funcionalidades

- **Gerador de QR Code no Terminal:** Converte qualquer URL ou texto em um QR Code legível diretamente pelo console, pronto para ser escaneado pela câmera do celular.
- **Gerador de Senhas Seguras:** Cria senhas aleatórias personalizáveis com letras maiúsculas, minúsculas, números e caracteres especiais.
- **Interface Interativa:** Menu simples e intuitivo direto no terminal para navegar entre as ferramentas.

---

## 🚀 Tecnologias Utilizadas

- [Node.js](https://nodejs.org/)
- [qrcode-terminal](https://www.npmjs.com/package/qrcode-terminal) *(ou a biblioteca de QR Code de sua preferência)*
- [prompt](https://www.npmjs.com/package/prompt) *(para interação no terminal)*
- [chalk](https://www.npmjs.com/package/chalk) *(para estilização e cores no console)*

---

## 📦 Pré-requisitos

Antes de começar, certifique-se de ter o **Node.js** (versão 16 ou superior) e o **npm** instalados na sua máquina.

---

## 🔧 Instalação e Execução

1. **Clone este repositório:**
   ```bash
   git clone https://github.com/aldograbovski/qrcode-password-terminal
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd nome-do-repositorio
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Execute a aplicação:**
   ```bash
   npm run start:dev
   ```
   *(Ou execute diretamente o arquivo principal, ex: `node src/index.js`)*

---

## 💻 Como Usar

Ao iniciar o projeto, você verá um menu interativo no seu terminal:

```text
Escolha uma ferramenta:
1 - Gerar QR Code
2 - Gerar Senha Aleatória
```

- **Opção 1 (QR Code):** Digite ou cole o link/texto desejado e pressione `Enter`. O QR Code aparecerá imediatamente na tela.
- **Opção 2 (Senha):** Informe os critérios desejados (ou utilize a configuração padrão) para receber uma senha forte gerada na hora.

---

## 📂 Estrutura de Pastas

```text
├── src/
│   ├── prompts-schema/ # Configurações de perguntas do terminal
│   ├── services/       # Serviços da aplicação
│   │   ├──password     # Lógica para geração das senhas
│   │   ├──qrcode       # Lógica para geração de qrcode
│   └── index.js        # Arquivo principal da aplicação
├── .env.dev            # Variáveis de ambiente 
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```
