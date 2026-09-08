export default function Hero() {
    return (
        <section className="px-[24px] md:px-[48px] py-[32px] md:py-[64px] flex flex-col gap-[24px] items-center text-center">
            <h2 className="font-medium text-4xl md:text-[64px] lg:w-2/3">Infos & Contact</h2>
            <p className="font-[Outfit] text-sm md:text-base leading-[1.6] lg:w-1/2">
                Horaires, accès au centre, questions fréquentes et formulaire de contact.
                Le centre est ouvert du lundi au vendredi, de 8h30 à 17h30.
            </p>
        </section>
    )
}
