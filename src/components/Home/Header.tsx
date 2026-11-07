import MotionButton from "../Animations/MotionButton"
import { Link } from "react-router-dom"
import NavBar from "../NavBar/NavBar"

export default function Header() {
    return (
        <header className="relative w-full h-screen text-[#FBF8F3] flex flex-col gap-[24px] md:gap-0 overflow-hidden">
            <picture>
                <source media="(max-width: 767px)" srcSet="/images/centre/hero-accueil-mobile.webp" />
                <img
                    src="/images/centre/hero-accueil.webp"
                    srcSet="/images/centre/hero-accueil-1280.webp 1280w, /images/centre/hero-accueil.webp 2048w"
                    sizes="100vw"
                    alt=""
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover -z-10"
                />
            </picture>
            {/* Voiles sombres pour garder le texte et le menu lisibles sur la photo */}
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#0C1A2E]/55 md:bg-[#0C1A2E]/35" />
            <div aria-hidden="true" className="hidden md:block absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_45%_at_50%_52%,rgba(12,26,46,0.55),transparent)]" />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[160px] -z-10 bg-linear-to-b from-[#0C1A2E]/60 to-transparent" />

            {/* Menu de navigation */}
            <NavBar />

            {/* Section centre */}
            <section className="w-full max-w-[1000px] mx-auto px-[24px] md:px-[48px] pb-[48px] h-full flex flex-col gap-[24px] md:gap-[48px] justify-center items-center text-center">
                <div className="flex flex-col gap-[24px] md:gap-[32px] place-items-center">
                    <h1 className="text-[28px] md:text-[40px] lg:text-[44px] leading-[1.2] tracking-tight flex flex-col gap-[12px] md:gap-[16px] lg:whitespace-nowrap">
                        <span>Centre privé de chirurgie orthopédique</span>
                        <span>Imagerie médicale</span>
                        <span>Kinésithérapie et réathlétisation</span>
                    </h1>

                    <p className="text-base md:text-lg leading-[1.4]">Prise en charge globale du diagnostic à la rééducation</p>
                </div>

                <div className="w-full md:w-auto flex flex-col md:flex-row items-center justify-center gap-[24px] md:gap-[32px] font-medium leading-[23.48px]">
                    <Link to="/rendez-vous" className="w-full md:w-fit">
                        <MotionButton as="div" className="bg-[#2C4A6E] hover:bg-[#1e344f] px-[16px] md:px-[20px] lg:px-[24px] py-[8px] md:py-[10px] text-center">
                            Prendre rendez-vous
                        </MotionButton>
                    </Link>
                    <a href="tel:+3225233033" className="w-full md:w-fit">
                        <MotionButton as="div" className="flex items-center justify-center gap-[8px] border border-[#FBF8F3]/70 bg-[#FBF8F3]/10 hover:bg-[#FBF8F3]/25 backdrop-blur-sm px-[16px] md:px-[20px] lg:px-[24px] py-[8px] md:py-[10px] text-center">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                                <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                            </svg>
                            <span className="whitespace-nowrap">02/523.30.33</span>
                        </MotionButton>
                    </a>
                    <Link to="/specialites" className="w-full md:w-fit">
                        <MotionButton as="div" className="text-[#0C1A2E] bg-[#C9BBA8] hover:bg-[#ac9c86] px-[16px] md:px-[20px] lg:px-[24px] py-[8px] md:py-[10px] text-center">
                            Découvrir nos spécialités
                        </MotionButton>
                    </Link>
                </div>
            </section>
        </header>
    )
}