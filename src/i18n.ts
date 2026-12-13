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
    pt: { common: {
      navigation: { projects: "Projetos", teaching: "Ensino", about: "Sobre", contact: "Contato" },
      languageSelector: { label: "Selecionar idioma", pt: "Português", en: "English" },
      footer: "Footer do KET",
      scroll: "Rolagem da página",
    }, home: {
      introduction: "Somos um grupo dos institutos ICMC-USP e IFSC-USP, voltado ao aprendizado e à divulgação de temas relacionados à computação quântica. Para ensinar e melhorar nosso aprendizado, criamos aulas, palestras e grupos de estudo, buscando sempre divulgar informação da melhor forma possível.",
      groupPhoto: "Foto dos membros do grupo",
      whatWeDo: "O que fazemos",
      activities: "Organizamos aulas, palestras e grupos de estudo para aprender e divulgar conhecimentos sobre computação quântica.",
      learn: "Aprenda conosco", viewClasses: "Ver aulas", interested: "Interessado?",
      news: "Fique de olho para mais novidades e processos seletivos.",
    }, contact: {
      title: "Contato",
      description: "Entre em contato com o KET e acompanhe nossas redes sociais.",
      callToAction: "Vamos conversar!",
      contactMethods: { email: "E-mail", youtube: "YouTube", instagram: "Instagram" },
    }, teaching: {
      title: "Ensino", description: "Conheça os cursos e as palestras do grupo.", courses: "Cursos", talks: "Palestras", emptyCourses: "Nenhum curso disponível no momento.", emptyTalks: "Nenhuma palestra disponível no momento.", view: "Acessar material",
    }, about: {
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
    } },

    en: { common: {
      navigation: { projects: "Projects", teaching: "Teaching", about: "About", contact: "Contact" },
      languageSelector: { label: "Select language", pt: "Português", en: "English" },
      footer: "KET footer",
      scroll: "Page scroll",
    }, home: {
      introduction: "We are a group from ICMC-USP and IFSC-USP dedicated to learning and sharing knowledge about quantum computing. We organize classes, talks and study groups to teach, learn and share information.",
      groupPhoto: "Photo of the group members",
      whatWeDo: "What we do",
      activities: "We organize classes, talks and study groups to learn and share knowledge about quantum computing.",
      learn: "Learn with us", viewClasses: "View classes", interested: "Interested?",
      news: "Stay tuned for news and upcoming selection processes.",
    }, contact: {
      title: "Contact",
      description: "Get in touch with KET and follow us on social media.",
      callToAction: "Let's talk!",
      contactMethods: { email: "Email", youtube: "YouTube", instagram: "Instagram" },
    }, teaching: {
      title: "Teaching", description: "Explore the group's courses and talks.", courses: "Courses", talks: "Talks", emptyCourses: "No courses available at the moment.", emptyTalks: "No talks available at the moment.", view: "View material",
    }, about: {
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
    } },
  },
});

document.documentElement.lang = language;
i18n.on("languageChanged", (nextLanguage) => {
  document.documentElement.lang = nextLanguage;
  try { window.localStorage.setItem("i18nextLng", nextLanguage); } catch { /* Storage is optional. */ }
});

export default i18n;
