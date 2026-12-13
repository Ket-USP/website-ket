import { useTranslation } from "react-i18next";
import { QuantumGlobe } from "../components/news/QuantumGlobe";

const articles = [
  { id: "photons", url: "https://agencia.fapesp.br/fotons-gemeos-mantem-correlacao-mesmo-apos-viagem-de-7-km-sobre-a-baia-de-guanabara/59162" },
  { id: "cryptography", url: "https://g1.globo.com/jornal-nacional/noticia/2026/12/03/oito-gigantes-da-tecnologia-recomendam-que-organizacoes-adotem-a-criptografia-pos-quantica-saiba-o-que-e.ghtml" },
];

export default function News() {
  const { t } = useTranslation("news");
  return (
    <>
    <section>
      <h1 className="mb-4 text-4xl font-bold">{t("title")}</h1>
      <p className="mb-6 text-lg text-white/70">{t("description")}</p>
      <QuantumGlobe />
      <div className="mt-10 max-w-3xl">
        <h2 className="mb-3 text-2xl font-semibold">{t("qubitsTitle")}</h2>
        <p className="leading-relaxed text-white/70">{t("qubitsExplanation")}</p>
      </div>
    </section>
    <section>
      <h2 className="mb-4 text-3xl font-semibold">{t("articlesTitle")}</h2>
      <ul className="list-disc space-y-3 pl-6">
        {articles.map((article) => (
          <li key={article.id}>
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="text-blue-300 underline hover:text-blue-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              {t(`articles.${article.id}`)}
            </a>
          </li>
        ))}
      </ul>
    </section>
    </>
  );
}
