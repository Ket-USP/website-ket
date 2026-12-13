import { useTranslation } from "react-i18next";
import { FaBookOpen, FaMicrophone } from "react-icons/fa";
import { TeachingCard } from "../components/teaching/TeachingCard";

const courses = [
  { id: "fisica", title: "Introdução à Física Quântica", banner: "/images/sm.png", url: "", description: "teste de descrição teste de descrição teste de descrição teste de descrição teste de descrição" },
  { id: "computacao", title: "Fundamentos da Computação Quântica", banner: "/images/th.png", url: "", description: "teste de descrição teste de descrição teste de descrição teste de descrição teste de descrição teste de descrição teste de descrição" },
];

const talks = [
  { id: "fisica", title: "Criptografia Quântica", banner: "/images/foot.png", url: "", description: "Entenda o que é a criptografia quântica e poruqe ela é tão importante na era da inteligência artificiaç" },
];

export default function Teaching() {
  const { t } = useTranslation("teaching");
  return (
    <>

      <section>
        <h2 className="mb-4 flex items-center gap-3 text-3xl font-semibold"><FaBookOpen aria-hidden="true" />{t("courses")}</h2>
        <div className="flex flex-wrap justify-center lg:justify-start gap-6">
          {courses.map((item) => (
            <TeachingCard 
              key={item.id}
              id={item.id}
              title={item.title}
              banner={item.banner}
              description={item.description}
              url={item.url}
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 flex items-center gap-3 text-3xl font-semibold"><FaMicrophone aria-hidden="true" />{t("talks")}</h2>
        <div className="flex flex-wrap justify-center lg:justify-start gap-6">
          {talks.map((item) => (
            <TeachingCard 
              key={item.id}
              id={item.id}
              title={item.title}
              banner={item.banner}
              description={item.description}
              url={item.url}
            />
          ))}
        </div>
      </section>
    </>
  );
}
