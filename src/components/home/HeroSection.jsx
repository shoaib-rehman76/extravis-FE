import ContentWrapper from "../../Shared/ContentWrapper";
import CustomButton from "../../Shared/CustomButton";
import TruestLeader from "./TruestLeaderSection";

export const HeroSection = () => {
  return (
    <>
      <div className="w-full h-screen relative">
        <div className="w-full h-[130dvh] relative hidden md:block">
          <video
            autoPlay
            muted
            loop
            className="w-full h-full object-cover absolute top-0 left-0"
          >
            <source src="../../assets/banner.mp4" type="video/mp4" />
            <source src="../../assets/banner.mp4" type="video/webm" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div
          data-aos="fade-right"
          className="absolute top-[40%] sm:top-[40%] left-[50%] sm:left-[21.5%] transform -translate-x-1/2 sm:-translate-x-1/2 -translate-y-1/2 w-[90%] sm:w-[80%] md:w-[60%] lg:w-[35%] px-4 sm:px-0"
        >
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.1rem] font-bold leading-tight">
            Transforming IT Operations for <span className="gradient-text">Modern Enterprises</span>
          </h1>
          <p className="text-justify mt-3 sm:mt-5 text-sm sm:text-base text-white/80 leading-relaxed">
            Today's digital landscape demands more than just working infrastructure—it demands an IT stack that adapts, optimises and evolves. Extravis transforms complex operations into streamlined, intelligent systems that drive tangible results. Our AI‑driven network observability, service intelligence and sustainability platforms unify your data‑centre, cloud and edge environments and empower you to innovate faster and operate smarter.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 sm:mt-5">
            <CustomButton className="!rounded-full w-full sm:w-auto text-sm sm:text-base">
              Schedule a Demo
            </CustomButton>
            <CustomButton className="!rounded-full border border-white !bg-none hover:!bg-primary-gradient w-full sm:w-auto text-sm sm:text-base">
              Explore Us
            </CustomButton>
          </div>
        </div>
      </div>
    </>
  );
};
