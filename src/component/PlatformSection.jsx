import React from 'react';

const PlatformSection = () => {
    return (
        <section className="font1 px-6 md:px-20  ">
            <div className="">
                <div className="flex items-center gap-4 mb-4 text-sm ">
                    <span className="font-semibold">01</span>
                    <div className="h-px w-10 bg-gray-600" />
                    <span>Platform</span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold sm:leading-snug ">
                    The Cryptox <br /> Decentralized Network
                </h2>

                <p className="text-gray-300 mt-6 leading-tight">
                    The release of our token is based on the Ethereum platform, ensuring it meets all modern blockchain
                    standards for security, transparency, and functionality. By leveraging Ethereum’s robust infrastructure,
                    our token offers seamless compatibility and high performance. Once launched, the token will be available
                    for trading on multiple cryptocurrency exchanges, providing investors with easy access and liquidity.
                </p>

                <p className="text-gray-300 mt-4 leading-tight">
                    Thanks to its adherence to the latest Ethereum standards, our token can be effortlessly integrated into
                    a wide range of third-party services, wallets, and decentralized applications (dApps). This flexibility
                    not only broadens its use cases but also enhances its appeal to businesses and developers seeking secure,
                    scalable blockchain solutions. Our commitment to quality and innovation ensures that the token will play
                    a vital role in the evolving digital economy.
                </p>
            </div>
        </section>
    );
};

export default PlatformSection;
