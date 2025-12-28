import { useState, useRef, useEffect } from "react";
import { MdOutlinePeople } from "react-icons/md";
import ContentWrapper from "../../Shared/ContentWrapper";
import CountUp from "react-countup";
import { GoPeople } from "react-icons/go";
import { GiProgression } from "react-icons/gi";
import { BsBox } from "react-icons/bs";
import { FaRegCircleCheck } from "react-icons/fa6";

const HightLightSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.1, // Trigger when 10% of the section is visible
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <ContentWrapper>
      <div
        ref={sectionRef}
        className="flex items-center justify-between flex-col gap-4"
      >
        <h2 className="text-center text-2xl sm:text-3xl lg:text-[1.9rem] font-[500] mb-4 lg:mb-6 px-4">
          Extravis Highlights
        </h2>
        <div className="w-full px-4 lg:px-0">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 w-full lg:w-[80%] mx-auto">
            <div className="flex flex-col items-center justify-center">
              <div className="flex items-center h-[20px] mb-3 lg:mb-4 gap-1 !p-0">
                <GoPeople className="w-5 h-5 lg:w-6 lg:h-6 mt-1" />
                <div>
                  <h3 className="text-3xl sm:text-4xl lg:text-[2.7rem] font-[600]">
                    {isVisible && <CountUp end={20} duration={2.5} />}+
                  </h3>
                </div>
              </div>
              <small className="text-xs sm:text-sm lg:text-[1rem] font-[400] m-0 p-0 text-center">
                Enterprise Customers
              </small>
            </div>
            <div className="flex flex-col items-center justify-center">
              <div className="flex items-center h-[20px] mb-3 gap-1 !p-0">
                <GiProgression className="w-5 h-5 lg:w-6 lg:h-6 mt-1" />
                <div>
                  <h3 className="text-3xl sm:text-4xl lg:text-[2.8rem] font-[600]">
                    {isVisible && <CountUp end={30} duration={2.5} />}+
                  </h3>
                </div>{" "}
              </div>
              <small className="text-xs sm:text-sm lg:text-[1rem] font-[400] m-0 p-0 text-center">
                Flagship Products
              </small>
            </div>
            <div className="flex flex-col items-center justify-center">
              <div className="flex items-center h-[20px] mb-3 gap-1 !p-0">
                <BsBox className="w-5 h-5 lg:w-6 lg:h-6 mt-1" />
                <div>
                  <h3 className="text-3xl sm:text-4xl lg:text-[2.8rem] font-[600]">
                    {isVisible && <CountUp end={10} duration={2.5} />}
                  </h3>
                </div>{" "}
              </div>
              <small className="text-xs sm:text-sm lg:text-[1rem] font-[400] m-0 p-0 text-center">
                Client Retention
              </small>
            </div>
            <div className="flex flex-col items-center justify-center">
              <div className="flex items-center h-[20px] mb-3 gap-1 !p-0">
                <FaRegCircleCheck className="w-5 h-5 lg:w-6 lg:h-6 mt-1 " />
                <div>
                  <h3 className="text-3xl sm:text-4xl lg:text-[2.8rem] font-[600]">
                    {isVisible && <CountUp end={98} duration={2.5} />}%
                  </h3>
                </div>{" "}
              </div>
              <small className="text-xs sm:text-sm lg:text-[1rem] font-[400] m-0 p-0 text-center">
                Strategic Partners
              </small>
            </div>
          </div>
        </div>
      </div>
    </ContentWrapper>
  );
};

export default HightLightSection;
