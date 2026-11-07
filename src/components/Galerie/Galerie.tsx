import { useCallback, useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion } from "motion/react"
import type { GaleriePhoto } from "@/data/galeries"

type GalerieProps = {
    photos: GaleriePhoto[];
    title?: string;
};

// Emplacements de la mosaïque (tablette et ordinateur), dans l'ordre des photos
const slots = [
    "md:col-span-3 md:row-span-2",
    "md:col-span-6",
    "md:col-span-3 md:row-span-2",
    "md:col-span-3",
    "md:col-span-3",
];

const photoSrc = (slug: string, size: "m" | "l") => `/images/centre/galerie/${slug}-${size}.webp`;

export default function Galerie({ photos, title = "Le centre en images" }: GalerieProps) {
    const [open, setOpen] = useState<number | null>(null);

    const close = useCallback(() => setOpen(null), []);
    const step = useCallback(
        (delta: number) => setOpen((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
        [photos.length]
    );

    // Clavier et blocage du défilement pendant l'agrandissement
    useEffect(() => {
        if (open === null) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") close();
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
        };
        const overflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = overflow;
            window.removeEventListener("keydown", onKey);
        };
    }, [open, close, step]);

    const arrowClass = "absolute top-1/2 -translate-y-1/2 flex items-center justify-center w-[44px] h-[44px] md:w-[52px] md:h-[52px] bg-[#FBF8F3]/10 hover:bg-[#FBF8F3]/25 text-[#FBF8F3] cursor-pointer transition-colors";

    return (
        <section className="px-[24px] md:px-[48px] py-[40px] md:py-[80px] flex flex-col gap-[32px] md:gap-[48px] dark:bg-[#0C1A2E]">
            {/* Header */}
            <div className="flex flex-col gap-[16px] md:gap-[24px] items-center text-center">
                <p className="px-[12px] py-[6px] font-[Outfit] text-base md:text-lg text-[#362925] bg-[#EAE2D7] leading-[1.4]">
                    NOS ESPACES
                </p>
                <h2 className="text-3xl md:text-5xl tracking-tight leading-[1.4]">
                    {title}
                </h2>
            </div>

            {/* Mobile : défilement horizontal. Tablette et ordinateur : mosaïque */}
            <div className="-mx-[24px] px-[24px] scroll-px-[24px] flex gap-[12px] overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0 md:grid md:grid-cols-12 md:grid-rows-[200px_200px] lg:grid-rows-[260px_260px] md:gap-[16px] md:overflow-visible">
                {photos.map((photo, index) => (
                    <button
                        key={photo.slug}
                        type="button"
                        onClick={() => setOpen(index)}
                        aria-label={`Agrandir la photo : ${photo.alt}`}
                        className={`group relative shrink-0 w-[78%] aspect-[4/5] snap-start overflow-hidden cursor-zoom-in md:w-auto md:aspect-auto ${slots[index] ?? "md:col-span-3"}`}
                    >
                        <img
                            src={photoSrc(photo.slug, "m")}
                            alt={photo.alt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                    </button>
                ))}
            </div>

            {/* Agrandissement — rendu dans le body pour échapper aux transformations des sections animées */}
            {createPortal(
                <AnimatePresence>
                    {open !== null && (
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-label={title}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={close}
                            className="fixed inset-0 z-[200] bg-[#0C1A2E]/95 flex flex-col items-center justify-center gap-[16px] px-[16px]"
                        >
                            <motion.img
                                key={open}
                                src={photoSrc(photos[open].slug, "l")}
                                alt={photos[open].alt}
                                initial={{ opacity: 0, scale: 0.98 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.25, ease: "easeOut" }}
                                onClick={(e) => e.stopPropagation()}
                                className="max-w-full md:max-w-[86vw] max-h-[78vh] md:max-h-[84vh] object-contain"
                            />

                            <p className="font-[Outfit] text-sm text-[#FBF8F3]/80 text-center">
                                {photos[open].alt} · {open + 1} / {photos.length}
                            </p>

                            <button
                                type="button"
                                aria-label="Fermer"
                                onClick={close}
                                className="absolute top-[16px] right-[16px] flex items-center justify-center w-[44px] h-[44px] text-[#FBF8F3] hover:bg-[#FBF8F3]/15 cursor-pointer transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
                            </button>

                            <button
                                type="button"
                                aria-label="Photo précédente"
                                onClick={(e) => { e.stopPropagation(); step(-1); }}
                                className={`${arrowClass} left-[8px] md:left-[24px]`}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                            </button>

                            <button
                                type="button"
                                aria-label="Photo suivante"
                                onClick={(e) => { e.stopPropagation(); step(1); }}
                                className={`${arrowClass} right-[8px] md:right-[24px]`}
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </section>
    )
}
