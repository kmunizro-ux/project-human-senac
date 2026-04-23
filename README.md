# Projeto Código Humano - Senac 80 Anos

Este projeto é um assistente virtual inteligente criado para celebrar os 80 anos do Senac, focado em RH Estratégico, IA e Sustentabilidade.

## 🚀 Como Executar Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) (Versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

### Passo a Passo

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/seu-usuario/codigo-humano-senac.git
    cd codigo-humano-senac
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure as variáveis de ambiente:**
    - Crie um arquivo `.env` na raiz do projeto.
    - Adicione sua chave da API do Gemini (necessária para o chat):
    ```env
    VITE_GEMINI_API_KEY=sua_chave_aqui
    ```

4.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```
    O app estará disponível em `http://localhost:3000`.

## 🛠️ Tecnologias Utilizadas
- **React 19** + **Vite**
- **Tailwind CSS** (Estilização)
- **Framer Motion** (Animações)
- **Google Gemini API** (Inteligência Artificial)
- **Lucide React** (Ícones)

## 📄 Licença
Este projeto está sob a licença Apache-2.0.
