import ContentWrapper from "../../Shared/ContentWrapper";
import CustomButton from "../../Shared/CustomButton";
import { Wrapper } from "../../Shared/Wrapper";

const FoundedSection = () => {
  return (
    <Wrapper>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div data-aos='fade-up' data-aos-duration="1500" className="order-2 lg:order-1">
          <img
            src="../../assets/ai-image.png"
            alt="founded"
            className="w-full lg:w-[80%] h-auto lg:h-[500px] object-cover rounded-lg mx-auto"
          />
        </div>
        <div data-aos='fade-down' data-aos-duration="1500" className="flex items-start justify-center flex-col gap-4 order-1 lg:order-2 px-4 lg:px-0">
          <h2 className="text-xl sm:text-2xl lg:text-[1.5rem] font-[500] leading-relaxed">
            Founded in 2021 on a simple mission: to eliminate IT complexity. Today, we deliver transformative results through intelligent
            automation to over 20 enterprises globally, backed by our 98% customer retention rate.
          </h2>
          <CustomButton className="!rounded-full w-full sm:w-auto">
            Explore Extravis
          </CustomButton>
        </div>
      </div>
    </Wrapper>
  );
};

export default FoundedSection;
