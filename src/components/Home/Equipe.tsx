import MotionButton from "../Animations/MotionButton";
import { Link } from "react-router-dom";

export default function Equipe() {
  return (
    <section className="px-[24px] md:px-[48px] pt-[40px] md:pt-[80px] pb-[40px] md:pb-[80px] flex flex-col gap-[32px] md:gap-[40px]">
      {/* L'équipe */}
      {/* Header */}
      <div className="flex flex-col gap-[16px] md:gap-[24px] items-center text-center">
        <p className="px-[8px] py-[4px] font-[Outfit] text-sm text-[#362925] bg-[#EAE2D7] leading-[1.4]">
          L'ÉQUIPE
        </p>
        <h2 className="max-w-[90%] md:max-w-[768px] text-3xl md:text-4xl lg:text-5xl leading-[1.4] tracking-tight">
          Une équipe de spécialistes engagés dans une prise en charge
          personnalisée.
        </h2>
      </div>

      {/* Button */}
      <Link to="/equipes">
        <MotionButton
          as="div"
          className="w-full md:w-fit mx-auto px-[16px] md:px-[20px] lg:px-[24px] py-[8px] md:py-[10px] text-[#FBF8F3] dark:text-[#0C1A2E] bg-[#0C1A2E] hover:bg-[#172D47] dark:bg-[#C9BBA8] dark:hover:bg-[#ac9c86] font-medium text-center leading-[23.48px]"
        >
          DÉCOUVRIR L'ÉQUIPE
        </MotionButton>
      </Link>
    </section>
  );
}
