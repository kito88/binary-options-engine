👨‍💻  Desenvolvedor
# Francisco Gonçalves
## Fullstack Developer & Soluções Tecnológicas

Este projeto foi desenvolvido como um MVP (Produto Mínimo Viável) para demonstrar a viabilidade técnica de plataformas de trading financeiro.

# 📈 Binary Options Trading Simulator

Uma plataforma de simulação de trading de alta performance desenvolvida para demonstrar o poder de processamento em tempo real (Real-time Data Streaming) utilizando .NET 8 e React.

## 🚀 Tecnologias Utilizadas

### Backend (Engine de Cotação)
* **Framework:** .NET 8 (Web API)
* **Comunicação em Tempo Real:** SignalR (WebSockets) para baixa latência.
* **Background Services:** Worker Services para processamento assíncrono de cotações simuladas.
* **Arquitetura:** Clean Code e Injeção de Dependência.

### Frontend (Dashboard de Trade)
* **Biblioteca Base:** React.js (Vite)
* **Gráficos:** Lightweight Charts (TradingView) - a biblioteca mais rápida para renderização de dados financeiros.
* **Estado:** React Hooks (useState, useEffect, useRef).
* **Estilização:** CSS Moderno com foco em Dark Mode (User Experience).
* **Áudio:** Web Audio API para feedbacks instantâneos de Gain/Loss (Win/Loss sounds).

## 💎 Diferenciais Técnicos

1.  **Low Latency Streaming:** A comunicação via SignalR garante que o preço que o usuário vê é exatamente o que o servidor está processando, sem a necessidade de requisições HTTP constantes (Polling).
2.  **High-Performance Charting:** O uso da biblioteca do TradingView permite que o gráfico suporte milhares de pontos de dados sem perda de frames, essencial para operações de curto prazo (scalping/opções).
3.  **Trade Logic Engine:** Lógica implementada para capturar o preço de entrada (Strike Price), gerenciar cronômetros de expiração e validar resultados de forma determinística no frontend.

## 🛠️ Como Executar o Projeto

### 1. Requisitos
* SDK do .NET 8
* Node.js (v18 ou superior)

### 2. Rodando o Backend
cd BinaryOptions.Api
dotnet run

### 3. Rodando o Frontend
cd BinaryOptions.Web
npm install
npm run dev

## Prints Demonstração
### App Iniciado
<img width="753" height="409" alt="image" src="https://github.com/user-attachments/assets/481c6ab5-9950-4bbe-98c8-24b500cdba26" />

### Contagem regressiva
<img width="741" height="341" alt="image" src="https://github.com/user-attachments/assets/5ae32dd2-e407-4849-90d8-60b9979af135" />

### Após a Operação (Ganhou ou Perdeu [com Som])
<img width="740" height="359" alt="image" src="https://github.com/user-attachments/assets/f3f2fe9e-8c77-476b-a69a-44bfe3400905" />







