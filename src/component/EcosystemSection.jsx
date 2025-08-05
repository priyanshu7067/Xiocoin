import React from 'react';
import { FaNetworkWired, FaExchangeAlt, FaUsers, FaChartLine, FaHandshake, FaCogs } from 'react-icons/fa';

const ecosystemData = [
    {
        icon: <FaNetworkWired size={28} />,
        title: 'Reshaping Diverse Industries through Web3 Evolution',
        number: '01',
    },
    {
        icon: <FaExchangeAlt size={28} />,
        title: 'Listed on Top CEX & DEX',
        number: '02',
    },
    {
        icon: <FaUsers size={28} />,
        title: 'Fastest Growing World Wide Community',
        number: '03',
    },
    {
        icon: <FaChartLine size={28} />,
        title: 'Backed by Industries Top Leaders',
        number: '04',
    },
    {
        icon: <FaHandshake size={28} />,
        title: 'Unparalleled Growth with Trusted Investors',
        number: '05',
    },
    {
        icon: <FaCogs size={28} />,
        title: 'Driven by expert tech crew',
        number: '06',
    },
];

const EcosystemSection = () => {
    return (
        <section className="font2 py-16 px-4">
            <div className="max-w-6xl mx-auto text-center">
                <h2 className="text-3xl md:text-4xl font-bold">Ecosystem</h2>
                <p className="text-gray-300 mt-4 max-w-3xl mx-auto">
                    The ecosystem of Mr Mint revolves around creating a seamless and efficient marketplace for digital assets,
                    particularly focusing on non-fungible tokens (NFTs). Here's a breakdown of its components:
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-12 min-h-32">
                    {ecosystemData.map((item, idx) => (
                        <div
                            key={idx}
                            className="bg-gradient-to-b from-[#14171F] via-[#222630] to-[#000000] relative rounded-xl p-6 shadow-lg text-center flex items-center justify-center flex-col hover:scale-105 transition-transform duration-300"
                        >
                            <div className="bg-gradient-to-b from-[#790EE1] to-[#DE1890] mb-4 absolute -top-6 w-12 h-12 flex items-center justify-center rounded-full">{item.icon}</div>
                            <p className="text-sm font-normal my-6">{item.title}</p>
                            <div className="text-xl font-bold">{item.number}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EcosystemSection;
