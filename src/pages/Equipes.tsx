import Header from "../components/Equipes/Header"
import Intro from "../components/Equipes/Intro"
import Chirurgie from "../components/Equipes/Chirurgie"
import Medecins from "../components/Equipes/Medecins"
import Radiologues from "../components/Equipes/Radiologues"
import Kine from "../components/Equipes/Kine"
import Rdv from "../components/Rdv/Rdv"
import Faq from "../components/Faq/Faq"
import Galerie from "../components/Galerie/Galerie"
import { galeries } from "@/data/galeries"
import Footer from "../components/Footer/Footer"
import FadeInSection from "../components/Animations/FadeInSection"
import PageTransition from "../components/Animations/PageTransition"
import Seo from "../components/Seo/Seo"

export default function Equipes() {
    return (
        <PageTransition>
            <Seo
                title="Notre équipe — Orthopole Waterloo"
                description="Rencontrez l'équipe d'Orthopole : chirurgiens orthopédistes, médecins, radiologues et kinésithérapeutes spécialisés en chirurgie du membre supérieur, du membre inférieur, du rachis, en médecine du sport et en rééducation."
                path="/equipes"
            />
            <Header />

            <FadeInSection><Intro /></FadeInSection>

            <FadeInSection><Chirurgie /></FadeInSection>

            <FadeInSection><Medecins /></FadeInSection>

            <FadeInSection><Radiologues /></FadeInSection>

            <FadeInSection><Kine /></FadeInSection>

            <FadeInSection><Rdv /></FadeInSection>

            <FadeInSection><Faq /></FadeInSection>

            <FadeInSection><Galerie photos={galeries.equipes} title="Le cadre de vos consultations" /></FadeInSection>

            <FadeInSection><Footer /></FadeInSection>
        </PageTransition>
    )
}