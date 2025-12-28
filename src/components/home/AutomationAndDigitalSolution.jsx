import ContentWrapper from "../../Shared/ContentWrapper";
import { Wrapper } from "../../Shared/Wrapper";
import { automationAndDigitalSolution } from "../../utils/data";

const AutomationAndDigitalSolution = () => {
  return (
    <>
      <ContentWrapper>
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 lg:gap-4 px-4 lg:px-0">
          <div className="w-full lg:w-1/2">
            <h1 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-[700] leading-tight">
              Automation and <br />{" "}
              <span className="text-white">Digital Solution</span>
            </h1>
          </div>
          <div className="w-full lg:w-1/2">
            <p className="text-sm sm:text-base text-gray-300">
              We are a comprehensive DIGITAL automation company with 4+ years of
              experience in the automation of network Infrastructure and built
              custom automation software.
            </p>
          </div>
          <div></div>
        </div>
        <div></div>
      </ContentWrapper>
      <Wrapper>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-4 mt-6 lg:mt-10 px-4 lg:px-0">
          {automationAndDigitalSolution.map((item, index) => (
            <div
              data-aos="fade-up"
              data-aos-duration="1500"
              data-aos-delay={index * 150}
              key={item.id}
              className="cursor-pointer w-full h-auto lg:h-[430px] bg-purple-300 p-3 rounded hover:flagship-card shadow-xl transition-all duration-300"
            >
              <img
                src={item.image}
                alt="automation-and-digital-solution"
                className="rounded w-full h-auto"
              />
              <h1 className="text-base sm:text-lg lg:text-[1rem] font-[700] gradient-text my-2">{item.title}</h1>
              <p className="text-black text-sm lg:text-[.9rem]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Wrapper>
    </>
  );
};

export default AutomationAndDigitalSolution;
