import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaTelegramPlane, FaReddit } from "react-icons/fa";
import { CiYoutube } from "react-icons/ci";
import { IoIosArrowRoundForward } from "react-icons/io";
// import logo from '../assets/logo.svg';
// import logo2 from '../assets/logo.png';
import logo3 from "../assets/Xlogo.png"
// import { Link } from "react-router-dom";
const Footer = () => {
    return (
        <footer className="pt-12 p-5 font1 ">
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-9 ">
                <div>
                    <div className="flex items-center gap-2 mb-3">
                        <img src={logo3} alt="RX Coin" className="h-10" />
                    </div>
                    <p className="text-sm  text-gray-400 mb-4">Xio coin believes in instrumenting and prospecting the world of Web 3.0 so that we can prosper in this Digital Universe. In this Web 3.0 era, Mr Mint is leading the charge, guiding the people towards a decentralized future where possibilities are truly limitless.</p>
                    <p className="flex gap-2 h-7">Tech Partner: <img src={logo3} alt="" /></p>

                </div>

                <div >
                    {/* <h3 className="text-sm font-semibold mb-2">Get in touch</h3>
                    <p className="text-gray-400 text-sm">+44 7628562</p>
                    <p className="text-gray-400 text-sm">rx@gmail.com</p> */}
                    <ul className="space-x-2">
                        <h1 className="text-2xl font-semibold">XIOCOIN</h1>
                        <li className="mt-3">Buy Token</li>
                        <li>Wallet</li>
                        <li>Staking</li>
                    </ul>
                </div>

                <div>
                    <ul className="space-x-2">
                        <h1 className="text-2xl font-semibold"> Support</h1>
                        <li className="mt-3"> Terms of Use</li>
                        <li> Privacy Policy</li>
                        <li> Cookie Policy</li>
                    </ul>

                </div>

                <div>

                    <h1 className="text-2xl font-semibold">Resources</h1>
                    <h3 className=" font-semibold mb-2 mt-2 px-2">Contact Us</h3>
                    <h3 className="font-semibold px-2">Blog</h3>
                    <p className="text-gray-400 text-sm mb-4 px-2">Sign up to receive the latest news about RX platform</p>
                    <div className="relative ">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-transparent border-b border-gray-600 text-sm px-2 text-white w-full pr-10 py-1 focus:outline-none"
                        />
                        <button className="absolute flex right-0 top-1 text-purple-500 hover:text-white transition-all ">
                            Submit <IoIosArrowRoundForward size={24} />
                        </button>
                    </div>

                    <div className="flex flex-wrap justify-center gap-4 text-xl mt-10 text-gray-400 ">
                        <FaFacebookF className="text-white p-3 w-10 h-10 rounded-full bg-[linear-gradient(to_right,_#27B9DE,_#D426F6)]" />
                        <CiYoutube className="text-white p-3 w-10 h-10 rounded-full bg-[linear-gradient(to_right,_#27B9DE,_#D426F6)]" />
                        <FaTwitter className="text-white p-3 w-10 h-10 rounded-full bg-[linear-gradient(to_right,_#27B9DE,_#D426F6)]" />
                        <FaInstagram className="text-white p-3 w-10 h-10 rounded-full bg-[linear-gradient(to_right,_#27B9DE,_#D426F6)]" />
                        <FaLinkedinIn className="text-white p-3 w-10 h-10 rounded-full bg-[linear-gradient(to_right,_#27B9DE,_#D426F6)]" />
                        <FaTelegramPlane className="text-white p-3 w-10 h-10 rounded-full bg-[linear-gradient(to_right,_#27B9DE,_#D426F6)]" />
                        <FaReddit className="text-white p-3 w-10 h-10 rounded-full bg-[linear-gradient(to_right,_#27B9DE,_#D426F6)]" />
                    </div>

                </div>

            </div>

            <p
                onClick={() => {
                    window.location.href = "https://xiocoin.io/";
                }}
                className="cursor-pointer flex items-center justify-center mt-5"
            >
                Copyright © 2025  Xiocoin
            </p>
        </footer>
    );
};

export default Footer;
