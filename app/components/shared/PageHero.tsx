export default function PageHero({ title, imgPath, className }: { title: string, imgPath: string, className?: string })
{
    return (
        <section className="size-full items-center flex overflow-hidden relative border-b" style={{ height: 270 }}>
            <div className="hidden md:block h-full oblique overflow-hidden absolute top-0">
                <div className={`h-full oblique-image bg-img-hero ${className}`} style={{ backgroundImage: `url('${imgPath}')` }}></div>
            </div>
            <div className="relative max-w-screen-xl w-full mx-auto p-4">
                <h1 className="text-5xl font-bold" style={{ color: "#033D69" }}>{title}</h1>
            </div>
        </section>
    );
}