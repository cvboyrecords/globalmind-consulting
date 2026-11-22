// =========================================================================
// CONFIGURAÇÃO GLOBALMIND: WEBHOOK N8N, CONSULTORES, GEOPRICING & STRIPE
// =========================================================================
const N8N_WEBHOOK_URL = "https://brain.cvboyrecords.com/webhook/globalmind-lead";
const STRIPE_TRANSCRIPT_LINK = "https://buy.stripe.com/9B65kD7cHd8ycDH5V11Jm0j";

const CONSULTANTS = {
    "Florivindo Monteiro": "33751370352",
    "Doutora Hirondina da Conceição Pinto Évora": "2389777678"
};

const GEO_PRICING = {
    cv: {
        regionLabel: "Cabo Verde",
        currency: "CVE",
        psicologia: 3500,
        academico: 4000,
        apoioEscolar: 2200,
        linguas: 1800,
        integracao: 3000,
        digitalWeb: 35000,
        digitalAuto: 45000,
        tr15: 850,
        tr60: 2500,
        tr180: 6000,
        rev15: 1600,
        rev30: 3200
    },
    eu: {
        regionLabel: "Europa",
        currency: "EUR",
        psicologia: 80,
        academico: 65,
        apoioEscolar: 38,
        linguas: 28,
        integracao: 55,
        digitalWeb: 950,
        digitalAuto: 1200,
        tr15: 8,
        tr60: 24,
        tr180: 58,
        rev15: 16,
        rev30: 32
    },
    intl: {
        regionLabel: "Internacional",
        currency: "USD",
        psicologia: 100,
        academico: 75,
        apoioEscolar: 45,
        linguas: 32,
        integracao: 65,
        digitalWeb: 1150,
        digitalAuto: 1400,
        tr15: 9,
        tr60: 28,
        tr180: 65,
        rev15: 20,
        rev30: 40
    }
};

let currentLang = 'pt';
let currentGeo = 'eu';

function formatMoney(amount, geoKey = currentGeo) {
    const cfg = GEO_PRICING[geoKey] || GEO_PRICING.eu;
    if (cfg.currency === "CVE") {
        return `${amount.toLocaleString('pt-PT')} CVE`;
    }
    if (cfg.currency === "EUR") {
        return `${amount} €`;
    }
    return `$${amount}`;
}

function detectInitialGeo() {
    try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
        const navLang = (navigator.language || "").toLowerCase();

        if (tz.includes("Cape_Verde") || navLang.includes("kea") || navLang.endsWith("-cv")) {
            return "cv";
        }
        if (tz.startsWith("Europe/") || navLang.endsWith("-pt") || navLang.endsWith("-fr") || navLang.endsWith("-es")) {
            return "eu";
        }
        return "intl";
    } catch (e) {
        return "eu";
    }
}

const i18n = {
    pt: {
        topBanner: "🌐 Consultoria Internacional 100% Remota & Automatizada • PT · FR · CV · EN · ES",
        brandSub: "Consultoria & Sistemas Digitais",
        navServices: "Serviços",
        navTranscript: "Transcrição PDF/Word",
        navTeam: "Consultores",
        navSimulator: "Simulador & Agendamento",
        navFaq: "FAQ",
        heroBadge: "✦ Excelência Humana, Automação & Engenharia Digital",
        heroTitle: "Clareza Estratégica, Rigor Académico e Sistemas Digitais de Alta Performance",
        heroSubtitle: "Consultoria especializada, apoio escolar e linguístico, integração sócio-profissional, agentes de IA e transcrição paga em PDF e Word — com preços adaptados ao seu mercado.",
        heroBtnPrimary: "Simular Orçamento & Agendar",
        heroBtnTranscript: "Transcrição Áudio (PDF + Word)",
        stat1Num: "5 Idiomas",
        metric1: "PT · FR · CV · EN · ES",
        stat2Num: "CVE · EUR · USD",
        metric2: "Geopricing Inteligente",
        stat3Num: "PDF + Word",
        metric3: "Transcrição + Revisão Humana",
        servicesKicker: "Arquitetura de Serviços",
        servicesTitle: "Soluções Com Margem e Rigor Para Cada Mercado",
        servicesLead: "Preços ajustados automaticamente à região selecionada para garantir qualidade e rentabilidade sustentável.",
        perSession: "/ sessão 50 min",
        perPage: "/ pág. (~250 pal.)",
        fromPrefix: "Desde",
        perProject: "/ projeto",
        techBadge: "Alta Performance",
        sPsicoTitle: "Psicologia Clínica, Saúde, Escolar & Educacional",
        sPsicoLi1: "Psicologia clínica e da saúde",
        sPsicoLi2: "Psicologia escolar e educacional",
        sPsicoLi3: "Apoio emocional, foco e regulação",
        sAcadTitle: "Mentoria Académica & Teses",
        sAcadLi1: "Orientação metodológica de teses e TFCs",
        sAcadLi2: "Estruturação científica e defesa académica",
        sAcadLi3: "Acompanhamento com rigor académico",
        sEscolarTitle: "Apoio Escolar & Explicações",
        sEscolarLi1: "Acompanhamento escolar contínuo e reforço",
        sEscolarLi2: "Métodos de estudo e organização de tarefas",
        sEscolarLi3: "Preparação para avaliações e exames",
        sLinguasTitle: "Línguas, Tradução & Revisão Humana",
        sLinguasLi1: "Tradução e redação multilingue (PT, FR, CV, EN, ES)",
        sLinguasLi2: "Revisão humana rigorosa de textos e documentos",
        sLinguasLi3: "Mínimo de 2 páginas ou +35% em textos técnicos",
        sIntegracaoTitle: "Integração Sócio-Profissional",
        sIntegracaoLi1: "Adaptação profissional, CV e entrevistas",
        sIntegracaoLi2: "Inserção laboral e mobilidade internacional",
        sIntegracaoLi3: "Plano prático de posicionamento no mercado",
        sDigitalTitle: "Engenharia Digital, Web, Automação & Agentes IA",
        sDigitalLi1: "Websites de alta conversão e arquitetura digital",
        sDigitalLi2: "Automação n8n, WhatsApp, CRM e APIs",
        sDigitalLi3: "Agentes de IA inteligentes (setup + manutenção)",
        cardBtn: "Selecionar Serviço →",
        trBadge: "🎧 Áudio Para PDF & Word (.DOCX) • Pagamento Antes do Download",
        trTitle: "Transcrição Profissional Com Entrega em PDF e Word",
        trLead: "Teste primeiro a demonstração real sem gastar tokens de IA. O download dos ficheiros finais em PDF e Word só é libertado após confirmação do pagamento.",
        demoKicker: "Demonstração Real Pronta (\"Efeito Uau!\")",
        demoTitle: "Amostra: Entrevista Académica & Reunião Executiva (00:45)",
        demoSub: "Veja como o sistema estrutura o texto com tópicos, formatação limpa para PDF e documento editável em Word.",
        btnPreviewPdf: "📄 Pré-ver PDF",
        btnPreviewDocx: "📝 Pré-ver Word (.docx)",
        lblTrPack: "Escolha o Pacote de Minutos *",
        lblHumanReview: "Revisão Humana Especializada (Extra)",
        revOptNone: "Sem revisão humana (Apenas formatação PDF + Word)",
        lblAudioQual: "Condição do Áudio",
        qualNormal: "Áudio nítido / voz clara (Tarifa padrão)",
        qualNoisy: "Ruído de fundo / vários interlocutores (+30%)",
        lblTrTotal: "Total do Pacote de Transcrição:",
        payTitle: "1. Efetue o Pagamento Antes de Liberar o Download (PDF + Word)",
        payDesc: "Para evitar abuso de processamento e garantir prioridade de entrega, os ficheiros em PDF e Word só são libertados após pagamento.",
        confirmPayLabel: "Confirmo que realizei o pagamento pelo link Stripe ou transferência bancária e preenchi a referência para libertar os ficheiros PDF e Word.",
        lblPayRef: "Referência / Comprovativo de Pagamento *",
        lblAudioFile: "Ficheiro de Áudio (MP3, WAV, M4A, OGG)",
        lockedMsg: "🔒 Download bloqueado: preencha a referência de pagamento e marque a confirmação acima.",
        unlockedMsg: "🔓 Pagamento confirmado! Pode descarregar os ficheiros em PDF e Word (.docx).",
        teamKicker: "Liderança & Especialização",
        teamTitle: "A Dupla Multidisciplinar",
        teamLead: "Roteamento inteligente por área de especialidade para resposta rápida e rigorosa.",
        fmRole: "Engenharia Digital, IA, Apoio Escolar, Línguas & Integração",
        fmBio: "Especialista em Engenharia Digital, Web, Automação & Agentes de IA, Apoio Escolar, Línguas, Revisão Humana e Integração Sócio-Profissional. E-mail: cvboypro@gmail.com.",
        fmLoc: "📍 França / Cabo Verde / Remoto Global",
        hcRole: "Mentoria Académica, Psicologia, Línguas, Integração & IA",
        hcBio: "Especialista em Mentoria Académica / Teses, Psicologia Clínica e da Saúde, Psicologia Escolar e Educacional, Línguas, Integração Sócio-Profissional, Engenharia Digital, Automação, Agentes de IA e Revisão Humana. E-mail: pintoc98@gmail.com.",
        hcLoc: "📍 Cabo Verde / Remoto Global",
        directWa: "WhatsApp Direto ↗",
        simBadge: "⚡ Triagem Automatizada + Webhook n8n",
        simTitle: "Configure a Sua Consultoria ou Projeto",
        simLead: "O seu pedido é enviado ao webhook, registado no Google Sheets, confirmado por e-mail e encaminhado ao consultor certo no WhatsApp.",
        lblService: "Área / Serviço Pretendido *",
        lblConsultant: "Consultor Pretendido *",
        lblQtySessions: "Número de Sessões / Unidades:",
        lblQtyPages: "Número de Páginas (mín. 1):",
        lblEstimate: "Investimento Estimado:",
        lblDigitalScope: "Modalidade do Projeto Digital / IA:",
        optWeb: "Engenharia Digital / Web / Sites",
        optAuto: "Automação n8n / WhatsApp / CRM",
        optAgent: "Agentes de IA & Fluxos Inteligentes (+ Manutenção)",
        optFull: "Ecossistema Completo Web + Agentes IA (Sob Consulta)",
        customQuote: "Sob Consulta",
        lblName: "O Seu Nome Completo *",
        lblWhatsapp: "O Seu WhatsApp (com indicativo) *",
        lblEmail: "O Seu E-mail *",
        lblMsg: "Descreva brevemente o seu objetivo ou prazo *",
        gdprText: "Concordo com o tratamento confidencial dos meus dados para agendamento, conforme a",
        privacyLink: "Política de Privacidade (RGPD)",
        termsLink: "Termos de Serviço",
        btnSubmit: "Registar Pedido & Abrir WhatsApp do Consultor",
        btnSending: "A registar pedido...",
        faqKicker: "Dúvidas Frequentes",
        faqTitle: "Perguntas & Respostas",
        q1: "Como funciona o Geopricing (CVE / EUR / USD)?",
        a1: "A plataforma deteta automaticamente a região do utilizador (Cabo Verde em CVE, Europa em EUR ou Internacional em USD) e permite alterar manualmente a moeda no topo a qualquer momento, mantendo margens justas para os consultores.",
        q2: "Como funciona a transcrição de áudio em PDF e Word com pagamento prévio?",
        a2: "Pode testar a demonstração prévia sem custo de tokens, escolher o pacote de minutos (e opcionalmente adicionar revisão humana), efetuar o pagamento via Stripe ou transferência bancária e só então descarregar os ficheiros em PDF e Word (.docx).",
        q3: "Quem atende cada especialidade na GlobalMind Consulting?",
        a3: "Florivindo Monteiro apoia em Apoio Escolar, Línguas, Integração Sócio-Profissional, Engenharia Digital / IA / Web e Automação & Agentes de IA. A Doutora Hirondina da Conceição Pinto Évora apoia em Mentoria Académica / Teses, Psicologia (Clínica e da Saúde / Escolar e Educacional), Línguas, Integração Sócio-Profissional, Engenharia Digital / Automação, Agentes de IA e Revisão Humana.",
        q4: "Quais são os métodos de pagamento aceites?",
        a4: "Aceitamos pagamento online via link Stripe (cartões, Apple Pay, Link e métodos suportados), transferência/depósito bancário em Cabo Verde (mediante envio privado dos dados bancários por segurança) e acordos diretos durante o atendimento.",
        footerDesc: "Consultoria Multidisciplinar, Engenharia Digital, Agentes de IA & Transcrição PDF/Word. Contactos: cvboypro@gmail.com e pintoc98@gmail.com.",
        srvPsico: "Psicologia Clínica, Saúde, Escolar & Educacional",
        srvAcad: "Mentoria Académica & Teses",
        srvEscolar: "Apoio Escolar & Explicações",
        srvLinguas: "Línguas, Tradução & Revisão Humana",
        srvIntegracao: "Integração Sócio-Profissional",
        srvDigital: "Engenharia Digital, Web, Automação & Agentes IA",
        unitSession: "sessão",
        unitPage: "página",
        pack15Label: "Express (até 15 min)",
        pack60Label: "Académico / Reunião (até 60 min)",
        pack180Label: "Pack Investigação (até 180 min)",
        rev15Label: "+ Revisão Humana (15 min)",
        rev30Label: "+ Revisão Humana (30 min)"
    },
    fr: {
        topBanner: "🌐 Conseil International 100% à Distance & Automatisé • PT · FR · CV · EN · ES",
        brandSub: "Conseil & Systèmes Digitaux",
        navServices: "Services",
        navTranscript: "Transcription PDF/Word",
        navTeam: "Consultants",
        navSimulator: "Simulateur & RDV",
        navFaq: "FAQ",
        heroBadge: "✦ Excellence Humaine, Automatisation & Ingénierie Digitale",
        heroTitle: "Clarté Stratégique, Rigueur Académique et Systèmes Digitaux Haute Performance",
        heroSubtitle: "Conseil spécialisé, soutien scolaire et linguistique, intégration socio-professionnelle, agents IA et transcription payante en PDF et Word — adaptés à votre marché.",
        heroBtnPrimary: "Simuler & Réserver",
        heroBtnTranscript: "Transcription Audio (PDF + Word)",
        stat1Num: "5 Langues",
        metric1: "PT · FR · CV · EN · ES",
        stat2Num: "CVE · EUR · USD",
        metric2: "Geopricing Intelligent",
        stat3Num: "PDF + Word",
        metric3: "Transcription + Révision Humaine",
        servicesKicker: "Architecture des Services",
        servicesTitle: "Solutions Rentables et Rigoureuses Pour Chaque Marché",
        servicesLead: "Tarifs adaptés automatiquement à la zone sélectionnée afin de préserver la qualité et la marge des consultants.",
        perSession: "/ séance 50 min",
        perPage: "/ page (~250 mots)",
        fromPrefix: "Dès",
        perProject: "/ projet",
        techBadge: "Haute Performance",
        sPsicoTitle: "Psychologie Clinique, Santé, Scolaire & Éducative",
        sPsicoLi1: "Psychologie clinique et de la santé",
        sPsicoLi2: "Psychologie scolaire et éducative",
        sPsicoLi3: "Soutien émotionnel, concentration et régulation",
        sAcadTitle: "Mentorat Académique & Thèses",
        sAcadLi1: "Encadrement méthodologique de mémoires et thèses",
        sAcadLi2: "Structuration scientifique et soutenance",
        sAcadLi3: "Accompagnement académique rigoureux",
        sEscolarTitle: "Soutien Scolaire & Cours",
        sEscolarLi1: "Suivi scolaire régulier et renforcement",
        sEscolarLi2: "Méthodes de travail et organisation",
        sEscolarLi3: "Préparation aux examens et évaluations",
        sLinguasTitle: "Langues, Traduction & Révision Humaine",
        sLinguasLi1: "Traduction et rédaction multilingue (PT, FR, CV, EN, ES)",
        sLinguasLi2: "Révision humaine approfondie de documents",
        sLinguasLi3: "Minimum 2 pages ou +35% pour textes techniques",
        sIntegracaoTitle: "Intégration Socio-Professionnelle",
        sIntegracaoLi1: "Adaptation professionnelle, CV et entretiens",
        sIntegracaoLi2: "Insertion professionnelle et mobilité internationale",
        sIntegracaoLi3: "Plan d'action concret sur le marché",
        sDigitalTitle: "Ingénierie Digitale, Web, Automatisation & Agents IA",
        sDigitalLi1: "Sites web haute conversion et architecture digitale",
        sDigitalLi2: "Automatisation n8n, WhatsApp, CRM et APIs",
        sDigitalLi3: "Agents IA intelligents (setup + maintenance)",
        cardBtn: "Choisir ce Service →",
        trBadge: "🎧 Audio Vers PDF & Word (.DOCX) • Paiement Avant Téléchargement",
        trTitle: "Transcription Professionnelle Avec Livraison PDF et Word",
        trLead: "Testez d'abord la démonstration réelle sans consommer de tokens IA. Le téléchargement des fichiers PDF et Word n'est débloqué qu'après paiement.",
        demoKicker: "Démo Réelle Prête (\"Effet Wahou !\")",
        demoTitle: "Aperçu : Entretien Académique & Réunion Exécutive (00:45)",
        demoSub: "Découvrez la structuration du texte avec titres, mise en page PDF et document Word modifiable.",
        btnPreviewPdf: "📄 Aperçu PDF",
        btnPreviewDocx: "📝 Aperçu Word (.docx)",
        lblTrPack: "Choisissez le Pack de Minutes *",
        lblHumanReview: "Révision Humaine Spécialisée (Option)",
        revOptNone: "Sans révision humaine (Mise en forme PDF + Word)",
        lblAudioQual: "Qualité de l'Audio",
        qualNormal: "Audio clair / voix nette (Tarif standard)",
        qualNoisy: "Bruit ambiant / plusieurs intervenants (+30%)",
        lblTrTotal: "Total du Pack de Transcription :",
        payTitle: "1. Effectuez le Paiement Avant de Débloquer le Téléchargement (PDF + Word)",
        payDesc: "Pour éviter les abus et assurer une livraison fiable, les fichiers PDF et Word sont débloqués après confirmation du paiement.",
        confirmPayLabel: "Je confirme avoir effectué le paiement via le lien Stripe ou virement bancaire et renseigné la référence pour débloquer les fichiers PDF et Word.",
        lblPayRef: "Référence / Justificatif de Paiement *",
        lblAudioFile: "Fichier Audio (MP3, WAV, M4A, OGG)",
        lockedMsg: "🔒 Téléchargement verrouillé : saisissez la référence de paiement et cochez la confirmation ci-dessus.",
        unlockedMsg: "🔓 Paiement confirmé ! Vous pouvez télécharger les fichiers PDF et Word (.docx).",
        teamKicker: "Leadership & Expertise",
        teamTitle: "Le Duo Multidisciplinaire",
        teamLead: "Routage intelligent par spécialité pour une réponse rapide et structurée.",
        fmRole: "Ingénierie Digitale, IA, Soutien Scolaire, Langues & Intégration",
        fmBio: "Spécialiste en Ingénierie Digitale, Web, Automatisation & Agents IA, Soutien Scolaire, Langues, Révision Humaine et Intégration Socio-Professionnelle. E-mail : cvboypro@gmail.com.",
        fmLoc: "📍 France / Cap-Vert / À Distance Global",
        hcRole: "Mentorat Académique, Psychologie, Langues, Intégration & IA",
        hcBio: "Spécialiste en Mentorat Académique / Thèses, Psychologie Clinique et de la Santé, Psychologie Scolaire et Éducative, Langues, Intégration Socio-Professionnelle, Ingénierie Digitale, Automatisation, Agents IA et Révision Humaine. E-mail : pintoc98@gmail.com.",
        hcLoc: "📍 Cap-Vert / À Distance Global",
        directWa: "WhatsApp Direct ↗",
        simBadge: "⚡ Tri Automatisé + Webhook n8n",
        simTitle: "Configurez Votre Consultation ou Projet",
        simLead: "Votre demande est envoyée au webhook, enregistrée dans Google Sheets, confirmée par e-mail et transmise au bon consultant sur WhatsApp.",
        lblService: "Domaine / Service Souhaité *",
        lblConsultant: "Consultant Souhaité *",
        lblQtySessions: "Nombre de Séances / Unités :",
        lblQtyPages: "Nombre de Pages (min. 1) :",
        lblEstimate: "Investissement Estimé :",
        lblDigitalScope: "Modalité du Projet Digital / IA :",
        optWeb: "Ingénierie Digitale / Web / Sites",
        optAuto: "Automatisation n8n / WhatsApp / CRM",
        optAgent: "Agents IA & Flux Intelligents (+ Maintenance)",
        optFull: "Écosystème Complet Web + Agents IA (Sur Devis)",
        customQuote: "Sur Devis",
        lblName: "Votre Nom Complet *",
        lblWhatsapp: "Votre WhatsApp (avec indicatif) *",
        lblEmail: "Votre E-mail *",
        lblMsg: "Décrivez brièvement votre objectif ou délai *",
        gdprText: "J'accepte le traitement confidentiel de mes données conformément à la",
        privacyLink: "Politique de Confidentialité (RGPD)",
        termsLink: "Conditions d'Utilisation",
        btnSubmit: "Enregistrer & Ouvrir WhatsApp du Consultant",
        btnSending: "Enregistrement...",
        faqKicker: "Questions Fréquentes",
        faqTitle: "Foire Aux Questions",
        q1: "Comment fonctionne le Geopricing (CVE / EUR / USD) ?",
        a1: "La plateforme détecte automatiquement votre zone (Cap-Vert en CVE, Europe en EUR ou International en USD) et permet de changer la devise manuellement en haut à tout moment.",
        q2: "Comment fonctionne la transcription audio en PDF et Word avec paiement préalable ?",
        a2: "Vous pouvez tester la démo sans consommer de tokens, choisir votre pack de minutes (avec option de révision humaine), payer via Stripe ou virement bancaire puis télécharger les formats PDF et Word (.docx).",
        q3: "Qui traite chaque spécialité chez GlobalMind Consulting ?",
        a3: "Florivindo Monteiro intervient en Soutien Scolaire, Langues, Intégration Socio-Professionnelle, Ingénierie Digitale / IA / Web et Automatisation & Agents IA. La Doctora Hirondina da Conceição Pinto Évora intervient en Mentorat Académique / Thèses, Psychologie (Clinique et Santé / Scolaire et Éducative), Langues, Intégration Socio-Professionnelle, Ingénierie Digitale / Automatisation, Agents IA et Révision Humaine.",
        q4: "Quels moyens de paiement acceptez-vous ?",
        a4: "Paiement en ligne via lien Stripe (cartes, Apple Pay, Link, etc.), virement/dépôt bancaire au Cap-Vert (coordonnées communiquées en privé par sécurité) et modalités convenues lors du suivi.",
        footerDesc: "Conseil Multidisciplinaire, Ingénierie Digitale, Agents IA & Transcription PDF/Word. Contacts : cvboypro@gmail.com et pintoc98@gmail.com.",
        srvPsico: "Psychologie Clinique, Santé, Scolaire & Éducative",
        srvAcad: "Mentorat Académique & Thèses",
        srvEscolar: "Soutien Scolaire & Cours",
        srvLinguas: "Langues, Traduction & Révision Humaine",
        srvIntegracao: "Intégration Socio-Professionnelle",
        srvDigital: "Ingénierie Digitale, Web, Automatisation & Agents IA",
        unitSession: "séance",
        unitPage: "page",
        pack15Label: "Express (jusqu'à 15 min)",
        pack60Label: "Académique / Réunion (jusqu'à 60 min)",
        pack180Label: "Pack Recherche (jusqu'à 180 min)",
        rev15Label: "+ Révision Humaine (15 min)",
        rev30Label: "+ Révision Humaine (30 min)"
    },
    cv: {
        topBanner: "🌐 Consultoria Internacional 100% Remoto & Automatizado • PT · FR · CV · EN · ES",
        brandSub: "Consultoria & Sistemas Digital",
        navServices: "Serviços",
        navTranscript: "Transcriçon PDF/Word",
        navTeam: "Consultoris",
        navSimulator: "Simulador & Marcaçon",
        navFaq: "FAQ",
        heroBadge: "✦ Exceléncia Humana, Automaçon & Engenharia Digital",
        heroTitle: "Clareza Estratégica, Rigor Académico i Sistemas Digital di Alta Perfórmance",
        heroSubtitle: "Consultoria espesializadu, apoiu escolar i linguístico, integraçon sócio-profissional, agentis di IA i transcriçon pagu na PDF i Word — ku preçus ajustadu pa bu mercado.",
        heroBtnPrimary: "Simula Orçamentu & Marca",
        heroBtnTranscript: "Transcriçon Áudio (PDF + Word)",
        stat1Num: "5 Linguas",
        metric1: "PT · FR · CV · EN · ES",
        stat2Num: "CVE · EUR · USD",
        metric2: "Geopricing Intelijenti",
        stat3Num: "PDF + Word",
        metric3: "Transcriçon + Revison Humano",
        servicesKicker: "Arquitetura di Serviços",
        servicesTitle: "Soluçons ku Lucro i Rigor Pa Cada Mercado",
        servicesLead: "Preços ajustadu automaticamenti pa bu zona pa garanti qualidade i ganho justo pa consultores.",
        perSession: "/ sesson 50 min",
        perPage: "/ página (~250 pal.)",
        fromPrefix: "Desdi",
        perProject: "/ projetu",
        techBadge: "Alta Perfórmanci",
        sPsicoTitle: "Psicologia Clínico, Saúde, Escolar & Educacional",
        sPsicoLi1: "Psicologia clínico i di saúde",
        sPsicoLi2: "Psicologia escolar i educacional",
        sPsicoLi3: "Apoio emocional, foco i regulason",
        sAcadTitle: "Mentoria Académiku & Tesi",
        sAcadLi1: "Orientaçon metodológico di tesi i TFC",
        sAcadLi2: "Struturaçon cíentífico i defesa académico",
        sAcadLi3: "Acompanhamento ku rigor académico",
        sEscolarTitle: "Apoio Escolar & Explicaçon",
        sEscolarLi1: "Acompanhamento escolar i reforço",
        sEscolarLi2: "Método di estudo i organizaçon",
        sEscolarLi3: "Preparaçon pa provas i exames",
        sLinguasTitle: "Linguas, Traduçon & Revison Humano",
        sLinguasLi1: "Traduçon i redaçon multilingue (PT, FR, CV, EN, ES)",
        sLinguasLi2: "Revison humano rigoroso di testu i documento",
        sLinguasLi3: "Mínimo 2 página ou +35% na testo técnico",
        sIntegracaoTitle: "Integraçon Sócio-Profissional",
        sIntegracaoLi1: "Adaptaçon profisional, CV i entrevista",
        sIntegracaoLi2: "Inserçon na trabadju i mobilidadi internacional",
        sIntegracaoLi3: "Plano prático pa entra na mercado",
        sDigitalTitle: "Engenharia Digital, Web, Automaçon & Agentis IA",
        sDigitalLi1: "Websites di alta converson i arquitetura digital",
        sDigitalLi2: "Automaçon n8n, WhatsApp, CRM i APIs",
        sDigitalLi3: "Agentis di IA inteligente (setup + manutenson)",
        cardBtn: "Skodje Serviço →",
        trBadge: "🎧 Áudio Pa PDF & Word (.DOCX) • Pagamento Antis di Baixa",
        trTitle: "Transcriçon Profissional Ku Entrega na PDF i Word",
        trLead: "Testa primeru demonstrason real sem gasta token di IA. Download di PDF i Word ta liberta sô dipôz di confirma pagamento.",
        demoKicker: "Demonstraçon Real Pronto (\"Efeito Uau!\")",
        demoTitle: "Amostra: Intrevista Académico & Reunion Executivo (00:45)",
        demoSub: "Odja modi ki sistema ta organiza testu ku tópicos, PDF limpo i Word editável.",
        btnPreviewPdf: "📄 Odja PDF",
        btnPreviewDocx: "📝 Odja Word (.docx)",
        lblTrPack: "Skodje Pacoti di Minutos *",
        lblHumanReview: "Revison Humano Especialisado (Éstra)",
        revOptNone: "Sem revison humano (Sô formatason PDF + Word)",
        lblAudioQual: "Condiçon di Áudio",
        qualNormal: "Áudio claro / vóz limpo (Preço padron)",
        qualNoisy: "Barudjo na fundo / tchêu pessoa ta fla (+30%)",
        lblTrTotal: "Total di Pacote di Transcriçon:",
        payTitle: "1. Faze Pagamento Antes di Liberta Download (PDF + Word)",
        payDesc: "Pa evita abuso i garante entrega sério, ficheiro PDF i Word ta liberta dipôz di pagamento.",
        confirmPayLabel: "N ta confirma ma N faze pagamento na link Stripe ou transferéncia bancário i N mete referéncia pa liberta PDF i Word.",
        lblPayRef: "Referéncia / Comprovativo di Pagamento *",
        lblAudioFile: "Fichero di Áudiu (MP3, WAV, M4A, OGG)",
        lockedMsg: "🔒 Download trancado: mete referéncia di pagamento i marca confirmaçon riba.",
        unlockedMsg: "🔓 Pagamento confirmado! Bu pode faze download di PDF i Word (.docx).",
        teamKicker: "Liderança & Espesializaçon",
        teamTitle: "Dupla Multidisciplinar",
        teamLead: "Roteamento inteligenti pa Cada área pa resposta rápido i sério.",
        fmRole: "Engenharia Digital, IA, Apoiu Escolar, Linguas & Integraçon",
        fmBio: "Especialista na Engenharia Digital, Web, Automaçon & Agentis IA, Apoiu Escolar, Linguas, Revison Humanu i Integraçon Sósiu-Profisional. E-mail: cvboypro@gmail.com.",
        fmLoc: "📍 Fransa / Kabu Verdi / Remotu Global",
        hcRole: "Mentoria Académico, Psicologia, Linguas, Integraçon & IA",
        hcBio: "Especialista na Mentoria Académico / Tesi, Psicologia Clínico i di Saúd, Psicologia Escolar i Educacional, Linguas, Integraçon Sócio-Profissional, Engenharia Digital, Automaçon, Agentis IA i Revison Humano. E-mail: pintoc98@gmail.com.",
        hcLoc: "📍 Cabo Verde / Remoto Global",
        directWa: "WhatsApp Diretu ↗",
        simBadge: "⚡ Triagen Automatizado + Webhook n8n",
        simTitle: "Configura Bu Consultoria ou Projeto",
        simLead: "Bu pedido ta bai pa webhook, ta grava na Google Sheets, ta manda konfirmaçon pa e-mail i ta abri WhatsApp di consultor.",
        lblService: "Área / Serviçu Pretendido *",
        lblConsultant: "Consultor Pretendido *",
        lblQtySessions: "Númeru di Sessons / Unidades:",
        lblQtyPages: "Número di Páginas (mín. 1):",
        lblEstimate: "Investimentu Estimadu:",
        lblDigitalScope: "Modalidade di Projeto Digital / IA:",
        optWeb: "Engenharia Digital / Web / Sites",
        optAuto: "Automaçon n8n / WhatsApp / CRM",
        optAgent: "Agentis di IA & Fluxus Inteligente (+ Manutençon)",
        optFull: "Ecossistema Completo Web + Agentis IA (Sob Consulta)",
        customQuote: "Sob Consulta",
        lblName: "Bu Nome Completo *",
        lblWhatsapp: "Bu WhatsApp (ku indicativo) *",
        lblEmail: "Bu E-mail *",
        lblMsg: "Descreve un poco bu objetivu ou prazo *",
        gdprText: "N ta concorda cu tratamento confidencial di nhas dados conforme",
        privacyLink: "Política di Privacidade (RGPD)",
        termsLink: "Termos di Serviço",
        btnSubmit: "Regista Pedido & Abri WhatsApp di Consultor",
        btnSending: "A regista pedido...",
        faqKicker: "Dúvidas Frequentes",
        faqTitle: "Perguntas & Respostas",
        q1: "Modi ki Geopricing (CVE / EUR / USD) ta funciona?",
        a1: "Sistema ta odja bu zona (Cabo Verde na CVE, Europa na EUR ou Internacional na USD) i ta dexa bu muda moeda na riba qualquer hora ki bu kre.",
        q2: "Modi ki transcriçon na PDF i Word ku pagamento antis ta funciona?",
        a2: "Bu ta odja demonstraçon sem gasta token, skodje pacote di minutos (ku opçion di revison humano), paga na Stripe ou transferéncia i dipôz ta baixa PDF i Word (.docx).",
        q3: "kenha ki ta apoia cada área na GlobalMind Consulting?",
        a3: "Florivindo Monteiro ta apoia na Apoio Escolar, Linguas, Integraçon Sócio-Profissional, Engenharia Digital / IA / Web i Automaçon & Agentis IA. Dotora Hirondina da Conceição Pinto Évora ta apoia na Mentoria Académico / Tesi, Psicologia (Clínico i Saúde / Escolar i Educacional), Linguas, Integraçon Sócio-Profissional, Engenharia Digital / Automaçon, Agentis IA i Revison Humano.",
        q4: "Ki métodos di pagamento nhos ta aceta?",
        a4: "Nu ta aceta pagamento online na link Stripe, transferéncia/depósito na Cabo Verde (dados bancários mandado na privado pa segurança) i combinado na atendimento.",
        footerDesc: "Consultoria Multidisciplinar, Engenharia Digital, Agentis IA & Transcriçon PDF/Word. Contatos: cvboypro@gmail.com i pintoc98@gmail.com.",
        srvPsico: "Psicologia Clínico, Saúde, Escolar & Educacional",
        srvAcad: "Mentoria Académico & Tesi",
        srvEscolar: "Apoio Escolar & Explicaçon",
        srvLinguas: "Linguas, Traduçon & Revison Humano",
        srvIntegracao: "Integraçon Sócio-Profissional",
        srvDigital: "Engenharia Digital, Web, Automaçon & Agentis IA",
        unitSession: "sesson",
        unitPage: "página",
        pack15Label: "Express (té 15 min)",
        pack60Label: "Académico / Reunion (té 60 min)",
        pack180Label: "Pack Investigaçon (té 180 min)",
        rev15Label: "+ Revison Humano (15 min)",
        rev30Label: "+ Revison Humano (30 min)"
    },
    en: {
        topBanner: "🌐 International 100% Remote & Automated Consulting • PT · FR · CV · EN · ES",
        brandSub: "Consulting & Digital Systems",
        navServices: "Services",
        navTranscript: "PDF/Word Transcript",
        navTeam: "Consultants",
        navSimulator: "Simulator & Booking",
        navFaq: "FAQ",
        heroBadge: "✦ Human Excellence, Automation & Digital Engineering",
        heroTitle: "Strategic Clarity, Academic Rigor, and High-Performance Digital Systems",
        heroSubtitle: "Specialized consulting, tutoring and languages, socio-professional integration, AI agents, and paid audio-to-PDF/Word transcription — priced by market.",
        heroBtnPrimary: "Simulate & Book Now",
        heroBtnTranscript: "Audio Transcript (PDF + Word)",
        stat1Num: "5 Languages",
        metric1: "PT · FR · CV · EN · ES",
        stat2Num: "CVE · EUR · USD",
        metric2: "Smart Geopricing",
        stat3Num: "PDF + Word",
        metric3: "Transcript + Human Review",
        servicesKicker: "Service Architecture",
        servicesTitle: "Profitable, Rigorous Solutions For Every Market",
        servicesLead: "Pricing automatically adapts to your selected market to protect consultant margins and delivery quality.",
        perSession: "/ 50 min session",
        perPage: "/ page (~250 words)",
        fromPrefix: "From",
        perProject: "/ project",
        techBadge: "High Performance",
        sPsicoTitle: "Clinical, Health, School & Educational Psychology",
        sPsicoLi1: "Clinical and health psychology",
        sPsicoLi2: "School and educational psychology",
        sPsicoLi3: "Emotional support, focus, and regulation",
        sAcadTitle: "Academic Mentorship & Theses",
        sAcadLi1: "Methodological guidance for theses and dissertations",
        sAcadLi2: "Academic structure and defense preparation",
        sAcadLi3: "Rigorous academic guidance",
        sEscolarTitle: "School Support & Tutoring",
        sEscolarLi1: "Ongoing school support and reinforcement",
        sEscolarLi2: "Study habits and task organization",
        sEscolarLi3: "Exam and assessment preparation",
        sLinguasTitle: "Languages, Translation & Human Review",
        sLinguasLi1: "Multilingual translation and writing (PT, FR, CV, EN, ES)",
        sLinguasLi2: "Thorough human review of texts and documents",
        sLinguasLi3: "2-page minimum or +35% for technical texts",
        sIntegracaoTitle: "Socio-Professional Integration",
        sIntegracaoLi1: "Career adaptation, CV, and interview prep",
        sIntegracaoLi2: "Job market integration and international mobility",
        sIntegracaoLi3: "Actionable career positioning plan",
        sDigitalTitle: "Digital Engineering, Web, Automation & AI Agents",
        sDigitalLi1: "High-converting websites and digital architecture",
        sDigitalLi2: "n8n automation, WhatsApp, CRM, and APIs",
        sDigitalLi3: "Smart AI agents (setup + maintenance)",
        cardBtn: "Select Service →",
        trBadge: "🎧 Audio To PDF & Word (.DOCX) • Payment Before Download",
        trTitle: "Professional Transcription With PDF and Word Delivery",
        trLead: "Preview the live sample first without spending AI tokens. PDF and Word downloads unlock only after payment confirmation.",
        demoKicker: "Live Sample Ready (\"Wow Factor!\")",
        demoTitle: "Sample: Academic Interview & Executive Call (00:45)",
        demoSub: "See structured topics, clean PDF layout, and editable Word (.docx) formatting.",
        btnPreviewPdf: "📄 Preview PDF",
        btnPreviewDocx: "📝 Preview Word (.docx)",
        lblTrPack: "Select Minute Package *",
        lblHumanReview: "Specialized Human Review (Add-on)",
        revOptNone: "No human review (PDF + Word formatting only)",
        lblAudioQual: "Audio Condition",
        qualNormal: "Clear audio / distinct voice (Standard rate)",
        qualNoisy: "Background noise / multiple speakers (+30%)",
        lblTrTotal: "Transcription Package Total:",
        payTitle: "1. Complete Payment Before Unlocking Download (PDF + Word)",
        payDesc: "To prevent abuse and guarantee reliable delivery, PDF and Word files are unlocked after payment confirmation.",
        confirmPayLabel: "I confirm I completed payment via the Stripe link or bank transfer and entered the reference to unlock PDF and Word files.",
        lblPayRef: "Payment Reference / Receipt *",
        lblAudioFile: "Audio File (MP3, WAV, M4A, OGG)",
        lockedMsg: "🔒 Download locked: enter payment reference and check confirmation above.",
        unlockedMsg: "🔓 Payment confirmed! You can now download PDF and Word (.docx) files.",
        teamKicker: "Leadership & Expertise",
        teamTitle: "The Multidisciplinary Duo",
        teamLead: "Smart routing by specialty for fast, structured follow-up.",
        fmRole: "Digital Engineering, AI, Tutoring, Languages & Integration",
        fmBio: "Specialist in Digital Engineering, Web, Automation & AI Agents, School Support, Languages, Human Review, and Socio-Professional Integration. Email: cvboypro@gmail.com.",
        fmLoc: "📍 France / Cape Verde / Global Remote",
        hcRole: "Academic Mentorship, Psychology, Languages, Integration & AI",
        hcBio: "Specialist in Academic Mentorship / Theses, Clinical & Health Psychology, School & Educational Psychology, Languages, Socio-Professional Integration, Digital Engineering, Automation, AI Agents, and Human Review. Email: pintoc98@gmail.com.",
        hcLoc: "📍 Cape Verde / Global Remote",
        directWa: "Direct WhatsApp ↗",
        simBadge: "⚡ Automated Triage + n8n Webhook",
        simTitle: "Configure Your Consultation or Project",
        simLead: "Your request goes to the webhook, logs in Google Sheets, sends email confirmation, and opens the right consultant on WhatsApp.",
        lblService: "Desired Area / Service *",
        lblConsultant: "Preferred Consultant *",
        lblQtySessions: "Number of Sessions / Units:",
        lblQtyPages: "Number of Pages (min. 1):",
        lblEstimate: "Estimated Investment:",
        lblDigitalScope: "Digital / AI Project Scope:",
        optWeb: "Digital Engineering / Web / Sites",
        optAuto: "n8n / WhatsApp / CRM Automation",
        optAgent: "AI Agents & Smart Workflows (+ Maintenance)",
        optFull: "Full Web + AI Agents Ecosystem (Custom Quote)",
        customQuote: "Custom Quote",
        lblName: "Your Full Name *",
        lblWhatsapp: "Your WhatsApp (with country code) *",
        lblEmail: "Your E-mail *",
        lblMsg: "Briefly describe your goal or timeline *",
        gdprText: "I agree to the confidential processing of my data in accordance with the",
        privacyLink: "Privacy Policy (GDPR)",
        termsLink: "Terms of Service",
        btnSubmit: "Log Request & Open Consultant WhatsApp",
        btnSending: "Logging request...",
        faqKicker: "Common Questions",
        faqTitle: "Frequently Asked Questions",
        q1: "How does Geopricing (CVE / EUR / USD) work?",
        a1: "The platform automatically detects your region (Cape Verde in CVE, Europe in EUR, or International in USD) and lets you switch manually at the top anytime.",
        q2: "How does paid audio-to-PDF/Word transcription work?",
        a2: "Preview the sample with zero token cost, choose your minute pack (and optional human review), pay via Stripe or bank transfer, then download PDF and Word (.docx).",
        q3: "Who handles each specialty at GlobalMind Consulting?",
        a3: "Florivindo Monteiro handles School Support, Languages, Socio-Professional Integration, Digital Engineering / AI / Web, and Automation & AI Agents. Doutora Hirondina da Conceição Pinto Évora handles Academic Mentorship / Theses, Psychology (Clinical & Health / School & Educational), Languages, Socio-Professional Integration, Digital Engineering / Automation, AI Agents, and Human Review.",
        q4: "What payment methods are accepted?",
        a4: "Online checkout via Stripe link, bank transfer/deposit in Cape Verde (bank coordinates shared privately for security), and arrangements confirmed during follow-up.",
        footerDesc: "Multidisciplinary Consulting, Digital Engineering, AI Agents & PDF/Word Transcription. Contacts: cvboypro@gmail.com and pintoc98@gmail.com.",
        srvPsico: "Clinical, Health, School & Educational Psychology",
        srvAcad: "Academic Mentorship & Theses",
        srvEscolar: "School Support & Tutoring",
        srvLinguas: "Languages, Translation & Human Review",
        srvIntegracao: "Socio-Professional Integration",
        srvDigital: "Digital Engineering, Web, Automation & AI Agents",
        unitSession: "session",
        unitPage: "page",
        pack15Label: "Express (up to 15 min)",
        pack60Label: "Academic / Meeting (up to 60 min)",
        pack180Label: "Research Pack (up to 180 min)",
        rev15Label: "+ Human Review (15 min)",
        rev30Label: "+ Human Review (30 min)"
    },
    es: {
        topBanner: "🌐 Consultoría Internacional 100% Remota y Automatizada • PT · FR · CV · EN · ES",
        brandSub: "Consultoría y Sistemas Digitales",
        navServices: "Servicios",
        navTranscript: "Transcripción PDF/Word",
        navTeam: "Consultores",
        navSimulator: "Simulador y Cita",
        navFaq: "FAQ",
        heroBadge: "✦ Excelencia Humana, Automatización e Ingeniería Digital",
        heroTitle: "Claridad Estratégica, Rigor Académico y Sistemas Digitales de Alto Rendimiento",
        heroSubtitle: "Consultoría especializada, apoyo escolar y de idiomas, integración socio-profesional, agentes de IA y transcripción de pago en PDF y Word — adaptada a su mercado.",
        heroBtnPrimary: "Simular Presupuesto y Agendar",
        heroBtnTranscript: "Transcripción Audio (PDF + Word)",
        stat1Num: "5 Idiomas",
        metric1: "PT · FR · CV · EN · ES",
        stat2Num: "CVE · EUR · USD",
        metric2: "Geopricing Inteligente",
        stat3Num: "PDF + Word",
        metric3: "Transcripción + Revisión Humana",
        servicesKicker: "Arquitectura de Servicios",
        servicesTitle: "Soluciones Rentables y Rigurosas Para Cada Mercado",
        servicesLead: "Precios ajustados automáticamente a la región seleccionada para proteger márgenes y calidad.",
        perSession: "/ sesión 50 min",
        perPage: "/ pág. (~250 pal.)",
        fromPrefix: "Desde",
        perProject: "/ proyecto",
        techBadge: "Alto Rendimiento",
        sPsicoTitle: "Psicología Clínica, Salud, Escolar y Educacional",
        sPsicoLi1: "Psicología clínica y de la salud",
        sPsicoLi2: "Psicología escolar y educacional",
        sPsicoLi3: "Apoyo emocional, enfoque y regulación",
        sAcadTitle: "Mentoría Académica y Tesis",
        sAcadLi1: "Orientación metodológica de tesis y TFC",
        sAcadLi2: "Estructura científica y defensa académica",
        sAcadLi3: "Acompañamiento académico riguroso",
        sEscolarTitle: "Apoyo Escolar y Clases",
        sEscolarLi1: "Seguimiento escolar y refuerzo",
        sEscolarLi2: "Métodos de estudio y organización",
        sEscolarLi3: "Preparación para exámenes",
        sLinguasTitle: "Idiomas, Traducción y Revisión Humana",
        sLinguasLi1: "Traducción y redacción multilingüe (PT, FR, CV, EN, ES)",
        sLinguasLi2: "Revisión humana rigurosa de documentos",
        sLinguasLi3: "Mínimo 2 páginas o +35% en textos técnicos",
        sIntegracaoTitle: "Integración Socio-Profesional",
        sIntegracaoLi1: "Adaptación profesional, CV y entrevistas",
        sIntegracaoLi2: "Inserción laboral y movilidad internacional",
        sIntegracaoLi3: "Plan práctico de posicionamiento laboral",
        sDigitalTitle: "Ingeniería Digital, Web, Automatización y Agentes IA",
        sDigitalLi1: "Sitios web de alta conversión y arquitectura digital",
        sDigitalLi2: "Automatización n8n, WhatsApp, CRM y APIs",
        sDigitalLi3: "Agentes de IA inteligentes (setup + mantenimiento)",
        cardBtn: "Seleccionar Servicio →",
        trBadge: "🎧 Audio A PDF y Word (.DOCX) • Pago Antes de Descargar",
        trTitle: "Transcripción Profesional Con Entrega en PDF y Word",
        trLead: "Pruebe primero la muestra real sin gastar tokens de IA. La descarga de PDF y Word se habilita tras confirmar el pago.",
        demoKicker: "Muestra Real Lista (\"¡Efecto Wow!\")",
        demoTitle: "Muestra: Entrevista Académica y Reunión Ejecutiva (00:45)",
        demoSub: "Vea la estructura por temas, diseño PDF limpio y formato Word (.docx) editable.",
        btnPreviewPdf: "📄 Ver PDF",
        btnPreviewDocx: "📝 Ver Word (.docx)",
        lblTrPack: "Elija el Paquete de Minutos *",
        lblHumanReview: "Revisión Humana Especializada (Extra)",
        revOptNone: "Sin revisión humana (Formato PDF + Word)",
        lblAudioQual: "Condición del Audio",
        qualNormal: "Audio claro / voz nítida (Tarifa estándar)",
        qualNoisy: "Ruido de fondo / varios hablantes (+30%)",
        lblTrTotal: "Total del Paquete de Transcripción:",
        payTitle: "1. Realice el Pago Antes de Liberar la Descarga (PDF + Word)",
        payDesc: "Para evitar abusos y asegurar la entrega, los archivos PDF y Word se liberan tras confirmar el pago.",
        confirmPayLabel: "Confirmo que realicé el pago mediante el enlace Stripe o transferencia bancaria e ingresé la referencia para liberar PDF y Word.",
        lblPayRef: "Referencia / Comprobante de Pago *",
        lblAudioFile: "Archivo de Audio (MP3, WAV, M4A, OGG)",
        lockedMsg: "🔒 Descarga bloqueada: ingrese la referencia de pago y marque la confirmación arriba.",
        unlockedMsg: "🔓 ¡Pago confirmado! Ya puede descargar los archivos PDF y Word (.docx).",
        teamKicker: "Liderazgo y Especialización",
        teamTitle: "El Dúo Multidisciplinar",
        teamLead: "Enrutamiento inteligente por especialidad para respuesta rápida y rigurosa.",
        fmRole: "Ingeniería Digital, IA, Apoyo Escolar, Idiomas e Integración",
        fmBio: "Especialista en Ingeniería Digital, Web, Automatización y Agentes IA, Apoyo Escolar, Idiomas, Revisión Humana e Integración Socio-Profesional. Correo: cvboypro@gmail.com.",
        fmLoc: "📍 Francia / Cabo Verde / Remoto Global",
        hcRole: "Mentoría Académica, Psicología, Idiomas, Integración e IA",
        hcBio: "Especialista en Mentoría Académica / Tesis, Psicología Clínica y de la Salud, Psicología Escolar y Educacional, Idiomas, Integración Socio-Profesional, Ingeniería Digital, Automatización, Agentes IA y Revisión Humana. Correo: pintoc98@gmail.com.",
        hcLoc: "📍 Cabo Verde / Remoto Global",
        directWa: "WhatsApp Directo ↗",
        simBadge: "⚡ Triaje Automatizado + Webhook n8n",
        simTitle: "Configure Su Consultoría o Proyecto",
        simLead: "Su solicitud se envía al webhook, se registra en Google Sheets, envía confirmación por correo y abre el WhatsApp del consultor.",
        lblService: "Área / Servicio Deseado *",
        lblConsultant: "Consultor Deseado *",
        lblQtySessions: "Número de Sesiones / Unidades:",
        lblQtyPages: "Número de Páginas (mín. 1):",
        lblEstimate: "Inversión Estimada:",
        lblDigitalScope: "Modalidad del Proyecto Digital / IA:",
        optWeb: "Ingeniería Digital / Web / Sitios",
        optAuto: "Automatización n8n / WhatsApp / CRM",
        optAgent: "Agentes de IA y Flujos Inteligentes (+ Mantenimiento)",
        optFull: "Ecosistema Completo Web + Agentes IA (A Medida)",
        customQuote: "A Medida",
        lblName: "Su Nombre Completo *",
        lblWhatsapp: "Su WhatsApp (con prefijo) *",
        lblEmail: "Su Correo Electrónico *",
        lblMsg: "Describa brevemente su objetivo o plazo *",
        gdprText: "Acepto el tratamiento confidencial de mis datos conforme a la",
        privacyLink: "Política de Privacidad (RGPD)",
        termsLink: "Términos de Servicio",
        btnSubmit: "Registrar Solicitud y Abrir WhatsApp",
        btnSending: "Registrando solicitud...",
        faqKicker: "Dudas Frecuentes",
        faqTitle: "Preguntas y Respuestas",
        q1: "¿Cómo funciona el Geopricing (CVE / EUR / USD)?",
        a1: "La plataforma detecta automáticamente su región (Cabo Verde en CVE, Europa en EUR o Internacional en USD) y permite cambiar manualmente arriba en cualquier momento.",
        q2: "¿Cómo funciona la transcripción a PDF y Word con pago previo?",
        a2: "Pruebe la muestra sin gastar tokens, elija su paquete de minutos (con revisión humana opcional), pague por Stripe o transferencia y descargue PDF y Word (.docx).",
        q3: "¿Quién atiende cada especialidad en GlobalMind Consulting?",
        a3: "Florivindo Monteiro atiende Apoyo Escolar, Idiomas, Integración Socio-Profesional, Ingeniería Digital / IA / Web y Automatización y Agentes IA. La Doutora Hirondina da Conceição Pinto Évora atiende Mentoría Académica / Tesis, Psicología (Clínica y Salud / Escolar y Educacional), Idiomas, Integración Socio-Profesional, Ingeniería Digital / Automatización, Agentes IA y Revisión Humana.",
        q4: "¿Qué métodos de pago aceptan?",
        a4: "Pago en línea mediante enlace Stripe, transferencia/depósito en Cabo Verde (datos bancarios enviados en privado por seguridad) y acuerdos confirmados durante el seguimiento.",
        footerDesc: "Consultoría Multidisciplinar, Ingeniería Digital, Agentes IA y Transcripción PDF/Word. Contactos: cvboypro@gmail.com y pintoc98@gmail.com.",
        srvPsico: "Psicología Clínica, Salud, Escolar y Educacional",
        srvAcad: "Mentoría Académica y Tesis",
        srvEscolar: "Apoyo Escolar y Clases",
        srvLinguas: "Idiomas, Traducción y Revisión Humana",
        srvIntegracao: "Integración Socio-Profesional",
        srvDigital: "Ingeniería Digital, Web, Automatización y Agentes IA",
        unitSession: "sesión",
        unitPage: "página",
        pack15Label: "Express (hasta 15 min)",
        pack60Label: "Académico / Reunión (hasta 60 min)",
        pack180Label: "Pack Investigación (hasta 180 min)",
        rev15Label: "+ Revisión Humana (15 min)",
        rev30Label: "+ Revisión Humana (30 min)"
    }
};

function updateAllGeoPrices() {
    const dict = i18n[currentLang] || i18n.pt;
    const geo = GEO_PRICING[currentGeo] || GEO_PRICING.eu;

    const pPsico = formatMoney(geo.psicologia);
    const pAcad = formatMoney(geo.academico);
    const pEscolar = formatMoney(geo.apoioEscolar);
    const pLinguas = formatMoney(geo.linguas);
    const pIntegracao = formatMoney(geo.integracao);
    const pWeb = formatMoney(geo.digitalWeb);
    const pAuto = formatMoney(geo.digitalAuto);

    document.getElementById('cardPricePsico').textContent = pPsico;
    document.getElementById('cardPriceAcad').textContent = pAcad;
    document.getElementById('cardPriceEscolar').textContent = pEscolar;
    document.getElementById('cardPriceLinguas').textContent = pLinguas;
    document.getElementById('cardPriceIntegracao').textContent = pIntegracao;
    document.getElementById('cardPriceDigital').textContent = `${dict.fromPrefix} ${pWeb}`;

    document.getElementById('optPsicoEl').textContent = `${dict.srvPsico} (${pPsico} / ${dict.unitSession})`;
    document.getElementById('optAcadEl').textContent = `${dict.srvAcad} (${pAcad} / ${dict.unitSession})`;
    document.getElementById('optEscolarEl').textContent = `${dict.srvEscolar} (${pEscolar} / ${dict.unitSession})`;
    document.getElementById('optLinguasEl').textContent = `${dict.srvLinguas} (${pLinguas} / ${dict.unitPage})`;
    document.getElementById('optIntegracaoEl').textContent = `${dict.srvIntegracao} (${pIntegracao} / ${dict.unitSession})`;
    document.getElementById('optDigitalEl').textContent = `${dict.srvDigital} (${dict.fromPrefix} ${pWeb})`;

    document.getElementById('optWebEl').textContent = `${dict.optWeb} (${dict.fromPrefix} ${pWeb})`;
    document.getElementById('optAutoEl').textContent = `${dict.optAuto} (${dict.fromPrefix} ${pAuto})`;
    document.getElementById('optAgentEl').textContent = `${dict.optAgent} (${dict.fromPrefix} ${pAuto})`;
    document.getElementById('optFullEl').textContent = dict.optFull;

    document.getElementById('trOpt15').textContent = `${dict.pack15Label} — ${formatMoney(geo.tr15)}`;
    document.getElementById('trOpt60').textContent = `${dict.pack60Label} — ${formatMoney(geo.tr60)}`;
    document.getElementById('trOpt180').textContent = `${dict.pack180Label} — ${formatMoney(geo.tr180)}`;

    document.getElementById('revOptNone').textContent = dict.revOptNone;
    document.getElementById('revOpt15').textContent = `${dict.rev15Label} — +${formatMoney(geo.rev15)}`;
    document.getElementById('revOpt30').textContent = `${dict.rev30Label} — +${formatMoney(geo.rev30)}`;

    calculateEstimate();
    updateTranscriptQuote();
}

function setGeoRegion(geoKey) {
    if (!GEO_PRICING[geoKey]) return;
    currentGeo = geoKey;
    document.getElementById('geoRegionSelect').value = geoKey;
    updateAllGeoPrices();
}

function setLanguage(lang, btn) {
    currentLang = lang;
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const dict = i18n[lang] || i18n.pt;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
    });

    updateAllGeoPrices();
    toggleDownloadUnlock();
}

function toggleMobileMenu() {
    document.getElementById('navLinks').classList.toggle('active');
}

function closeMobileMenu() {
    document.getElementById('navLinks').classList.remove('active');
}

function selectServiceFromCard(serviceKey, consultantName) {
    document.getElementById('serviceType').value = serviceKey;
    document.getElementById('consultantSelect').value = consultantName;
    calculateEstimate();
    document.getElementById('simulador').scrollIntoView({ behavior: 'smooth' });
}

function calculateEstimate() {
    const service = document.getElementById('serviceType').value;
    const qtyRow = document.getElementById('quantityRow');
    const digitalBox = document.getElementById('digitalTierBox');
    const qtyLabel = document.getElementById('quantityLabel');
    const qty = Math.max(1, parseInt(document.getElementById('quantityInput').value) || 1);
    const dict = i18n[currentLang] || i18n.pt;
    const geo = GEO_PRICING[currentGeo] || GEO_PRICING.eu;

    if (service === 'digital') {
        qtyRow.style.display = 'none';
        digitalBox.style.display = 'block';
        const scope = document.getElementById('digitalScope').value;
        const digitalLabels = {
            web: `${dict.fromPrefix} ${formatMoney(geo.digitalWeb)}`,
            automacao: `${dict.fromPrefix} ${formatMoney(geo.digitalAuto)}`,
            agentes_ia: `${dict.fromPrefix} ${formatMoney(geo.digitalAuto)}`,
            completo: dict.customQuote
        };
        document.getElementById('digitalEstimateBox').textContent = digitalLabels[scope];
    } else {
        qtyRow.style.display = 'grid';
        digitalBox.style.display = 'none';

        let unitPrice = geo.psicologia;
        if (service === 'linguas') {
            unitPrice = geo.linguas;
            qtyLabel.textContent = dict.lblQtyPages;
        } else if (service === 'academico') {
            unitPrice = geo.academico;
            qtyLabel.textContent = dict.lblQtySessions;
        } else if (service === 'apoio_escolar') {
            unitPrice = geo.apoioEscolar;
            qtyLabel.textContent = dict.lblQtySessions;
        } else if (service === 'integracao') {
            unitPrice = geo.integracao;
            qtyLabel.textContent = dict.lblQtySessions;
        } else {
            unitPrice = geo.psicologia;
            qtyLabel.textContent = dict.lblQtySessions;
        }

        const total = unitPrice * qty;
        document.getElementById('estimateBox').textContent = formatMoney(total);
    }
}

function getTranscriptAmount() {
    const geo = GEO_PRICING[currentGeo] || GEO_PRICING.eu;
    const pack = document.getElementById('transcriptPackage').value;
    const rev = document.getElementById('humanReviewOption').value;
    const qual = document.getElementById('audioQualityOption').value;

    let base = geo.tr60;
    if (pack === 'p15') base = geo.tr15;
    if (pack === 'p180') base = geo.tr180;

    let extraRev = 0;
    if (rev === 'rev15') extraRev = geo.rev15;
    if (rev === 'rev30') extraRev = geo.rev30;

    const subtotal = base + extraRev;
    const noisyMultiplier = qual === 'noisy' ? 1.3 : 1.0;
    return Math.round(subtotal * noisyMultiplier);
}

function updateTranscriptQuote() {
    const total = getTranscriptAmount();
    document.getElementById('transcriptTotalBox').textContent = formatMoney(total);
}

function previewSample(formatType) {
    const titleEl = document.getElementById('sampleDocTitle');
    const boxEl = document.getElementById('samplePreviewBox');
    if (formatType === 'docx') {
        titleEl.textContent = "GLOBALMIND TRANSCRIBER — AMOSTRA PRÉVIA WORD (.DOCX EDITÁVEL)";
        boxEl.classList.add('docx-mode');
    } else {
        titleEl.textContent = "GLOBALMIND TRANSCRIBER — AMOSTRA PRÉVIA DOCUMENTO (.PDF)";
        boxEl.classList.remove('docx-mode');
    }
}

function toggleDownloadUnlock() {
    const checked = document.getElementById('paymentConfirmedCheck').checked;
    const refVal = document.getElementById('paymentRefInput').value.trim();
    const badge = document.getElementById('lockStatusBadge');
    const btnPdf = document.getElementById('btnDownloadPdf');
    const btnDocx = document.getElementById('btnDownloadDocx');
    const dict = i18n[currentLang] || i18n.pt;

    const unlocked = checked && refVal.length >= 3;
    btnPdf.disabled = !unlocked;
    btnDocx.disabled = !unlocked;

    if (unlocked) {
        badge.textContent = dict.unlockedMsg;
        badge.classList.add('unlocked');
    } else {
        badge.textContent = dict.lockedMsg;
        badge.classList.remove('unlocked');
    }
}

function triggerDeliverableDownload(ext) {
    const refVal = document.getElementById('paymentRefInput').value.trim();
    const totalStr = document.getElementById('transcriptTotalBox').textContent;
    const content = [
        "GLOBALMIND CONSULTING — ENTREGA DE TRANSCRIÇÃO",
        `Referência de Pagamento: ${refVal}`,
        `Valor Confirmado: ${totalStr}`,
        `Data: ${new Date().toLocaleString()}`,
        "",
        "Texto Transcrito & Estruturado:",
        "Este ficheiro representa o entregável gerado após validação de pagamento para o formato ." + ext.toUpperCase() + "."
    ].join("\n");

    const mime = ext === 'pdf' ? 'application/pdf' : 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GlobalMind-Transcricao.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

async function handleBookingSubmit(event) {
    event.preventDefault();

    const dict = i18n[currentLang] || i18n.pt;
    const geo = GEO_PRICING[currentGeo] || GEO_PRICING.eu;
    const submitBtn = document.getElementById('submitBtn');
    const submitBtnText = document.getElementById('submitBtnText');

    const serviceSelect = document.getElementById('serviceType');
    const serviceKey = serviceSelect.value;
    const serviceText = serviceSelect.options[serviceSelect.selectedIndex].text;
    const consultant = document.getElementById('consultantSelect').value;
    const name = document.getElementById('clientName').value.trim();
    const clientWa = document.getElementById('clientWhatsapp').value.trim();
    const email = document.getElementById('clientEmail').value.trim();
    const message = document.getElementById('clientMessage').value.trim();

    let quantityInfo = "";
    let estimatedValue = "";

    if (serviceKey === 'digital') {
        const scopeSelect = document.getElementById('digitalScope');
        quantityInfo = scopeSelect.options[scopeSelect.selectedIndex].text;
        estimatedValue = document.getElementById('digitalEstimateBox').textContent;
    } else {
        const qty = document.getElementById('quantityInput').value;
        const unit = serviceKey === 'linguas' ? 'página(s)' : 'sessão(ões)';
        quantityInfo = `${qty} ${unit}`;
        estimatedValue = document.getElementById('estimateBox').textContent;
    }

    const payload = {
        timestamp: new Date().toISOString(),
        origem: "GlobalMind Website",
        nome: name,
        whatsapp: clientWa,
        email: email,
        idioma: currentLang,
        regiaoGeopricing: geo.regionLabel,
        codigoRegiao: currentGeo.toUpperCase(),
        moeda: geo.currency,
        servicoKey: serviceKey,
        servico: serviceText,
        quantidade: quantityInfo,
        valorEstimado: estimatedValue,
        consultor: consultant,
        stripeLink: STRIPE_TRANSCRIPT_LINK,
        mensagem: message
    };

    submitBtn.disabled = true;
    submitBtnText.textContent = dict.btnSending;

    if (N8N_WEBHOOK_URL && N8N_WEBHOOK_URL.startsWith('http')) {
        try {
            await fetch(N8N_WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                keepalive: true,
                body: JSON.stringify(payload)
            });
        } catch (err) {
            console.error("Erro ao enviar webhook n8n:", err);
        }
    }

    submitBtn.disabled = false;
    submitBtnText.textContent = dict.btnSubmit;

    const targetPhone = CONSULTANTS[consultant] || "33751370352";
    const waMessage = `Olá ${consultant}! Vim através da GlobalMind Consulting:\n• Nome: ${name}\n• Mercado/Moeda: ${geo.regionLabel} (${geo.currency})\n• Serviço: ${serviceText}\n• Volume/Modalidade: ${quantityInfo}\n• Estimativa: ${estimatedValue}\n• Resumo: ${message}`;

    window.open(`https://wa.me/${targetPhone}?text=${encodeURIComponent(waMessage)}`, '_blank');
}

function toggleFaq(button) {
    const item = button.parentElement;
    item.classList.toggle('open');
    const icon = button.querySelector('.faq-icon');
    icon.textContent = item.classList.contains('open') ? '−' : '+';
}

function openModal(id) {
    document.getElementById(id).style.display = 'flex';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const detected = detectInitialGeo();
    setGeoRegion(detected);
    toggleDownloadUnlock();
});