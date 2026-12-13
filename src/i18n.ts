import i18n from "i18next";
import { initReactI18next } from "react-i18next";

let language = "pt";
try {
  const saved = window.localStorage.getItem("i18nextLng");
  if (saved === "pt" || saved === "en") language = saved;
} catch {
  // Language switching still works when browser storage is unavailable.
}

void i18n.use(initReactI18next).init({
  lng: language,
  fallbackLng: "pt",
  supportedLngs: ["pt", "en"],
  defaultNS: "common",
  interpolation: { escapeValue: false },
  resources: {
    pt: { 
      common: {
        navigation: { label: "Navegação principal", projects: "Projetos", teaching: "Ensino", about: "Sobre", news: "Notícias" ,contact: "Contato" },
        languageSelector: { label: "Selecionar idioma", pt: "Português", en: "English" },
        scroll: "Rolagem da página",
      }, 
      
      home: {
        introduction: "Somos um grupo dos institutos ICMC-USP e IFSC-USP, voltado ao aprendizado e à divulgação de temas relacionados à computação quântica. Para ensinar e melhorar nosso aprendizado, criamos aulas, palestras e grupos de estudo, buscando sempre divulgar informação da melhor forma possível.",
        groupPhoto: "Foto dos membros do grupo",
        whatWeDo: "O que fazemos",
        activities: "Organizamos aulas, palestras e grupos de estudo para aprender e divulgar conhecimentos sobre computação quântica.",
        learn: "Aprenda conosco", viewClasses: "Ver aulas", interested: "Interessado?",
        news: "Fique de olho para mais novidades e processos seletivos.",
      }, 
    
      contact: {
        emailImageAlt: "Endereço de e-mail do grupo exibido na imagem",
        title: "Contato",
        description: "Entre em contato com o KET e acompanhe nossas redes sociais.",
        callToAction: "Vamos conversar!",
        contactMethods: { email: "E-mail", youtube: "YouTube", instagram: "Instagram" },
      }, 
      
      news: {
        title: "Computadores quânticos pelo mundo",
        articlesTitle: "Notícias e artigos",
        articles: {
          photons: "Fótons gêmeos mantêm correlação mesmo após viagem de 7 km sobre a Baía de Guanabara — Agência FAPESP",
          cryptography: "Oito gigantes da tecnologia recomendam a adoção da criptografia pós-quântica — Jornal Nacional",
        },
        qubitsTitle: "Por que o número de qubits sozinho engana",
        qubitsExplanation: "Qubits físicos estão sujeitos a ruído e erros; qubits lógicos combinam qubits físicos e códigos de correção para proteger a informação. Fidelidade, conectividade e velocidade também importam, e comparações de desempenho dependem do experimento e das premissas utilizadas.",
        description: "Explore alguns dos locais onde existem computadores quânticos.",
        globeLabel: "Globo com localizações de computadores quânticos. Arraste para girar.",
        instructions: "Arraste o globo para girar e selecione um ponto ou local abaixo. As posições são aproximadas.",
        source: "Conheça a fonte",
        computers: {
          nighthawk: { location: "Chicago, EUA", description: "Processador supercondutor com 120 qubits programáveis. A IBM relata mais de 100 mil amostras por segundo em determinadas condições. Um experimento de amostragem com 61 qubits levou 19 segundos; a comparação clássica depende das premissas do estudo." },
          willow: { location: "Santa Bárbara, EUA (local de fabricação)", description: "Chip supercondutor de 105 qubits físicos. Experimentos de correção de erros mostraram redução do erro lógico com códigos maiores. O algoritmo Quantum Echoes também foi comparado com métodos clássicos específicos; o resultado não representa uma vantagem universal." },
          zuchongzhi: { location: "Hefei, China (instituição de pesquisa)", description: "Protótipo supercondutor com 105 qubits. Em um experimento de amostragem foram usados 83 qubits e 32 ciclos. As estimativas de tempo clássico referem-se a esse experimento e às premissas analisadas." },
          helios: { location: "Local de instalação não confirmado", description: "Sistema de íons aprisionados com 98 qubits físicos e conectividade total. A Quantinuum divulgou demonstrações com qubits lógicos e alta fidelidade de operações." },
          tempo: { location: "Local de instalação não confirmado", description: "Sistema de íons aprisionados da IonQ apresentado com meta de 100 qubits físicos. Os números futuros do roteiro da empresa são metas, não hardware já entregue." },
          gemini: { location: "Tsukuba, Japão", description: "Sistema de átomos neutros da QuEra, instalado no AIST, com cerca de 260 qubits físicos. O Libra e suas metas para 2028 fazem parte do roteiro futuro da empresa." },
        },
    
      }, 
      
      teaching: {
        title: "Ensino", description: "Conheça os cursos e as palestras do grupo.", courses: "Cursos", talks: "Palestras", emptyCourses: "Nenhum curso disponível no momento.", emptyTalks: "Nenhuma palestra disponível no momento.", view: "Acessar material",
      }, 
    
      about: {
        title: "Sobre o grupo",
        advisor: "Orientadoras",
        advisorName: "Nome da orientadora",
        members: "Membros do grupo",
        memberName: "Nome do membro {{number}}",
        memberRole: "Curso / função no grupo",
        email: "E-mail",
        emailPlaceholder: "E-mail da orientadora",
        profile: "Perfil acadêmico",
        profilePlaceholder: "Link do perfil acadêmico",
      },
      
      footer: {
        contact: "Dúvidas? Entre em contato:",
        code: "Código disponível - ",
        developed: "Desenvolvido por -",
      }

    },

    en: { 
      common: {
        navigation: { label: "Main navigation", projects: "Projects", teaching: "Teaching", about: "About", news: "News",contact: "Contact" },
        languageSelector: { label: "Select language", pt: "Português", en: "English" },
        scroll: "Page scroll",
      },

      home: {
        introduction: "We are a group from ICMC-USP and IFSC-USP dedicated to learning and sharing knowledge about quantum computing. We organize classes, talks and study groups to teach, learn and share information.",
        groupPhoto: "Photo of the group members",
        whatWeDo: "What we do",
        activities: "We organize classes, talks and study groups to learn and share knowledge about quantum computing.",
        learn: "Learn with us", viewClasses: "View classes", interested: "Interested?",
        news: "Stay tuned for news and upcoming selection processes.",
      }, 
      
      contact: {
        emailImageAlt: "Group email address shown in the image",
        title: "Contact",
        description: "Get in touch with KET and follow us on social media.",
        callToAction: "Let's talk!",
        contactMethods: { email: "Email", youtube: "YouTube", instagram: "Instagram" },
      }, 
      
      news: {
        title: "Quantum computers around the world",
        articlesTitle: "News and articles",
        articles: {
          photons: "Twin photons remain correlated after a 7 km journey across Guanabara Bay — Agência FAPESP",
          cryptography: "Eight tech giants recommend adopting post-quantum cryptography — Jornal Nacional",
        },
        qubitsTitle: "Why qubit count alone can be misleading",
        qubitsExplanation: "Physical qubits are subject to noise and errors; logical qubits combine physical qubits and error-correction codes to protect information. Fidelity, connectivity and speed also matter, and performance comparisons depend on the experiment and its assumptions.",
        description: "Explore some locations where quantum computers are found.",
        globeLabel: "Globe showing quantum computer locations. Drag to rotate.",
        instructions: "Drag the globe to rotate it and select a point or location below. Locations are approximate.",
        source: "View source",
        computers: {
          nighthawk: { location: "Chicago, USA", description: "A superconducting processor with 120 programmable qubits. IBM reports over 100,000 samples per second under specific conditions. A 61-qubit sampling experiment took 19 seconds; the classical comparison depends on the study's assumptions." },
          willow: { location: "Santa Barbara, USA (fabrication site)", description: "A 105-physical-qubit superconducting chip. Error-correction experiments showed lower logical error with larger codes. Quantum Echoes was compared with specific classical methods, not as a universal speed advantage." },
          zuchongzhi: { location: "Hefei, China (research institution)", description: "A superconducting prototype with 105 qubits. A sampling experiment used 83 qubits and 32 cycles. Classical runtime estimates apply to that experiment and its assumptions." },
          helios: { location: "Installation location unconfirmed", description: "A trapped-ion system with 98 physical qubits and all-to-all connectivity. Quantinuum reported high-fidelity operations and logical-qubit demonstrations." },
          tempo: { location: "Installation location unconfirmed", description: "IonQ's trapped-ion system was presented with a target of 100 physical qubits. Future roadmap figures are goals, not delivered hardware." },
          gemini: { location: "Tsukuba, Japan", description: "QuEra's neutral-atom system installed at AIST, with approximately 260 physical qubits. Libra and its 2028 goals are part of the company's future roadmap." },
        },
      }, 
      
      teaching: {
        title: "Teaching", description: "Explore the group's courses and talks.", courses: "Courses", talks: "Talks", emptyCourses: "No courses available at the moment.", emptyTalks: "No talks available at the moment.", view: "View material",
      }, 
      
      about: {
        title: "About the group",
        advisor: "Advisors",
        advisorName: "Advisor name",
        members: "Group members",
        memberName: "Member name {{number}}",
        memberRole: "Degree / role in the group",
        email: "Email",
        emailPlaceholder: "Advisor email",
        profile: "Academic profile",
        profilePlaceholder: "Academic profile link",
      },
      
      footer: {
        contact: "Questions? Contact us:",
        code: "Code available -",
        developed: "Developed by -",
      }
    },
  },
});

document.documentElement.lang = language;
i18n.on("languageChanged", (nextLanguage) => {
  document.documentElement.lang = nextLanguage;
  try { window.localStorage.setItem("i18nextLng", nextLanguage); } catch { /* Storage is optional. */ }
});

export default i18n;
