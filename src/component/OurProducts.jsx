import React from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { GoArrowDownRight } from 'react-icons/go';
import img1 from '../assets/img1.png';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';
import img4 from '../assets/img4.png';

const products = [
    {
        title: 'Demo',
        image: img1,
        label: 'Explore Now',
        shadow: 'shadow-[0px_0px_50px_#1B4391]',
    },
    {
        title: 'OPENTRI',
        image: img2,
        label: 'Explore Now',
        shadow: 'shadow-[0px_0px_50px_#0F2B79]',
    },
    {
        title: 'VIBRANT',
        image: img3,
        label: 'Explore Now',
        shadow: 'shadow-[0px_0px_50px_#431025]',
    },
    {
        title: 'LAUNCHR',
        image: img4,
        label: 'Explore Now',
        shadow: 'shadow-[0px_0px_50px_#7485EC]',
    },
];

const OurProducts = () => {
    return (
        <section className="px-4 md:px-10 font1">
            <div className="bg-black/40 rounded-2xl p-6 flex flex-col gap-16 ">
                <div>
                    <h2 className="sm:text-4xl text-3xl md:text-4xl  font-bold mb-4 flex items-end">
                        Our Products <span><GoArrowDownRight className='text-2xl text-[#9747FF]' /></span>
                    </h2>
                    <p className="text-gray-300 md:text-lg leading-tight">
                        At Mr Mint, we pride ourselves on crafting the finest quality products that enhance your everyday experiences. From refreshing mints to tantalizing gums, we've got something to satisfy every taste bud and freshen every breath. Here's a glimpse of our exquisite product line:
                    </p>
                </div>

                <div className='max-w-3xl mx-auto'>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
                        {products.map((product, index) => (
                            <div
                                key={index}
                                style={{ backgroundImage: `url(${product.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
                                className={`relative lg:w-[330px] sm:w-[300px] min-w-[280px] h-96 ${product.shadow} ${(index === 1 || index === 3) ? "md:mt-20" : "mt-0"} bg-[#1B1B3A] rounded-2xl overflow-hidden  group transition-all hover:scale-[1.02] duration-300 `}
                            >

                                <div className='flex flex-col justify-end h-full'>
                                    <div className='flex items-center justify-between p-4'>
                                        <div className=" ">
                                            <p className="text-sm text-white">{product.title}</p>
                                            <button className="mt-2 px-4 py-2 text-xs text-text_color border rounded-full font-medium">
                                                {product.label}
                                            </button>
                                        </div>
                                        <button className="bg-white w-10 h-8 flex items-center justify-center rounded-xl">
                                            <GoArrowDownRight className="text-[#0D0D2B] " />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className='flex items-center justify-center'>
                    <button className="bg-[#5E2FF4] text-white px-6 py-2  rounded-xl font-semibold  transition">
                        Explore More
                    </button>
                </div>
            </div>
        </section>
    );
};

export default OurProducts;
