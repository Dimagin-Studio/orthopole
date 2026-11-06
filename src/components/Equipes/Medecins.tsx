import Practitioners from "./Practitioners";
import { medecins } from "@/data/doctors";

export default function Medecins() {
  return (
    <Practitioners
      id="nos-medecins"
      title="Nos Médecins"
      practitioners={medecins}
    />
  );
}
