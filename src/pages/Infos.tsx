import Header from "../components/Infos/Header"
import Contact from "../components/Infos/Contact"
import Faq from "../components/Faq/Faq"
import Centre from "../components/Infos/Centre"
import Accessibilite from "../components/Infos/Accessibilite"
import Galerie from "../components/Galerie/Galerie"
import { galeries } from "@/data/galeries"
import Footer from "../components/Footer/Footer"
import FadeInSection from "../components/Animations/FadeInSection"
import PageTransition from "../components/Animations/PageTransition"
import Seo from "../components/Seo/Seo"

export default function Infos() {
    return (
        <PageTransition>
            <Seo
                title="Infos pratiques & contact — Orthopole Waterloo"
                description="Horaires, accès et accessibilité PMR du centre Orthopole à Waterloo (Drève Richelle 33). Questions fréquentes et formulaire de contact."
                path="/infos"
            />
            <Header />

            <FadeInSection><Contact /></FadeInSection>

            <FadeInSection><Faq /></FadeInSection>

            <FadeInSection><Centre /></FadeInSection>

            <FadeInSection><Accessibilite /></FadeInSection>

            <FadeInSection><Galerie photos={galeries.infos} title="Votre arrivée au centre" /></FadeInSection>

            <FadeInSection><Footer /></FadeInSection>
        </PageTransition>
    )
}