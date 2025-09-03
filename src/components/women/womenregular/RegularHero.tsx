// @ts-ignore
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import slide3 from "../../../assets/images/regularfits/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI1LTA3L3Jhd3BpeGVsb2ZmaWNlOF9waG90b19vZl9wb3J0cmFpdF9hX3lvdW5nX3dvbWVuX3Nob3J0X2FuZF9taWRpdV84ODlmOTA5ZS01NjY4LT.webp";
import slide1 from "../../../assets/images/regularfits/b2f2f46481749cc1b636d545a4bc278e.jpg";
import slide2 from "../../../assets/images/regularfits/Moon-Ga-Young.jpg";
import bgRightImg from "../../../assets/images/regularfits/2f9096310c57089f52a463429b23b1c0.jpg";

const RegularHero = () => {
  return (
    <section className="w-full flex flex-col md:flex-row h-screen overflow-hidden">
      <div className="fixed top-150 left-6 z-50 -translate-y-1/2">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-600 p-3 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center"
              >
                 <svg
      xmlns="http://www.w3.org/2000/svg"
      width="26"
      height="26"
      viewBox="0 0 512 512"
      fill="white"
    >
      <path d="M256.064 0C114.836 0 0 114.844 0 256.076c0 45.08 11.668 88.828 33.836 127.56L0 512l132.264-33.248c36.932 20.176 78.656 30.848 123.8 30.848 141.228 0 256.072-114.84 256.072-256.072C512.136 114.844 397.292 0 256.064 0zm.096 472.648c-39.648 0-77.56-10.54-111.028-30.48l-7.924-4.724-78.496 19.72 20.944-76.376-5.1-8.04c-20.564-32.44-31.424-69.988-31.424-108.672 0-112.056 91.16-203.216 203.216-203.216 112.068 0 203.22 91.16 203.22 203.216 0 112.072-91.152 203.228-203.22 203.228zm112.1-150.292c-6.144-3.072-36.404-17.988-42.08-20.04-5.668-2.052-9.8-3.072-13.932 3.072-4.128 6.144-15.96 20.04-19.584 24.168-3.62 4.128-7.236 4.644-13.38 1.572-36.404-18.204-60.276-32.448-84.124-72.948-6.36-10.944 6.36-10.164 18.204-33.78 2.004-4.14.988-7.74-.5-10.8-1.58-3.072-13.932-33.452-19.044-45.736-5.004-12.288-10.144-10.58-13.932-10.78-3.62-.172-7.74-.22-11.86-.22s-10.8 1.572-16.464 7.74c-5.668 6.144-21.504 21.024-21.504 51.3 0 30.264 22.008 59.472 25.08 63.58 3.072 4.14 43.416 66.36 105.26 93.012 14.7 6.34 26.124 10.124 35.08 12.948 14.7 4.68 28.104 4.02 38.652 2.436 11.78-1.764 36.404-14.856 41.484-29.208 5.072-14.364 5.072-26.648 3.572-29.204-1.5-2.648-5.652-4.14-11.796-7.212z" />
    </svg>
              </a>
            </div>
      <div className="w-full md:w-1/2 relative">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop={true}
          className="w-full h-full"
        >
          {[slide1, slide2, slide3].map((imgSrc, index) => (
            <SwiperSlide key={index}>
              <img
                src={imgSrc}
                alt={`slide-${index}`}
                className="w-full h-full object-cover grayscale"
              />
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="absolute z-20 inset-0 flex flex-col justify-center items-start px-6 md:px-16 py-12 bg-black/30 text-white">
          <h2 className="font-bold text-white italic mb-4 leading-tight">
            <span className="block text-8xl font-normal">Looks</span>
            <span className="block text-8xl font-normal">we love!</span>
          </h2>
          <p className="text-sm md:text-base max-w-md mb-6">
            Wear it now and wear it again.
            <br />A few tweaks here and there can really make a difference!
          </p>
          <button className="bg-white text-black px-6 py-3 text-sm font-semibold uppercase hover:bg-gray-100 transition">
            Shop the Collection
          </button>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div
        className="w-full md:w-1/2 relative bg-cover bg-center flex items-center justify-center   "
        style={{ backgroundImage: `url(${bgRightImg}) ` }}
      >
        <div className="sp-content w-full h-full relative text-white text-center">
          <div className="sp-globe"></div>

          <div className="sp-content font-bold text-5xl tracking-wider">
            <h2 className="frame-1">
              <span>AWESOME</span>
            </h2>
            <h2 className="frame-2">
              <span>REGULAR</span>
              <span className="text-pink-500">,WOMEN T-SHIRTS</span>
            </h2>
            <h2 className="frame-3">
              <span>STEP INTO</span>
              <span className="text-red-500">,STYLE</span>
            </h2>
            <h2 className="frame-4">
              <span className="text-pink-500">STEP INTO,</span>THE.
            </h2>
            <h2 className="frame-5 tracking-widest">
              <span>VITI-</span>
              <span className="">VERSE</span>
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegularHero;
