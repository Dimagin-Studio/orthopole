import MotionButton from "../Animations/MotionButton"

export default function Hero() {
    return (
        <>
            <section className="relative w-full h-[220px] md:h-[420px] flex items-center justify-center">
                {/* Image de fond avec overlay */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: "url('/images/centre/couverture-rendez-vous.webp')",
                        backgroundPosition: "center 60%"
                    }}
                ></div>
                {/* Overlay */}
                <div
                    className="absolute inset-0 bg-[#0C1A2E66]"
                    style={{ mixBlendMode: 'multiply' }}
                ></div>
                {/* Titre */}
                <h1 className="relative w-full px-[24px] text-center text-4xl md:text-[64px] tracking-tight text-[#F5F3EF]">
                    Votre rendez-vous chez Orthopole
                </h1>
            </section>

            <section className="px-[24px] md:px-[48px] py-[32px] md:py-[48px] flex flex-col gap-[24px] md:gap-[32px] items-center">
                <p className="text-center">Le centre est ouvert du lundi au vendredi, de 8h30 à 17h30</p>

                <div className="flex flex-col items-center gap-[16px] text-center">
                    {/* Appel du secrétariat */}
                    <MotionButton
                        as="a"
                        href="tel:+3225233033"
                        className="flex items-center justify-center gap-[8px] text-[#FBF8F3] dark:text-[#0C1A2E] bg-[#0C1A2E] hover:bg-[#172D47] dark:bg-[#C9BBA8] dark:hover:bg-[#ac9c86] px-[16px] md:px-[20px] lg:px-[24px] py-[8px] md:py-[10px] font-medium text-center"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                            <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                        </svg>
                        <span className="whitespace-nowrap">APPELER — 02/523.30.33</span>
                    </MotionButton>

                    <p className="font-[Outfit] text-sm md:text-base leading-[1.4]">Ou prenez rendez-vous directement en ligne</p>

                    <MotionButton
                        as="a"
                        href="#prise-de-rdv"
                        className="text-[#0C1A2E] bg-[#C9BBA8] hover:bg-[#ac9c86] px-[16px] md:px-[20px] lg:px-[24px] py-[8px] md:py-[10px] font-medium text-center"
                    >
                        PRENDRE RENDEZ-VOUS EN LIGNE
                    </MotionButton>
                </div>
            </section>
        </>
    )
}
