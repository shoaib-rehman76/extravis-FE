import Marquee from "react-fast-marquee";
import ContentWrapper from "../../Shared/ContentWrapper";

const TruestLeader = () => {
  return (
    <div className="mb-5">
      <ContentWrapper>
        <div className="flex items-center justify-center flex-col px-4 lg:px-0">
          <h2 className="text-center text-xl sm:text-2xl lg:text-[1.9rem] font-[500] leading-tight">
            Trusted by leading B2B Industry Leaders WorldWide
          </h2>
          <div className="flex items-center justify-center gap-4 mt-3 w-full overflow-hidden">
            <Marquee gradient={true} gradientColor="#090A0C" speed={40} pauseOnHover={true}>
              <div className="flex items-center justify-center gap-12 sm:gap-16 lg:gap-20">
                <img src="../../assets/home/trusted-assets/1.svg" alt="trusted" className="w-16 h-16 sm:w-20 sm:h-20 lg:w-[100px] lg:h-[100px] object-contain" />
                <img src="../../assets/home/trusted-assets/2.svg" alt="trusted" className="w-14 h-14 sm:w-16 sm:h-16 lg:w-[80px] lg:h-[80px] object-contain" />
                <img src="../../assets/home/trusted-assets/3.svg" alt="trusted" className="w-14 h-14 sm:w-16 sm:h-16 lg:w-[80px] lg:h-[80px] object-contain" />
                <img src="../../assets/home/trusted-assets/4.svg" alt="trusted" className="w-16 h-16 sm:w-20 sm:h-20 lg:w-[100px] lg:h-[100px] object-contain" />
                <img src="../../assets/home/trusted-assets/5.svg" alt="trusted" className="w-12 h-12 sm:w-14 sm:h-14 lg:w-[70px] lg:h-[70px] object-contain" />
                <img src="../../assets/home/trusted-assets/6.svg" alt="trusted" className="w-16 h-14 sm:w-20 sm:h-16 lg:w-[100px] lg:h-[80px] object-contain" />
                <img src="../../assets/home/trusted-assets/7.svg" alt="trusted" className="w-16 h-16 sm:w-20 sm:h-20 lg:w-[100px] lg:h-[100px] object-contain" />
              </div>
            </Marquee>
          </div>
        </div>
      </ContentWrapper>
    </div>
  );
};

export default TruestLeader;
