export default function Hero() {
    return (
        <>
            <section className="relative w-full h-[220px] md:h-[420px] flex items-center justify-center">
                {/* Image de fond avec overlay */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: "url('/images/centre/couverture-infos.webp')",
                        backgroundPosition: "center 55%"
                    }}
                ></div>
                {/* Overlay */}
                <div
                    className="absolute inset-0 bg-[#0C1A2E66]"
                    style={{ mixBlendMode: 'multiply' }}
                ></div>
                {/* Titre */}
                <h1 className="relative w-full px-[24px] text-center text-4xl md:text-[64px] tracking-tight text-[#F5F3EF]">
                    Infos & Contact
                </h1>
            </section>

            <section className="px-[24px] md:px-[48px] py-[24px] md:py-[48px] flex flex-col gap-[24px] items-center text-center">
                <p className="font-[Outfit] text-sm md:text-base leading-[1.6] lg:w-1/2">
                    Horaires, accès au centre, questions fréquentes et formulaire de contact.
                    Le centre est ouvert du lundi au vendredi, de 8h30 à 17h30.
                </p>
            </section>
        </>
    )
}
