import Practitioners from "./Practitioners";
import { doctors } from "@/data/doctors";

export default function Chirurgie() {
  return (
    <Practitioners
      id="chirurgie-orthopedique"
      title="Nos Chirurgiens"
      practitioners={doctors}
    />
  );
}
