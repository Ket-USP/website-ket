export interface Content {
    id: string;
    title: string;
    banner: string;
    description: string;
    url: string;
}

export function TeachingCard({ title, banner, description, url}: Content) {
    return(
        <a href={url} className="w-[28rem] overflow-hidden rounded-lg border border-white/20 bg-black/50 transition-colors hover:border-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
            <img src={banner} alt="" className="block aspect-video w-full bg-black object-contain"/>
            <h3 className="px-4 pt-4 text-xl font-semibold">{title}</h3>
            <p className="px-6 py-4 text-lg leading-relaxed text-white/70">{description}</p>
        </a>
    )
}
