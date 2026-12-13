import { useTranslation } from "react-i18next";
import { AdvisorCard } from "../components/about/AdvisorCard";
import { MemberCard } from "../components/about/MemberCard";
import { members } from "../data/members";

const groupDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae sapien at justo tincidunt interdum. Integer porta, lorem eget tincidunt consequat, purus sapien facilisis justo, ut fermentum neque magna a nulla. Curabitur euismod, nisl vel egestas tincidunt, urna neque dignissim augue, vitae suscipit justo velit ac ipsum. Donec quis lacus at erat posuere volutpat. Praesent convallis libero vitae risus tincidunt, ac malesuada lectus pellentesque.";

const advisors = [
{
  id: "0",
  name: "Krissia de Zawadzki",
  photo: "/images/Krissia.jpg",
  description: "Krissia de Zawadzki é professora doutora no Instituto de Física de São Carlos da USP, onde se formou em Física Computacional e concluiu o mestrado e o doutorado. Com experiência de pesquisa no Brasil e no exterior, atua em informação quântica, matéria condensada e computação quântica, desenvolvendo métodos numéricos para estudar sistemas fortemente correlacionados.",
  contacts: [
    { label: "Site Pessoal", value: "Conheça", href: "https://krissia-zawadzki.owlstown.net/" },
    { label: "Perfil acadêmico", value: "Pesquisas", href: "https://scholar.google.com/citations?user=zGY2NOkAAAAJ&hl=pt-BR" },
  ],
},
{
  id: "1",
  name: "Sarita Mazzini Bruschi",
  photo: "/images/Sarita.jpg",
  description: "Sarita Mazzini Bruschi é professora doutora no Instituto de Ciências Matemáticas e de Computação (ICMC) da USP. Formada em Ciência da Computação, com mestrado e doutorado pela USP e pós-doutorado nos Estados Unidos, atua nas áreas de arquitetura de computadores, computação paralela, computação em nuvem e avaliação de desempenho. Também desenvolve pesquisas sobre processos de ensino-aprendizagem no ensino superior em Computação.",
  contacts: [
    { label: "Perfil acadêmico", value: "Pesquisas", href: "https://scholar.google.com/citations?user=yLHAH9sAAAAJ&hl=pt-BR" },
  ],
}
];

export default function About() {
  const { t } = useTranslation("about");

  return (
    <div className="mx-auto max-w-5xl space-y-14 px-4 pt-12 pb-16 md:px-8 md:pt-16">

      <section aria-labelledby="about-title">
        <h1 id="about-title" className="mb-6 text-4xl font-bold">{t("title")}</h1>
        <p className="max-w-3xl text-lg leading-relaxed text-white/80">{groupDescription}</p>
      </section>

      <section aria-labelledby="members-title">
      <h2 id="members-title" className="mb-6 text-3xl font-semibold">{t("members")}</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <MemberCard
            key={member.id}
            id={member.id}
            name={member.name}
            role={member.role}
            photo={member.photo}
            description={member.description}
          />
        ))}
      </div>
    </section>

    <section aria-labelledby="advisor-title">
      <h2 id="advisor-title" className="mb-6 text-3xl font-semibold">{t("advisor")}</h2>
      <div className="flex gap-10">
        {advisors.map((advisor) => (
          <AdvisorCard
            key={advisor.id}
            id={advisor.id}
            name={advisor.name}
            photo={advisor.photo}          
            description={advisor.description}
            contacts={advisor.contacts}
          />    
        ))}
      </div>
    </section>
    </div>
  );
}
