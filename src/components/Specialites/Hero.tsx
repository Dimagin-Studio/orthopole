export default function Hero() {
    return (
        <section className="relative w-full h-[220px] md:h-[420px] flex items-center justify-center">
            {/* Image de fond avec overlay */}
            <div
                className="absolute inset-0 bg-cover bg-right bg-no-repeat"
                style={{
                    backgroundImage: "url('/images/centre/couverture-specialites.webp')",
                    backgroundPosition: "center 55%"
                }}
            ></div>
            {/* Overlay */}
            <div
                className="absolute inset-0 bg-[#0C1A2E66]"
                style={{ mixBlendMode: 'multiply' }}
            ></div>
            {/* Titre */}
            <h1 className="relative w-full text-center text-4xl md:text-[64px] tracking-tight text-[#F5F3EF]">
                Nos spécialités
            </h1>
        </section>
    );
}