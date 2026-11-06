import Practitioners from "./Practitioners";

export default function Radiologues() {
    const doctors = [
        {
            id: "dr-pierre-chevalier",
            name: "Dr. Pierre Chevalier",
            specialty: "RADIOLOGIE",
            imageSrc: "/images/photos-equipe/pierre-chevalier.jpg",
            imagePosition: "center top",
            sections: [
                {
                    title: "Domaines d'intervention",
                    items: [
                        "Radiologie générale",
                        "Sénologie",
                        "Échographie / Doppler",
                        "Scanner / Cone Beam",
                        "Radiologie interventionnelle",
                    ],
                },
            ],
        },
        {
            id: "dr-philippe-de-batselier",
            name: "Dr. Philippe De Batselier",
            specialty: "RADIOLOGIE",
            imageSrc: "/images/photos-equipe/philippe-de-batselier.jpg",
            imagePosition: "center top",
            sections: [
                {
                    title: "Domaines d'intervention",
                    items: [
                        "Radiologie générale",
                        "Sénologie",
                        "Échographie / Doppler",
                        "Scanner / Cone Beam",
                        "Radiologie interventionnelle",
                    ],
                },
            ],
        },
    ];

    return (
        <Practitioners
            id="nos-radiologues"
            title="Nos Radiologues"
            practitioners={doctors}
        />
    );
}
