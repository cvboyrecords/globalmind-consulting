# 🌍 GlobalMind Consulting — Plataforma Multilingue de Consultoria, Transcrição & Automação IA

[![Live Demo](https://img.shields.io/badge/Live_Platform-globalmind--consulting.vercel.app-D4AF37?style=for-the-badge&logo=vercel&logoColor=0B1324)](https://globalmind-consulting.vercel.app)
[![Automation](https://img.shields.io/badge/Automation-n8n_Self--Hosted-EA4B71?style=for-the-badge&logo=n8n&logoColor=white)](https://brain.cvboyrecords.com)
[![Languages](https://img.shields.io/badge/Languages-PT_%7C_FR_%7C_CV_%7C_EN_%7C_ES-1E293B?style=for-the-badge)](#)
[![Currencies](https://img.shields.io/badge/Geopricing-EUR_%7C_CVE_%7C_USD-10B981?style=for-the-badge)](#)

> **Clareza Estratégica, Rigor Académico e Sistemas Digitais de Alta Performance.**  
> Ecossistema digital 100% remoto que integra consultoria multidisciplinar humana, transcrição documental com validação de pagamento e triagem automatizada via **n8n** entre Cabo Verde, Europa e mercados globais.

---

## 📋 Sumário Executivo (Para Júris & Recrutadores)

A **GlobalMind Consulting** resolve a fragmentação operacional enfrentada por estudantes, investigadores, famílias, profissionais em mobilidade internacional e PMEs. Em vez de depender de processos manuais dispersos entre formulários, folhas de cálculo, e-mails e mensagens, o projeto unifica numa única plataforma web leve e responsiva:

1. **Atendimento Multilingue & Multicultural (`PT`, `FR`, `CV`, `EN`, `ES`)** com adaptação de contexto regional.
2. **Simulador Comercial com Geopricing Dinâmico (`EUR €`, `CVE`, `USD $`)**, ajustando automaticamente os tarifários à região de acesso ou escolha manual do utilizador.
3. **Roteamento Inteligente por Especialidade** entre liderança multidisciplinar (**Engenharia Digital/IA** e **Mentoria Académica/Psicologia**).
4. **Pipeline de Transcrição Áudio-para-PDF/Word (`.docx`)** com demonstração prévia (*zero-token preview*) e desbloqueio condicionado à confirmação de pagamento (Stripe ou referência bancária privada).
5. **Orquestração Backend Sem Fricção via n8n**, ligando o site em produção diretamente ao CRM em Google Sheets, notificações ao consultor e confirmação automática ao cliente via Gmail, além de abertura contextual de atendimento via WhatsApp.

---

## 🏗️ Arquitetura do Sistema & Fluxo de Automação n8n

O sistema foi desenhado sob uma arquitetura desacoplada (*Static Frontend + Event-Driven Webhook Automation*), garantindo custo operacional reduzido, alta disponibilidade na **Vercel** e soberania de dados na infraestrutura **n8n** auto-alojada (`brain.cvboyrecords.com`).

```mermaid
flowchart LR
    A[Cliente / Lead<br/>globalmind-consulting.vercel.app] -->|1. Simula Orçamento &<br/>Consentimento RGPD| B[Frontend Web<br/>HTML5 / CSS3 / Vanilla JS]
    B -->|2. POST JSON Payload| C((Webhook Site<br/>GlobalMind - n8n))
    B -->|3. Redirecionamento<br/>Contextual| W[WhatsApp Direto<br/>do Consultor]
    C --> D[Code / Set Node<br/>Formatar Dados Lead]
    D --> E[(Google Sheets<br/>Registo Estruturado CRM)]
    D --> F[Gmail Node<br/>Notificar Consultor]
    E --> G{IF Node<br/>Tem E-mail Cliente?}
    G -->|True| H[Gmail Node<br/>Confirmar ao Cliente]
    G -->|False| I[Fim do Fluxo<br/>Seguimento WhatsApp]


## 🔐 Segurança, Privacidade & Conformidade (RGPD)

* **Consentimento Explícito (RGPD):** O envio de pedidos no simulador exige aceitação expressa da Política de Privacidade e do tratamento confidencial de dados.
* **Proteção de Dados Bancários:** Conforme boas práticas de segurança e privacidade, dados bancários locais não ficam expostos publicamente na interface; são partilhados apenas em canal privado após triagem.
* **Prevenção de Abuso de Processamento (IA / Transcrição):** O módulo **GlobalMind Transcriber** oferece amostras reais pré-renderizadas em PDF e Word sem consumo de tokens, liberando o processamento e o download final apenas mediante confirmação de pagamento via **Stripe** ou referência validada.

---

## 🛠️ Stack Tecnológica

* **Frontend:** HTML5 semântico, CSS3 modular (`style.css`) com design system executivo (*Dark Navy `#0B1324` & Metallic Gold `#D4AF37`*), JavaScript ES6+ (`script.js`) sem dependências pesadas para carregamento instantâneo.
* **Hosting & CI/CD:** GitHub + Deploy contínuo na **Vercel** (`globalmind-consulting.vercel.app`).
* **Automação & Backend Event-Driven:** **n8n** auto-alojado (`brain.cvboyrecords.com`), Webhooks REST (`POST`), Google Sheets API, Gmail API e integração **Stripe Checkout**.

---

## 📂 Estrutura do Repositório

```text
globalmind-consulting/
├── index.html      # Estrutura multilingue, simulador de consultoria, transcriber e FAQ
├── style.css       # Identidade visual executiva, responsividade e componentes UI
├── script.js       # Lógica de idiomas (PT/FR/CV/EN/ES), geopricing (EUR/CVE/USD), validação e disparo Webhook n8n
└── README.md       # Documentação executiva e técnica da arquitetura

