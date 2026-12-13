import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Index() {
    const { t } = useTranslation("home");
    return (
        <>
        
            <section className="flex gap-6 lg:flex-row flex-col justify-between items-center lg:mt-16 mt-2 mb-32">
                <div>
                    <img src="/images/KetLogoTitle.png" alt="KET USP" className="w-[15rem]"/>
                    <p className="w-[80%] pl-6 font-semibold text-lg text-white/70">{t("introduction")}</p>
                </div>
                <img src="/images/grupo.png" alt={t("groupPhoto")} className="block lg:w-[42.5rem] w-[85%] rounded-md border-1 border-solid border-white/80"/>
            </section>

            <section className="flex flex-col lg:flex-row gap-6 justify-between items-center mb-32">
                <img src="/images/grupo.png" alt={t("groupPhoto")} className="block lg:w-[42.5rem] w-[85%] rounded-md border border-solid border-white/80" />
                <div className="lg:w-1/2">
                    <h2 className="mb-4 text-3xl font-semibold">{t("whatWeDo")}</h2>
                    <p className="font-semibold text-lg text-white/70">{t("activities")}</p>
                </div>
            </section>

            <section className="flex flex-col lg:flex-row gap-6 justify-between items-center">
                <div className="lg:w-1/2">
                    <h2 className="mb-4 text-3xl font-semibold">{t("learn")}</h2>
                    <Link to="/ensino" className="inline-block rounded-md border border-white/80 px-6 py-3 font-semibold hover:bg-white/10">{t("viewClasses")}</Link>
                </div>
                <div className="lg:w-1/2">
                    <h2 className="mb-4 text-3xl font-semibold">{t("interested")}</h2>
                    <p className="font-semibold text-lg text-white/70">{t("news")}</p>
                </div>
            </section>

        </>
    );
}
