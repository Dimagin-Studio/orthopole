import { motion, useInView } from "motion/react";
import { useState, useRef } from "react";
import PopUp from "./PopUp";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import MotionButton from "../Animations/MotionButton";
import type { Doctor } from "@/data/doctors";
import { useMediaQuery } from "../hooks/useMediaQuery";

type PractitionersProps = {
  id: string;
  title: string;
  practitioners: Doctor[];
};

export default function Practitioners({ id, title, practitioners }: PractitionersProps) {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  const listRef = useRef(null);
  const isInView = useInView(listRef, { once: true, margin: "0px 0px -80px 0px" });

  // Desktop : toutes les fiches affichées sur la page.
  // Mobile et tablette : carrousel avec flèches.
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  const heading = (
    <h1 className="text-left text-2xl md:text-5xl leading-[1.4] tracking-tight">
      {title}
    </h1>
  );

  const card = (doctor: Doctor, index: number) => (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.12 }}
      className="flex flex-col gap-[16px] text-center md:text-left h-full"
    >
      <div className="overflow-hidden w-full h-[400px] md:h-[375px]">
        <motion.img
          src={doctor.imageSrc}
          alt={doctor.name}
          className="w-full h-[400px] md:h-[375px] object-cover cursor-pointer"
          style={{ objectPosition: doctor.imagePosition ?? "center 10%" }}
          onClick={() => setSelectedDoctor(doctor)}
          whileHover={{ scale: 1.06, z: 5 }}
          transition={{ duration: 0.3, ease: "easeInOut", type: "spring", stiffness: 160 }}
        />
      </div>
      <div className="flex flex-col gap-[8px] flex-1">
        <h6 className="text-lg leading-[1.4]">{doctor.name}</h6>
        <p className="font-[Outfit] text-sm text-[#2C4A6EBF] dark:text-[#acacac] leading-[1.4]">
          {doctor.specialty}
        </p>
        <MotionButton
          as="button"
          className="mt-auto bg-[#0C1A2E] hover:bg-[#172D47] dark:bg-[#C9BBA8] dark:hover:bg-[#ac9c86] text-[#FBF8F3] dark:text-[#0C1A2E] px-[16px] md:px-[20px] lg:px-[24px] py-[8px] md:py-[10px] w-full md:w-fit text-center cursor-pointer whitespace-nowrap"
          onClick={() => setSelectedDoctor(doctor)}
        >
          PRENDRE RDV
        </MotionButton>
      </div>
    </motion.div>
  );

  return (
    <section
      id={id}
      className="relative px-[24px] md:px-[48px] py-[32px] md:py-[64px] flex flex-col gap-[48px]"
    >
      {isDesktop ? (
        <>
          {heading}
          <div ref={listRef} className="grid grid-cols-4 gap-[32px] xl:gap-[48px]">
            {practitioners.map((doctor, index) => (
              <div key={doctor.name} id={doctor.id} className="scroll-mt-[100px]">
                {card(doctor, index)}
              </div>
            ))}
          </div>
        </>
      ) : (
        <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
          <div className="flex items-center justify-between">
            {heading}

            {/* Flèches — carrousel mobile et tablette uniquement */}
            <div className="flex gap-[16px] justify-center md:justify-start">
              <CarouselPrevious className="static translate-y-0" />
              <CarouselNext className="static translate-y-0" />
            </div>
          </div>

          <CarouselContent
            ref={listRef}
            className="-ml-[32px] md:-ml-[48px] pt-[24px] md:pt-[48px]"
          >
            {practitioners.map((doctor, index) => (
              <CarouselItem
                key={doctor.name}
                id={doctor.id}
                className="pl-[32px] md:pl-[48px] basis-[85%] md:basis-1/2 overflow-visible scroll-mt-[100px]"
              >
                {card(doctor, index)}
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      )}

      <PopUp
        isOpen={!!selectedDoctor}
        onClose={() => setSelectedDoctor(null)}
        doctors={selectedDoctor ? [selectedDoctor] : []}
      />
    </section>
  );
}
