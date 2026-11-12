// =========================================================================
// CONFIGURAÇÃO DE INTEGRAÇÃO N8N & CONSULTORES
// =========================================================================
const N8N_WEBHOOK_URL = "https://brain.cvboyrecords.com/webhook/globalmind-lead"; 

const CONSULTANTS = {
    "Dra. Hirondina Conceição": "2389777678",
    "Florivindo Monteiro": "33751370352"
};

let currentLang = 'pt';

const i18n = {
    pt: {
        topBanner: "🌐 Consultoria Internacional 100% Remota & Automatizada • PT · FR · CV · EN · ES",
        brandSub: "Consultoria & Sistemas Digitais",
        navServices: "Serviços",
        navTeam: "Consultores",
        navSimulator: "Simulador & Agendamento",
        navFaq: "FAQ",
        heroBadge: "✦ Excelência Humana & Engenharia Digital",
        heroTitle: "Clareza Mental, Rigor Académico e Sistemas Digitais de Alta Performance",
        heroSubtitle: "Uma abordagem holística que une Psicologia, Comunicação Multilingue, Mentoria Científica e Automação com Inteligência Artificial — sem fronteiras geográficas.",
        heroBtnPrimary: "Simular Orçamento & Agendar",
        heroBtnSecondary: "Explorar Soluções",
        stat1Num: "5 Idiomas",
        metric1: "Atendimento Global",
        stat2Num: "100% Remoto",
        metric2: "Sigilo & Flexibilidade",
        stat3Num: "2 Especialistas",
        metric3: "Ciência Humana + Tecnologia",
        servicesKicker: "Arquitetura Multidisciplinar",
        servicesTitle: "Soluções Sob Medida para Pessoas e Empresas",
        servicesLead: "Transparência total de honorários e acompanhamento personalizado em cada etapa.",
        perSession: "/ sessão 50 min",
        perPage: "/ página",
        perSessionSpec: "/ sessão especializada",
        from150: "Desde 150 €",
        perProject: "/ projeto",
        newBadge: "Novo Pilar Tech",
        s1Title: "Psicologia & Desenvolvimento",
        s1Li1: "Apoio comportamental e gestão de ansiedade",
        s1Li2: "Orientação e transição de carreira",
        s1Li3: "Resolução de bloqueios pessoais e foco",
        s2Title: "Línguas & Comunicação",
        s2Li1: "Redação e revisão profissional em 5 idiomas",
        s2Li2: "Tradução técnica e preparação de entrevistas",
        s2Li3: "Comunicação intercultural internacional",
        s3Title: "Desenvolvimento Académico",
        s3Li1: "Acompanhamento metodológico rigoroso",
        s3Li2: "Orientação para teses, TFCs e artigos",
        s3Li3: "Estratégias de organização e produtividade",
        s4Title: "Engenharia Digital, IA & Sites",
        s4Li1: "Websites de alta conversão e sistemas digitais",
        s4Li2: "Automação de fluxos (n8n, WhatsApp, CRM)",
        s4Li3: "Diagnóstico digital e integração com IA",
        cardBtn: "Selecionar Serviço →",
        teamKicker: "Liderança & Especialização",
        teamTitle: "A Dupla Multidisciplinar",
        teamLead: "Escolha diretamente o especialista ideal para o seu objetivo.",
        hcRole: "Ciências Humanas, Línguas & Academia",
        hcBio: "Especialista em Psicologia, Comunicação Multilingue e Orientação Académica rigorosa. Atendimento humanizado e confidencial.",
        hcLoc: "📍 Cabo Verde / Remoto Global",
        fmRole: "Engenharia Digital, Automação & IA",
        fmBio: "Arquiteto de Sistemas Digitais, Websites de Alta Conversão e Automações Inteligentes para negócios e profissionais.",
        fmLoc: "📍 França / Remoto Global",
        directWa: "WhatsApp Direto ↗",
        flowKicker: "Engenharia do Processo",
        flowTitle: "Como Funciona o Nosso Fluxo Digital",
        f1Title: "Triagem & Simulação",
        f1Desc: "Selecione a área, o volume de páginas/sessões e o consultor pretendido abaixo.",
        f2Title: "Registo Automatizado",
        f2Desc: "O nosso sistema regista o seu dossiê de forma segura e notifica a equipa de imediato.",
        f3Title: "Contacto WhatsApp",
        f3Desc: "É redirecionado diretamente para o WhatsApp do consultor escolhido com o resumo pronto.",
        f4Title: "Sessão Google Meet",
        f4Desc: "Atendimento remoto de alta qualidade com link exclusivo e acompanhamento contínuo.",
        simBadge: "⚡ Triagem & Orçamento Instantâneo",
        simTitle: "Configure a Sua Consultoria",
        simLead: "Preencha os dados abaixo. O seu pedido é registado automaticamente e abre o WhatsApp do consultor selecionado.",
        lblService: "Área / Serviço Pretendido *",
        optPsico: "Psicologia & Apoio Individual (40€ / sessão)",
        optLinguas: "Línguas, Redação & Tradução (20€ / página)",
        optAcad: "Mentoria & Monografias / TFC (45€ / sessão)",
        optDigital: "Engenharia Digital, Automação & Websites (Desde 150€)",
        lblConsultant: "Consultor Pretendido *",
        lblQtySessions: "Número de Sessões (50 min):",
        lblQtyPages: "Número de Páginas:",
        lblEstimate: "Investimento Estimado:",
        lblDigitalScope: "Modalidade do Projeto Digital:",
        optDiag: "Diagnóstico Digital Gratuito (15 min)",
        optLanding: "Landing Page / Website Profissional (Desde 150€)",
        optAuto: "Automação n8n / WhatsApp / CRM (Desde 200€)",
        optFull: "Ecossistema Completo Web + IA (Sob Consulta)",
        lblName: "O Seu Nome Completo *",
        lblWhatsapp: "O Seu WhatsApp (com indicativo) *",
        lblEmail: "O Seu E-mail *",
        lblMsg: "Descreva brevemente o seu objetivo ou prazo *",
        gdprText: "Concordo com o tratamento confidencial dos meus dados para agendamento, conforme a",
        privacyLink: "Política de Privacidade (RGPD)",
        termsLink: "Termos de Serviço",
        btnSubmit: "Registar Pedido & Abrir WhatsApp do Consultor",
        faqKicker: "Dúvidas Frequentes",
        faqTitle: "Perguntas & Respostas",
        q1: "As sessões de Psicologia e Mentoria são 100% confidenciais?",
        a1: "Sim, absolutamente. Seguimos rigorosamente os códigos de ética profissional e o Regulamento Geral sobre a Proteção de Dados (RGPD). Todas as sessões ocorrem em salas privadas encriptadas via Google Meet.",
        q2: "Como funciona a cobrança por página em Línguas e Tradução?",
        a2: "O valor de referência é de 20€ por página padrão (aprox. 250-300 palavras). Após enviar o seu pedido no simulador, analisamos o documento e confirmamos o prazo exato de entrega.",
        q3: "Que tipos de sistemas e automações desenvolvem no pilar Digital?",
        a3: "Desenvolvemos websites profissionais de alta conversão, lojas digitais, integrações com WhatsApp, automações de processos com n8n, Google Sheets/CRM e assistentes com Inteligência Artificial para empresas e profissionais liberais.",
        q4: "Quais são os métodos de pagamento aceites?",
        a4: "Aceitamos transferência bancária europeia (SEPA), MB Way, PayPal e pagamentos internacionais acordados diretamente na confirmação da sessão pelo WhatsApp.",
        footerDesc: "Consultoria Multidisciplinar Online & Engenharia Digital. Atendimento internacional em PT, FR, CV, EN e ES."
    },
    fr: {
        topBanner: "🌐 Conseil International 100% à Distance & Automatisé • PT · FR · CV · EN · ES",
        brandSub: "Conseil & Systèmes Digitaux",
        navServices: "Services",
        navTeam: "Consultants",
        navSimulator: "Simulateur & RDV",
        navFaq: "FAQ",
        heroBadge: "✦ Excellence Humaine & Ingénierie Digitale",
        heroTitle: "Clarté Mentale, Rigueur Académique et Systèmes Digitaux Haute Performance",
        heroSubtitle: "Une approche holistique unissant Psychologie, Communication Multilingue, Mentorat Scientifique et Automatisation IA — sans frontières.",
        heroBtnPrimary: "Simuler & Réserver",
        heroBtnSecondary: "Découvrir les Solutions",
        stat1Num: "5 Langues",
        metric1: "Accompagnement Global",
        stat2Num: "100% À Distance",
        metric2: "Confidentialité & Souplesse",
        stat3Num: "2 Experts",
        metric3: "Sciences Humaines + Tech",
        servicesKicker: "Architecture Multidisciplinaire",
        servicesTitle: "Solutions Sur Mesure pour Particuliers et Entreprises",
        servicesLead: "Transparence totale des honoraires et suivi personnalisé à chaque étape.",
        perSession: "/ séance 50 min",
        perPage: "/ page",
        perSessionSpec: "/ séance spécialisée",
        from150: "Dès 150 €",
        perProject: "/ projet",
        newBadge: "Nouveau Pôle Tech",
        s1Title: "Psychologie & Développement",
        s1Li1: "Soutien comportemental et gestion de l'anxiété",
        s1Li2: "Orientation et transition de carrière",
        s1Li3: "Résolution des blocages personnels",
        s2Title: "Langues & Communication",
        s2Li1: "Rédaction et révision professionnelle en 5 langues",
        s2Li2: "Traduction technique et préparation aux entretiens",
        s2Li3: "Communication interculturelle internationale",
        s3Title: "Développement Académique",
        s3Li1: "Suivi méthodologique rigoureux",
        s3Li2: "Accompagnement mémoires, thèses et articles",
        s3Li3: "Stratégies d'organisation et gestion du temps",
        s4Title: "Ingénierie Digitale, IA & Sites Web",
        s4Li1: "Sites web haute conversion et systèmes digitaux",
        s4Li2: "Automatisation des flux (n8n, WhatsApp, CRM)",
        s4Li3: "Diagnostic digital et intégration IA",
        cardBtn: "Choisir ce Service →",
        teamKicker: "Leadership & Expertise",
        teamTitle: "Le Duo Multidisciplinaire",
        teamLead: "Sélectionnez directement l'expert adapté à votre objectif.",
        hcRole: "Sciences Humaines, Langues & Académie",
        hcBio: "Spécialiste en Psychologie, Communication Multilingue et Orientation Académique rigoureuse. Accompagnement humain et confidentiel.",
        hcLoc: "📍 Cap-Vert / À Distance Global",
        fmRole: "Ingénierie Digitale, Automatisation & IA",
        fmBio: "Architecte de Systèmes Digitaux, Sites Web Haute Conversion et Automatisations Intelligentes pour entreprises et indépendants.",
        fmLoc: "📍 France / À Distance Global",
        directWa: "WhatsApp Direct ↗",
        flowKicker: "Ingénierie du Processus",
        flowTitle: "Notre Flux Opérationnel Digital",
        f1Title: "Tri & Simulation",
        f1Desc: "Sélectionnez le domaine, le volume et le consultant souhaité ci-dessous.",
        f2Title: "Enregistrement Automatisé",
        f2Desc: "Notre système enregistre votre dossier en toute sécurité et alerte l'équipe.",
        f3Title: "Contact WhatsApp",
        f3Desc: "Redirection directe vers le WhatsApp du consultant avec votre résumé prêt.",
        f4Title: "Séance Google Meet",
        f4Desc: "Consultation à distance de haute qualité avec lien privé et suivi continu.",
        simBadge: "⚡ Diagnostic & Devis Instantané",
        simTitle: "Configurez Votre Consultation",
        simLead: "Remplissez le formulaire ci-dessous. Votre demande est enregistrée et ouvre le WhatsApp du consultant choisi.",
        lblService: "Domaine / Service Souhaité *",
        optPsico: "Psychologie & Soutien Individuel (40€ / séance)",
        optLinguas: "Langues, Rédaction & Traduction (20€ / page)",
        optAcad: "Mentorat & Mémoires / Thèses (45€ / séance)",
        optDigital: "Ingénierie Digitale, Automatisation & Sites (Dès 150€)",
        lblConsultant: "Consultant Souhaité *",
        lblQtySessions: "Nombre de Séances (50 min) :",
        lblQtyPages: "Nombre de Pages :",
        lblEstimate: "Investissement Estimé :",
        lblDigitalScope: "Modalité du Projet Digital :",
        optDiag: "Diagnostic Digital Gratuit (15 min)",
        optLanding: "Landing Page / Site Web Professionnel (Dès 150€)",
        optAuto: "Automatisation n8n / WhatsApp / CRM (Dès 200€)",
        optFull: "Écosystème Complet Web + IA (Sur Devis)",
        lblName: "Votre Nom Complet *",
        lblWhatsapp: "Votre WhatsApp (avec indicatif) *",
        lblEmail: "Votre E-mail *",
        lblMsg: "Décrivez brièvement votre objectif ou délai *",
        gdprText: "J'accepte le traitement confidentiel de mes données conformément à la",
        privacyLink: "Politique de Confidentialité (RGPD)",
        termsLink: "Conditions d'Utilisation",
        btnSubmit: "Enregistrer & Ouvrir WhatsApp du Consultant",
        faqKicker: "Questions Fréquentes",
        faqTitle: "Foire Aux Questions",
        q1: "Les séances de Psychologie et Mentorat sont-elles 100% confidentielles ?",
        a1: "Oui, absolument. Nous respectons strictement la déontologie professionnelle et le RGPD. Toutes les séances se déroulent via Google Meet sécurisé.",
        q2: "Comment fonctionne la tarification à la page en Langues et Traduction ?",
        a2: "Le tarif de référence est de 20€ par page standard (env. 250-300 mots). Après envoi de votre demande, nous confirmons le délai exact.",
        q3: "Quels systèmes et automatisations développez-vous dans le pôle Digital ?",
        a3: "Nous créons des sites web haute conversion, boutiques digitales, intégrations WhatsApp, automatisations n8n, CRM Google Sheets et solutions IA sur mesure.",
        q4: "Quels moyens de paiement acceptez-vous ?",
        a4: "Virement bancaire européen (SEPA), PayPal et solutions internationales convenues lors de la confirmation sur WhatsApp.",
        footerDesc: "Conseil Multidisciplinaire en Ligne & Ingénierie Digitale. Accompagnement international en PT, FR, CV, EN et ES."
    },
    cv: {
        topBanner: "🌐 Consultoria Internasional 100% Remotu & Automatizadu • PT · FR · CV · EN · ES",
        brandSub: "Consultoria & Sistemas Digital",
        navServices: "Serviçus",
        navTeam: "Consultoris",
        navSimulator: "Simulador & Marcaçon",
        navFaq: "FAQ",
        heroBadge: "✦ Exceléncia Humana & Engenharia Digital",
        heroTitle: "Clareza Mental, Rigor Académico i Sistemas Digital di Alta Perfórmanci",
        heroSubtitle: "Un abordagem Completu ki ta djunta Psicologia, Comunicaçon Multilingue, Mentoria Científica i Automaçon ku Inteligéncia Artificial — sen frontera.",
        heroBtnPrimary: "Simula Orçamentu & Marca",
        heroBtnSecondary: "Odja Soluçons",
        metric1: "Atendimentu Global",
        metric2: "Sigilu & Flexibilidadi",
        metric3: "Ciéncia Humana + Tecnologia",
        servicesKicker: "Arquitetura Multidisciplinar",
        servicesTitle: "Soluçons Fetu pa Pessoas i Empresas",
        servicesLead: "Transparência total na preçus i acompanhamentu personalizadu.",
        perSession: "/ sesson 50 min",
        perPage: "/ página",
        perSessionSpec: "/ sesson specializada",
        from150: "Desdi 150 €",
        newBadge: "Novu Pilar Tech",
        s1Title: "Psicologia & Desenvolvimentu",
        s1Li1: "Apoiu comportamental i geston di ansiedadi",
        s1Li2: "Orientaçon i transiçon di carrera",
        s1Li3: "Resoluçons di bloqueius pessoal i focu",
        s2Title: "Linguas & Comunicason",
        s2Li1: "Redaçon i revison profissional na 5 lingua",
        s2Li2: "Traduçon técnika i preparaçon pa entrevista",
        s2Li3: "Comunicaçon intercultural internacional",
        s3Title: "Desenvolvimentu Académicu",
        s3Li1: "Acompanhamentu metodológicu rigorosu",
        s3Li2: "Orientaçon pa tesi, TFC i artigus",
        s3Li3: "Estratégia di organizaçon i tempu",
        s4Title: "Engenharia Digital, IA & Sites",
        s4Li1: "Websites di alta converson i sistemas digital",
        s4Li2: "Automason di fluxus (n8n, WhatsApp, CRM)",
        s4Li3: "Diagnósticu digital i integraçon ku IA",
        cardBtn: "Skodji Serviçu →",
        teamKicker: "Liderança & Espesializaçon",
        teamTitle: "Dupla Multidisciplinar",
        teamLead: "Skodji diretamenti especialista ideal pa bu objetivu.",
        hcRole: "Ciéncias Humanas, Linguas & Académia",
        hcBio: "Especialista na Psicologia, Comunicaçon Multilingue i Orientaçon Académica rigorosu. Atendimentu humanizadu i confidencial.",
        fmRole: "Engenharia Digital, Automaçon & IA",
        fmBio: "Arquitetu di Sistemas Digital, Websites di Alta Converson i Automaçons Inteligenti pa negoçius i profissionais.",
        flowKicker: "Engenharia di Processu",
        flowTitle: "Modo ki Nôz Fluxu Digital Ta Funciona",
        f1Title: "Triagen & Simulaçon",
        f1Desc: "Skodje área, Quantidadi di páginas/sessons i consultor embaixu.",
        f2Title: "Registu Automatizadu",
        f2Desc: "Nôz sistema ta regista bu pedidu ku segurança i ta aviza equipa logu.",
        f3Title: "Contactu WhatsApp",
        f3Desc: "Bu ta abri diretu WhatsApp di consultor skodjêdu ku resumu prontu.",
        f4Title: "Sesson Google Meet",
        f4Desc: "Atendimentu remotu di alta qualidadi ku link exclusivu.",
        simBadge: "⚡ Triagen & Orçamentu Instantâniu",
        simTitle: "Configura Bu Consultoria",
        simLead: "Prenchi dadus em baixu. Bu pedidu ta registadu automaticamenti i ta abri WhatsApp di consultor.",
        lblService: "Área / Serviçu Pretendidu *",
        optPsico: "Psicologia & Apoiu Individual (40€ / seson)",
        optLinguas: "Linguas, Redaçon & Traduçon (20€ / pájina)",
        optAcad: "Mentoria & Monografias / TFC (45€ / seson)",
        optDigital: "Engenharia Digital, Automaçon & Sites (Desdi 150€)",
        lblConsultant: "Consultor Pretendidu *",
        lblQtySessions: "Númeru di Sessons (50 min):",
        lblQtyPages: "Númeru di Páginas:",
        lblEstimate: "Investimentu Estimadu:",
        lblDigitalScope: "Modalidadi di Projetu Digital:",
        optDiag: "Diagnósticu Digital Gratuitu (15 min)",
        optLanding: "Landing Page / Website Profisional (Desdi 150€)",
        optAuto: "Automaçon n8n / WhatsApp / CRM (Desdi 200€)",
        optFull: "Ecossistema Completu Web + IA (Sob Consulta)",
        lblName: "Bu Nomi Completu *",
        lblWhatsapp: "Bu WhatsApp (ku indikativu) *",
        lblEmail: "Bu E-mail *",
        lblMsg: "Descreve un pocu bu objectivu ou prazu *",
        gdprText: "N ta concorda cu tratamentu confidencial di nhas dadus conformi",
        privacyLink: "Política di Privacidadi (RGPD)",
        termsLink: "Termus di Serviçu",
        btnSubmit: "Regista Pedidu & Abri WhatsApp di Consultor",
        faqKicker: "Dúvidas Frequentis",
        faqTitle: "Perguntas & Respostas",
        q1: "Sessons di Psicolojia i Mentoria ê 100% confidencial?",
        a1: "Sim, absolutamenti. Nu ta sigui rigorosamenti ética profissional i RGPD. Tudu sessons ta fazedu na sala privadu via Google Meet.",
        q2: "Modo ki cobrança pa página ta funciona na Linguas i Traduçon?",
        a2: "Preçu di referência ê 20€ pa página padron. Dipôz di manda pedidu, nu ta analiza documentu i confirma prazu exatu.",
        q3: "Ki tipu di sistemas i automaçons nhôz ta disenvolve?",
        a3: "Nu ta kria websites profissionais, lojas digital, integraçons ku WhatsApp, automaçons ku n8n, Google Sheets/CRM i soluçons ku Inteligéncia Artificial.",
        q4: "Ki métodus di pagamentu nhos ta aceta?",
        a4: "Nu ta aceta transferência bancária europeia (SEPA), MB Way, PayPal i pagamentus internacional combinadu na WhatsApp.",
        footerDesc: "Consultoria Multidisciplinar Online & Engenharia Digital. Atendimentu internacional na PT, FR, CV, EN i ES."
    },
    en: {
        topBanner: "🌐 International 100% Remote & Automated Consulting • PT · FR · CV · EN · ES",
        brandSub: "Consulting & Digital Systems",
        navServices: "Services",
        navTeam: "Consultants",
        navSimulator: "Simulator & Booking",
        navFaq: "FAQ",
        heroBadge: "✦ Human Excellence & Digital Engineering",
        heroTitle: "Mental Clarity, Academic Rigor, and High-Performance Digital Systems",
        heroSubtitle: "A holistic approach uniting Psychology, Multilingual Communication, Scientific Mentorship, and AI Automation — without borders.",
        heroBtnPrimary: "Simulate & Book Now",
        heroBtnSecondary: "Explore Solutions",
        stat1Num: "5 Languages",
        metric1: "Global Reach",
        stat2Num: "100% Remote",
        metric2: "Confidential & Flexible",
        stat3Num: "2 Specialists",
        metric3: "Human Science + Tech",
        servicesKicker: "Multidisciplinary Architecture",
        servicesTitle: "Tailored Solutions for Individuals & Businesses",
        servicesLead: "Complete fee transparency and personalized support at every stage.",
        perSession: "/ 50 min session",
        perPage: "/ page",
        perSessionSpec: "/ specialized session",
        from150: "From 150 €",
        perProject: "/ project",
        newBadge: "New Tech Pillar",
        s1Title: "Psychology & Development",
        s1Li1: "Behavioral support and anxiety management",
        s1Li2: "Career guidance and transition",
        s1Li3: "Overcoming personal blocks and focus",
        s2Title: "Languages & Communication",
        s2Li1: "Professional writing and proofreading in 5 languages",
        s2Li2: "Technical translation and interview prep",
        s2Li3: "International intercultural communication",
        s3Title: "Academic Development",
        s3Li1: "Rigorous methodological guidance",
        s3Li2: "Mentorship for theses, dissertations, and papers",
        s3Li3: "Time management and organization strategies",
        s4Title: "Digital Engineering, AI & Web",
        s4Li1: "High-converting websites and digital systems",
        s4Li2: "Workflow automation (n8n, WhatsApp, CRM)",
        s4Li3: "Digital diagnostics and AI integration",
        cardBtn: "Select Service →",
        teamKicker: "Leadership & Expertise",
        teamTitle: "The Multidisciplinary Duo",
        teamLead: "Choose the ideal specialist directly for your goal.",
        hcRole: "Human Sciences, Languages & Academia",
        hcBio: "Specialist in Psychology, Multilingual Communication, and rigorous Academic Mentorship. Humanized and confidential care.",
        hcLoc: "📍 Cape Verde / Global Remote",
        fmRole: "Digital Engineering, Automation & AI",
        fmBio: "Architect of Digital Systems, High-Converting Websites, and Smart Automations for businesses and professionals.",
        fmLoc: "📍 France / Global Remote",
        directWa: "Direct WhatsApp ↗",
        flowKicker: "Process Engineering",
        flowTitle: "How Our Digital Workflow Operates",
        f1Title: "Triage & Simulation",
        f1Desc: "Select the area, volume of pages/sessions, and preferred consultant below.",
        f2Title: "Automated Registration",
        f2Desc: "Our system securely logs your file and alerts the team immediately.",
        f3Title: "WhatsApp Direct",
        f3Desc: "You are redirected straight to the chosen consultant's WhatsApp with your brief ready.",
        f4Title: "Google Meet Session",
        f4Desc: "High-quality remote sessions with an exclusive link and continuous follow-up.",
        simBadge: "⚡ Instant Triage & Quote",
        simTitle: "Configure Your Consultation",
        simLead: "Fill in the details below. Your request is automatically logged and opens the selected consultant's WhatsApp.",
        lblService: "Desired Area / Service *",
        optPsico: "Psychology & Individual Support (40€ / session)",
        optLinguas: "Languages, Writing & Translation (20€ / page)",
        optAcad: "Mentorship & Theses / Dissertations (45€ / session)",
        optDigital: "Digital Engineering, Automation & Web (From 150€)",
        lblConsultant: "Preferred Consultant *",
        lblQtySessions: "Number of Sessions (50 min):",
        lblQtyPages: "Number of Pages:",
        lblEstimate: "Estimated Investment:",
        lblDigitalScope: "Digital Project Scope:",
        optDiag: "Free Digital Diagnostic (15 min)",
        optLanding: "Professional Landing Page / Website (From 150€)",
        optAuto: "n8n / WhatsApp / CRM Automation (From 200€)",
        optFull: "Full Web + AI Ecosystem (Custom Quote)",
        lblName: "Your Full Name *",
        lblWhatsapp: "Your WhatsApp (with country code) *",
        lblEmail: "Your E-mail *",
        lblMsg: "Briefly describe your goal or timeline *",
        gdprText: "I agree to the confidential processing of my data in accordance with the",
        privacyLink: "Privacy Policy (GDPR)",
        termsLink: "Terms of Service",
        btnSubmit: "Log Request & Open Consultant WhatsApp",
        faqKicker: "Common Questions",
        faqTitle: "Frequently Asked Questions",
        q1: "Are Psychology and Mentorship sessions 100% confidential?",
        a1: "Yes, absolutely. We strictly adhere to professional ethics codes and GDPR regulations. All sessions take place via encrypted Google Meet links.",
        q2: "How does per-page pricing work for Languages and Translation?",
        a2: "The reference rate is 20€ per standard page (approx. 250-300 words). After submitting your request, we review the document and confirm the exact delivery timeline.",
        q3: "What kind of systems and automations do you build in the Digital pillar?",
        a3: "We build high-converting websites, digital stores, WhatsApp integrations, n8n workflow automations, Google Sheets/CRM pipelines, and AI assistants.",
        q4: "What payment methods are accepted?",
        a4: "We accept European bank transfers (SEPA), PayPal, and international payments arranged directly during WhatsApp confirmation.",
        footerDesc: "Online Multidisciplinary Consulting & Digital Engineering. International service in PT, FR, CV, EN, and ES."
    },
    es: {
        topBanner: "🌐 Consultoría Internacional 100% Remota y Automatizada • PT · FR · CV · EN · ES",
        brandSub: "Consultoría y Sistemas Digitales",
        navServices: "Servicios",
        navTeam: "Consultores",
        navSimulator: "Simulador y Cita",
        navFaq: "FAQ",
        heroBadge: "✦ Excelencia Humana e Ingeniería Digital",
        heroTitle: "Claridad Mental, Rigor Académico y Sistemas Digitales de Alto Rendimiento",
        heroSubtitle: "Un enfoque holístico que une Psicología, Comunicación Multilingüe, Mentoría Científica y Automatización con IA — sin fronteras.",
        heroBtnPrimary: "Simular Presupuesto y Agendar",
        heroBtnSecondary: "Explorar Soluciones",
        stat1Num: "5 Idiomas",
        metric1: "Alcance Global",
        stat2Num: "100% Remoto",
        metric2: "Confidencial y Flexible",
        stat3Num: "2 Especialistas",
        metric3: "Ciencia Humana + Tecnología",
        servicesKicker: "Arquitectura Multidisciplinar",
        servicesTitle: "Soluciones a Medida para Personas y Empresas",
        servicesLead: "Total transparencia de honorarios y acompañamiento personalizado en cada etapa.",
        perSession: "/ sesión 50 min",
        perPage: "/ página",
        perSessionSpec: "/ sesión especializada",
        from150: "Desde 150 €",
        perProject: "/ proyecto",
        newBadge: "Nuevo Pilar Tech",
        s1Title: "Psicología y Desarrollo",
        s1Li1: "Apoyo conductual y gestión de ansiedad",
        s1Li2: "Orientación y transición profesional",
        s1Li3: "Resolución de bloqueos personales y enfoque",
        s2Title: "Idiomas y Comunicación",
        s2Li1: "Redacción y revisión profesional en 5 idiomas",
        s2Li2: "Traducción técnica y preparación de entrevistas",
        s2Li3: "Comunicación intercultural internacional",
        s3Title: "Desarrollo Académico",
        s3Li1: "Acompañamiento metodológico riguroso",
        s3Li2: "Orientación para tesis, TFG y artículos",
        s3Li3: "Estrategias de organización y tiempo",
        s4Title: "Ingeniería Digital, IA y Web",
        s4Li1: "Sitios web de alta conversión y sistemas digitales",
        s4Li2: "Automatización de flujos (n8n, WhatsApp, CRM)",
        s4Li3: "Diagnóstico digital e integración con IA",
        cardBtn: "Seleccionar Servicio →",
        teamKicker: "Liderazgo y Especialización",
        teamTitle: "El Dúo Multidisciplinar",
        teamLead: "Elija directamente al especialista ideal para su objetivo.",
        hcRole: "Ciencias Humanas, Idiomas y Academia",
        hcBio: "Especialista en Psicología, Comunicación Multilingüe y Orientación Académica rigurosa. Atención humana y confidencial.",
        hcLoc: "📍 Cabo Verde / Remoto Global",
        fmRole: "Ingeniería Digital, Automatización e IA",
        fmBio: "Arquitecto de Sistemas Digitales, Sitios Web de Alta Conversión y Automatizaciones Inteligentes para empresas y profesionales.",
        fmLoc: "📍 Francia / Remoto Global",
        directWa: "WhatsApp Directo ↗",
        flowKicker: "Ingeniería del Proceso",
        flowTitle: "Cómo Funciona Nuestro Flujo Digital",
        f1Title: "Triaje y Simulación",
        f1Desc: "Seleccione el área, el volumen de páginas/sesiones y el consultor deseado.",
        f2Title: "Registro Automatizado",
        f2Desc: "Nuestro sistema registra su solicitud de forma segura y avisa al equipo al instante.",
        f3Title: "Contacto WhatsApp",
        f3Desc: "Redirección directa al WhatsApp del consultor elegido con el resumen listo.",
        f4Title: "Sesión Google Meet",
        f4Desc: "Atención remota de alta calidad con enlace exclusivo y seguimiento continuo.",
        simBadge: "⚡ Triaje y Presupuesto Instantáneo",
        simTitle: "Configure Su Consultoría",
        simLead: "Complete los datos abajo. Su solicitud se registra automáticamente y abre el WhatsApp del consultor seleccionado.",
        lblService: "Área / Servicio Deseado *",
        optPsico: "Psicología y Apoyo Individual (40€ / sesión)",
        optLinguas: "Idiomas, Redacción y Traducción (20€ / página)",
        optAcad: "Mentoría y Tesis / Monografías (45€ / sesión)",
        optDigital: "Ingeniería Digital, Automatización y Web (Desde 150€)",
        lblConsultant: "Consultor Deseado *",
        lblQtySessions: "Número de Sesiones (50 min):",
        lblQtyPages: "Número de Páginas:",
        lblEstimate: "Inversión Estimada:",
        lblDigitalScope: "Modalidad del Proyecto Digital:",
        optDiag: "Diagnóstico Digital Gratuito (15 min)",
        optLanding: "Landing Page / Sitio Web Profesional (Desde 150€)",
        optAuto: "Automatización n8n / WhatsApp / CRM (Desde 200€)",
        optFull: "Ecosistema Completo Web + IA (A Medida)",
        lblName: "Su Nombre Completo *",
        lblWhatsapp: "Su WhatsApp (con prefijo) *",
        lblEmail: "Su Correo Electrónico *",
        lblMsg: "Describa brevemente su objetivo o plazo *",
        gdprText: "Acepto el tratamiento confidencial de mis datos conforme a la",
        privacyLink: "Política de Privacidad (RGPD)",
        termsLink: "Términos de Servicio",
        btnSubmit: "Registrar Solicitud y Abrir WhatsApp",
        faqKicker: "Dudas Frecuentes",
        faqTitle: "Preguntas y Respuestas",
        q1: "¿Son 100% confidenciales las sesiones de Psicología y Mentoría?",
        a1: "Sí, absolutamente. Cumplimos estrictamente los códigos de ética profesional y el RGPD. Todas las sesiones se realizan mediante Google Meet privado.",
        q2: "¿Cómo funciona el cobro por página en Idiomas y Traducción?",
        a2: "La tarifa de referencia es de 20€ por página estándar (aprox. 250-300 palabras). Tras enviar su solicitud, confirmamos el plazo exacto.",
        q3: "¿Qué sistemas y automatizaciones desarrollan en el pilar Digital?",
        a3: "Creamos sitios web de alta conversión, tiendas digitales, integraciones con WhatsApp, automatizaciones n8n, Google Sheets/CRM y asistentes con IA.",
        q4: "¿Qué métodos de pago aceptan?",
        a4: "Transferencia bancaria europea (SEPA), PayPal y pagos internacionales acordados directamente en la confirmación por WhatsApp.",
        footerDesc: "Consultoría Multidisciplinar Online e Ingeniería Digital. Atención internacional en PT, FR, CV, EN y ES."
    }
};

function setLanguage(lang, btn) {
    currentLang = lang;
    document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    const dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) el.textContent = dict[key];
    });

    calculateEstimate();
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
    const qty = parseInt(document.getElementById('quantityInput').value) || 1;
    const dict = i18n[currentLang];

    if (service === 'digital') {
        qtyRow.style.display = 'none';
        digitalBox.style.display = 'block';
        const scope = document.getElementById('digitalScope').value;
        const digitalLabels = {
            diagnostico: dict.optDiag,
            landing: "Desde 150 €",
            automacao: "Desde 200 €",
            completo: "Sob Consulta / Custom"
        };
        document.getElementById('digitalEstimateBox').textContent = digitalLabels[scope];
    } else {
        qtyRow.style.display = 'grid';
        digitalBox.style.display = 'none';

        let unitPrice = 40;
        if (service === 'linguas') {
            unitPrice = 20;
            qtyLabel.textContent = dict.lblQtyPages;
        } else if (service === 'academico') {
            unitPrice = 45;
            qtyLabel.textContent = dict.lblQtySessions;
        } else {
            unitPrice = 40;
            qtyLabel.textContent = dict.lblQtySessions;
        }

        const total = unitPrice * qty;
        document.getElementById('estimateBox').textContent = `${total} €`;
    }
}

async function handleBookingSubmit(event) {
    event.preventDefault();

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
        nome: name,
        whatsapp: clientWa,
        email: email,
        idioma: currentLang,
        servico: serviceText,
        quantidade: quantityInfo,
        valorEstimado: estimatedValue,
        consultor: consultant,
        mensagem: message
    };

    if (N8N_WEBHOOK_URL && N8N_WEBHOOK_URL.startsWith('http')) {
        try {
            fetch(N8N_WEBHOOK_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
        } catch (err) {
            console.error("Erro ao enviar webhook n8n:", err);
        }
    }

    const targetPhone = CONSULTANTS[consultant] || "2389777678";
    const waMessage = `Olá ${consultant}! Vim através da GlobalMind Consulting:\n• Nome: ${name}\n• Área: ${serviceText}\n• Volume/Modalidade: ${quantityInfo}\n• Estimativa: ${estimatedValue}\n• Resumo: ${message}`;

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