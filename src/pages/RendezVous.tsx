import Header from "../components/Rendezvous/Header"
import Calendrier from "../components/Infos/Calendrier"
import Galerie from "../components/Galerie/Galerie"
import { galeries } from "@/data/galeries"
import Footer from "../components/Footer/Footer"
import FadeInSection from "../components/Animations/FadeInSection"
import PageTransition from "../components/Animations/PageTransition"
import Seo from "../components/Seo/Seo"

export default function RendezVous() {
    return (
        <PageTransition>
            <Seo
                title="Prendre rendez-vous — Orthopole Waterloo"
                description="Prenez rendez-vous au centre Orthopole à Waterloo, par téléphone au 02/523.30.33 ou directement en ligne depuis votre espace patient."
                path="/rendez-vous"
            />
            <Header />

            <FadeInSection><Calendrier /></FadeInSection>

            <FadeInSection><Galerie photos={galeries.rendezVous} title="L'accueil du centre" /></FadeInSection>

            <FadeInSection><Footer /></FadeInSection>
        </PageTransition>
    )
}
