import Practitioners from "./Practitioners";

export default function Kine() {
    const doctors = [
        {
            name: "Alexis De Wael",
            specialty: "KINÉSITHÉRAPEUTE",
            availability: "Disponible lundi, mardi, mercredi après-midi, jeudi, vendredi matin",
            imageSrc: "/images/photos-equipe/alexis-de-wael.jpg",
            imagePosition: "48% 29%",
            progenda: "https://progenda.be/calendars/de-wael-alexis-kinesitherapeute-waterloo",
            sections: [
                {
                    title: "Domaines d'intervention",
                    items: [
                        "Troubles musculo-squelettiques",
                        "Rééducation pré et post-opératoire",
                        "Troubles de la marche et de l'équilibre",
                        "Reconditionnement physique",
                    ],
                },
                {
                    title: "Formations",
                    items: [
                        "Master en kinésithérapie – ISEK",
                        "Formation KINÉSPORT Expert (en cours)",
                    ],
                },
            ],
        },
        {
            name: "François Dessart",
            specialty: "KINÉSITHÉRAPEUTE",
            availability: "Disponible lundi, mercredi, jeudi (8h–17h) – samedi (10h–14h)",
            imageSrc: "/images/photos-equipe/francois-dessart.jpg",
            progenda: "https://progenda.be/calendars/dessart-francois-kinesitherapeute-ruisbroek",
            sections: [
                {
                    title: "Domaines d'intervention",
                    items: [
                        "Blessures en course à pied",
                        "Rééducation de la main",
                        "Rééducation post-opératoire",
                        "Pathologies musculo-squelettiques",
                    ],
                },
                {
                    title: "Formations",
                    items: [
                        "Master en kinésithérapie et réadaptation – ULB",
                        "Spécialisation en course à pied",
                        "Formations en kinésithérapie de la main",
                    ],
                },
            ],
        },
        {
            name: "Vanina Ullens",
            specialty: "KINÉSITHÉRAPEUTE",
            availability: "Disponible mardi, mercredi, vendredi après-midi",
            imageSrc: "/images/photos-equipe/vanina-ullens.jpg",
            imagePosition: "49% 25%",
            progenda: "https://progenda.be/calendars/ullens-vanina-kinesitherapeute-ohain?locale=fr",
            sections: [
                {
                    title: "Domaines d'intervention",
                    items: [
                        "Pathologies du sport",
                        "Rééducation post-opératoire",
                        "Rééducation fonctionnelle",
                    ],
                },
                {
                    title: "Formations",
                    items: [
                        "Master en kinésithérapie – Haute École Léonard de Vinci",
                    ],
                },
            ],
        },
        {
            name: "Sylvie Machiels",
            specialty: "KINÉSITHÉRAPEUTE",
            availability: "Disponible lundi, mardi, jeudi (7h30–18h) – vendredi (7h30–13h)",
            imageSrc: "/images/photos-figma/sylvie-machiels.png",
            progenda: "https://progenda.be/calendars/machiels-sylvie-kinesitherapeute-waterloo",
            sections: [
                {
                    title: "Domaines d'intervention",
                    items: [
                        "Rééducation post-opératoire (membre inférieur, épaule)",
                        "Pathologies du sport",
                        "Course à pied",
                        "Dry Needling",
                    ],
                },
                {
                    title: "Formations",
                    items: [
                        "Master en kinésithérapie et réadaptation – UCL",
                        "Thérapie manuelle (IFOMPT) – UCL",
                        "Kinésithérapeute du sport (Kinesport Expert)",
                    ],
                },
            ],
        },
        // Masquée temporairement — décommenter pour réactiver
        // {
        //     name: "Anne-Sophie Brysse",
        //     specialty: "KINÉSITHÉRAPEUTE",
        //     availability: "Disponible lundi, mardi, jeudi, vendredi",
        //     imageSrc: "/images/photos-kines/strength-care.png",
        //     progenda: "https://progenda.be/calendars/brysse-anne-sophie-kinesitherapeute-ottignies",
        //     sections: [
        //         {
        //             title: "Domaines d'intervention",
        //             items: [
        //                 "Pathologies sportives (sports de combat et sports de force)",
        //                 "Rééducation post-opératoire (genou, épaule)",
        //                 "Pathologies de surcharge (membre inférieur, lombaire, épaule)",
        //                 "Rééducation fonctionnelle",
        //             ],
        //         },
        //         {
        //             title: "Formations",
        //             items: [
        //                 "Kinésithérapie générale – Parnasse ISEI",
        //                 "Kinésithérapie du sport – UCL / ULiège",
        //                 "Thérapie manuelle orthopédique – UCL",
        //             ],
        //         },
        //     ],
        // },
    ];

    return (
        <Practitioners
            id="kinesitherapie-reathletisation"
            title="Nos Kinésithérapeutes"
            practitioners={doctors}
        />
    );
}
