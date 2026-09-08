import Marquee from "react-fast-marquee"

export default function PhoneBanner() {
    return (
        <a
            href="tel:+3225233033"
            aria-label="Appeler le secrétariat au 02/523.30.33"
            className="block w-full bg-[#C9BBA8] hover:bg-[#bfae98] text-[#0C1A2E] py-[12px] md:py-[16px] transition-colors duration-300"
        >
            <div aria-hidden="true">
                <Marquee autoFill speed={45} pauseOnHover>
                    <span className="flex items-center gap-[12px] md:gap-[16px] px-[16px] md:px-[24px] whitespace-nowrap">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
                            <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                        </svg>
                        <span className="font-[Outfit] text-sm md:text-base tracking-wide uppercase">Prise de rendez-vous par téléphone</span>
                        <span className="text-lg md:text-2xl font-semibold tracking-wide">02/523.30.33</span>
                        <span className="text-[#0C1A2E]/40">•</span>
                    </span>
                </Marquee>
            </div>
        </a>
    )
}
