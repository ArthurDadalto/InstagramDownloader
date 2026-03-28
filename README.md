# InstaDownloader

Uma aplicação web simples, rápida e moderna para demonstrar conceitos de desenvolvimento web e fluxo cliente-servidor (Mock Educacional). Desenvolvida com Node.js e Express.

## Funcionalidades

- **Interface Moderna:** Design responsivo com estética premium (glassmorphism e dark mode).
- **Sem Complicações:** Basta colar um link válido na caixa de url e clicar em baixar.
- **Backend Simulado (Mock):** Para fins educacionais e de demonstração de UI/UX, o servidor intercepta a chamada, simula tempos de processamento realistas (latência) e devolve o fluxo estruturado de um arquivo `.mp4` público padronizado para atestar o ciclo completo sem esbarrar em bloqueios ou Login Walls.

## Como Executar o Projeto

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado em seu computador.

### Passo a Passo

1. Abra o terminal na pasta do projeto.
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor:
   ```bash
   npm start
   ```
4. Acesse a aplicação no seu navegador:
   **http://localhost:3000**

## Tecnologias Utilizadas
- **Backend:** Node.js, Express
- **Frontend:** HTML5, Vanilla CSS, Vanilla JavaScript
- **Finalidade:** Foco Educacional (Retorno Mockado seguro)
