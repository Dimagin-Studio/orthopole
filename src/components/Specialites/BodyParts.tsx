import { motion, useInView, type Variants } from "motion/react"
import { useRef, useState } from "react"
import PopUp from "../Equipes/PopUp"
import { doctors, type Doctor } from "@/data/doctors"

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.05 }
    }
}

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } }
}

type Zone = "epaule" | "coude" | "poignet" | "main" | "hanche" | "genou" | "cheville" | "pied" | "colonne"

const bodyParts: { label: string; zone: Zone }[] = [
    { label: "ÉPAULE", zone: "epaule" },
    { label: "COUDE", zone: "coude" },
    { label: "POIGNET", zone: "poignet" },
    { label: "MAIN", zone: "main" },
    { label: "HANCHE", zone: "hanche" },
    { label: "GENOU", zone: "genou" },
    { label: "CHEVILLE", zone: "cheville" },
    { label: "PIED", zone: "pied" },
    { label: "COLONNE", zone: "colonne" },
]

// Chirurgiens associés à chaque zone (d'après leurs domaines d'intervention).
// Plusieurs spécialistes → fiches ouvertes côte à côte, sans hiérarchie.
const zoneDoctorIds: Record<Zone, string[]> = {
    epaule: ["dr-louis-gossing"],
    coude: ["dr-denis-williame"],
    poignet: ["dr-denis-williame"],
    main: ["dr-denis-williame"],
    hanche: ["dr-valery-fabre", "dr-eric-manche", "dr-bernard-geulette"],
    genou: ["dr-valery-fabre", "dr-eric-manche", "dr-bernard-geulette"],
    cheville: ["dr-thibaut-leemrijse"],
    pied: ["dr-thibaut-leemrijse"],
    colonne: ["dr-juan-toussaint"],
}

export default function BodyParts() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "0px 0px -80px 0px" });
    const [selectedDoctors, setSelectedDoctors] = useState<Doctor[]>([]);

    const openZone = (zone: Zone) => {
        const zoneDoctors = zoneDoctorIds[zone]
            .map((id) => doctors.find((doctor) => doctor.id === id))
            .filter((doctor): doctor is Doctor => !!doctor);
        setSelectedDoctors(zoneDoctors);
    };

    return (
        <>
            <motion.div
                ref={ref}
                variants={containerVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
                className="flex flex-wrap gap-[8px] md:gap-[12px] justify-center md:justify-start"
            >
                {bodyParts.map((part) => (
                    <motion.button
                        key={part.label}
                        variants={itemVariants}
                        type="button"
                        onClick={() => openZone(part.zone)}
                        className="px-[14px] md:px-[18px] py-[8px] md:py-[10px] text-sm md:text-base font-medium tracking-wide cursor-pointer transition-colors bg-[#0C1A2E14] hover:bg-[#2C4A6E] text-[#0C1A2E] hover:text-[#FBF8F3] dark:bg-[#FFFFFF14] dark:hover:bg-[#C9BBA8] dark:text-[#F5F3EF] dark:hover:text-[#0C1A2E]"
                    >
                        {part.label}
                    </motion.button>
                ))}
            </motion.div>

            <PopUp
                isOpen={selectedDoctors.length > 0}
                onClose={() => setSelectedDoctors([])}
                doctors={selectedDoctors}
            />
        </>
    );
}
