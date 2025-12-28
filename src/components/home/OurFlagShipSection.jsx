import { useMemo, useState } from "react";
import CustomButton from "../../Shared/CustomButton";
import { Wrapper } from "../../Shared/Wrapper";
import { ourFlagShipProducts } from "../../utils/data";

const OurFlagShipSection = () => {
  const [activeProductId, setActiveProductId] = useState(
    ourFlagShipProducts[0].id
  );
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);

  const activeProduct = useMemo(
    () => ourFlagShipProducts.find((item) => item.id === activeProductId),
    [activeProductId]
  );

  const activeFeature = activeProduct.features[activeFeatureIndex];

  const handleChangeProduct = (productId) => {
    setActiveProductId(productId);
    setActiveFeatureIndex(0);
  };

  return (
    <Wrapper>
      <div
        className="flex items-center justify-center flex-col px-4 lg:px-0"
        data-aos="fade-up"
      >
        <h2 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-[700] gradient-text text-center leading-tight">
          Our Flagship Products
        </h2>
        <p className="text-sm sm:text-base lg:text-[1rem] font-[400] text-center mt-2">
          Comprehensive Solution for modern enterprises
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-6 lg:mt-10 flagship-tabs">
          {ourFlagShipProducts.map((product) => {
            const isActive = activeProductId === product.id;
            return (
              <CustomButton
                key={product.id}
                type="button"
                onClick={() => handleChangeProduct(product.id)}
                className={`!rounded-full w-full sm:w-[180px] lg:w-[200px] py-2.5 sm:py-3 text-sm sm:text-base flagship-tab ${isActive ? "flagship-tab--active" : ""
                  }`}
              >
                {product.title}
              </CustomButton>
            );
          })}
        </div>
      </div>

      <div className="mt-8 lg:mt-12 flex flex-col lg:flex-row gap-6 lg:gap-10 w-full">
        <div className="flex flex-col gap-3 sm:gap-4 w-full lg:w-[40%]" data-aos="fade-right">
          {activeProduct.features.map((feature, index) => {
            const isActive = index === activeFeatureIndex;
            return (
              <CustomButton
                key={feature.title}
                type="button"
                onClick={() => setActiveFeatureIndex(index)}
                className={`feature-tab py-4 sm:py-5 text-sm sm:text-base ${isActive ? "feature-tab--active" : ""
                  }`}
              >
                {feature.title}
              </CustomButton>
            );
          })}
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center flagship-card rounded-3xl shadow-xl w-full lg:min-w-[70%] lg:max-w-[70%]">
          <div className="flex-1 p-6 sm:p-8 flex flex-col gap-3 sm:gap-4" data-aos="zoom-in">
            <div className="uppercase text-xs tracking-[0.4em] text-white/70">
              {activeProduct.title}
            </div>
            <h3 className="text-xl sm:text-2xl lg:text-[1.7rem] font-semibold gradient-text">
              {activeFeature.title}
            </h3>
            <p className="text-white/80 text-sm sm:text-base lg:text-[1rem] leading-relaxed">
              {activeFeature.description}
            </p>
            <div className="mt-4 sm:mt-6">
              <CustomButton className="!rounded-full px-5 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm uppercase tracking-wide w-full sm:w-auto">
                {activeProduct.button}
              </CustomButton>
            </div>
          </div>
          <div
            //   className="w-full lg:w-[32%] flagship-image rounded-3xl overflow-hidden flex items-center justify-center"
            data-aos="flip-left"
          >
            <img
              key={activeProduct.id}
              src={activeProduct.image}
              alt={activeProduct.title}
              className="flagship-media-img w-full h-[250px] sm:h-[350px] lg:h-[400px] object-cover rounded-br-3xl rounded-bl-3xl lg:rounded-bl-none lg:rounded-tr-3xl lg:rounded-br-3xl"
            />
          </div>
        </div>
      </div>
    </Wrapper>
  );
};

export default OurFlagShipSection;
