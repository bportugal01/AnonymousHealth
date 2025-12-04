## Painel de Saúde — Anonimização, Privacidade Diferencial & ML

Dashboard clínico moderno com API Node.js, Firestore e técnicas reais de privacidade.

<p align="center">
  <img src="https://img.shields.io/badge/Privacidade-Dados%20Sensíveis-ff7aa2?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Node.js-Backend-8c52ff?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Render-Backend%20Hosting-3b82f6?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Firebase-Firestore-fcd34d?style=for-the-badge" />
  <img src="https://img.shields.io/badge/TailwindCSS-UI%20Bonita-ff8fab?style=for-the-badge" />
</p>

---

## Visão Geral

Este projeto é um painel clínico para cadastro, visualização e análise de pacientes — com foco em privacidade médica, experimentos de ML e arquitetura modular.

Inclui:

- Técnicas de anonimização (DP, generalização, K-Anonymity)
- Mini-modelo de machine learning
- UI com Tailwind
- Backend real com Node.js + Express
- Firestore como database principal

---

## Destaques da Aplicação

✔ UI tipo SaaS profissional  
✔ Modal elegante para cadastro de pacientes  
✔ Tabela dinâmica integrada ao Firestore  
✔ Área de logs para acompanhar operações  
✔ Botões para anonimização, DP e ML instantâneos  
✔ CRUD completo com subcoleções (records)  
✔ Código modular e organizado  

---

## Arquitetura do Sistema

```mermaid
sequenceDiagram
    autonumber
    participant F as Frontend (HTML + Tailwind)
    participant R as Render (Hosting Backend)
    participant A as API (Node.js + Express)
    participant DB as Firestore

    F->>R: GET /patients
    R->>A: Encaminha requisição
    A->>DB: read patients
    DB-->>A: retorna dados
    A-->>R: resposta JSON
    R-->>F: entrega para o frontend

    F->>R: POST /patients
    R->>A: Encaminha
    A->>DB: write patient
    DB-->>A: confirmação
    A-->>R: status 200 OK
    R-->>F: sucesso

    F->>R: GET /api/data/anonymized
    R->>A: Encaminha
    A->>A: Executa Anonymization Engine
    A-->>R: dados anonimizados
    R-->>F: resposta final
```
##  Resumo Técnico

| Componente   | Tecnologia          | Função |
|--------------|--------------------|--------|
| Front-end    | HTML + TailwindCSS | Interface e dashboard |
| Back-end     | Node.js + Express  | API REST |
| Banco        | Firebase Firestore | Armazenamento real-time |
| Anonimização | JavaScript puro    | DP, generalização, k-grouping |
| ML           | Modelo matemático  | Score de risco |

---

## Técnicas de Anonimização (Deep Dive)

### 📍 Privacidade Diferencial (DP)

Aplicação de ruído Laplaciano controlado:
```
p.glicemia + laplaceNoise(5)
p.pressao + laplaceNoise(5)
```
---
### 📍 Generalização
- Idade → faixas (18–24, 25–39, 40–59, 60+)

- Cidade → Região Metropolitana / Interior
---
### 📍 K-Anonymity
- Agrupamento em clusters de tamanho K

- Média de valores sensíveis

- Generalização automática
---

Como Rodar o Projeto
###🔧 1) Instalar dependências

```
npm install
```

### 2) Inserir o arquivo firebase1.json
- Credenciais do Firebase Admin.

### 3) Rodar o servidor

Servidor disponível em:
http://localhost:3001

Frontend:
Basta abrir index.html no navegador.

---

##  Endpoints Principais
| Endpoint                  | Descrição                       |
|---------------------------|----------------------------------|
| GET /api/data             | Dataset bruto do Firestore       |
| GET /api/data/anonymized  | Dados com DP aplicada            |
| POST /api/anonymize       | Anonimização simples             |
| POST /api/train           | Score preditivo experimental     |
| /patients                 | CRUD real no Firestore           |


##  Conclusão
Este projeto entrega:

✔  UI clean e profissional

✔  Backend robusto

✔  Técnicas reais de privacidade

✔  ML experimental integrado

✔  Arquitetura modular clara



## Colaboradores

Agradecimentos especiais às pessoas que contribuíram para o desenvolvimento deste projeto:

- **Mariane Batista** — [github.com/MarianeBS](https://github.com/MarianeBS)
- **Julia Dias** — [github.com/Juliasdg](https://github.com/Juliasdg)

