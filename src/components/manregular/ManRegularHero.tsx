import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
// @ts-ignore
import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import image2 from "../../assets/images/img10.webp";
import leftImg from "../../assets/images/img12.webp"; // Black & white image
import image3 from "../../assets/images/img8.webp";
import image1 from "../../assets/images/img9.webp";

// example images array
const images = [image1, image2, image3];

const ManRegularHero = () => {
  return (
    <section className="w-full flex flex-col md:flex-row overflow-hidden">
      <div className="fixed top-140 left-6 z-50 -translate-y-1/2">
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
      {/* --- Fixed Social Icons --- */}
      <div className="fixed top-1/2 right-6 z-50 -translate-y-1/2 flex flex-col gap-4">
        <a
          href="https://www.facebook.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-black bg-white p-2 rounded-full shadow hover:text-blue-600 transition-all duration-300"
        >
          <FaFacebookF size={20} />
        </a>
        <a
          href="https://www.twitter.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-black bg-white p-2 rounded-full shadow hover:text-sky-500 transition-all duration-300"
        >
          <FaTwitter size={20} />
        </a>
        <a
          href="https://www.instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-black bg-white p-2 rounded-full shadow hover:text-pink-500 transition-all duration-300"
        >
          <FaInstagram size={20} />
        </a>
      </div>
      {/* Left Image with overlay text */}
      <div className="w-full md:w-1/2 relative">
        <img
          src={leftImg}
          alt="Looks we love"
          className="w-full h-full object-cover grayscale"
        />

        <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-16 py-12 bg-black/30 text-white">
          <h2 className=" font-bold text-black italic mb-4 leading-tight">
            <span className="block text-8xl  font-normal">Looks</span>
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

      {/* Right Image */}
      <div className="relative w-full md:w-1/2 h-full bg-black">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          navigation
          pagination={{ clickable: true }}
          className="w-full h-full"
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <img
                src={img}
                alt={`Product ${index + 1}`}
                className="w-full h-full object-cover opacity-80"
              />
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Overlay text */}
        <div className="absolute z-20 top-180 left-15  text-white  text-6xl font-bold py-2 rounded">
          Regular Man T-shirt
        </div>
      </div>
    </section>
  );
};

export default ManRegularHero;
