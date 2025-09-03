import { Link } from "react-router-dom";
import bg2 from "../../assets/images/man.jpg";
import bg1 from "../../assets/images/women.jpg";

const HomePageHero = () => {
  return (
    <div className="relative w-screen h-auto overflow-hidden">
      <div className="fixed top-148 right-6 z-50 -translate-y-1/2">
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

      {/* Main Hero Section */}
      <div className="flex w-full relative">
        <Link to="/women" className="w-1/2 relative block">
          <img
            src={bg1}
            alt="Woman"
            className="w-full h-[820px] object-cover"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white translate-y-[30%]">
            <h2 className="text-5xl heading-regular font-bold mb-4">WOMEN</h2>
            <button className="bg-black text-white px-8 py-4 font-semibold border rounded-2xl transition transform duration-300 ease-in-out hover:scale-105 hover:bg-gray-200 hover:text-black hover:border-white">
              Shop Now
            </button>
          </div>
        </Link>

        <Link to="/man" className="w-1/2 relative block">
          <img src={bg2} alt="Man" className="w-full h-[820px] object-cover" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white translate-y-[30%]">
            <h2 className="text-5xl font-extrabold heading-regular mb-4">
              MAN
            </h2>
            <button className="bg-black text-white font-semibold border px-8 py-4 rounded-2xl transition transform duration-300 ease-in-out hover:scale-105 hover:bg-gray-200 hover:text-black hover:border-white">
              Shop Now
            </button>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default HomePageHero;
