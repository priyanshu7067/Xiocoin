import React, { useState } from "react";
import shadow1 from "../assets/shadow1.png";
import shadow2 from "../assets/shadow2.png";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  { question: "What is XIO coin ($XIOCOIN)?", answer: "XIOCOIN is a BSC token designed to make investing in crypto mining super simple, even without any knowledge or expensive equipment. We collaborate with strategic mining partners in Australia, the United Kingdom, Iceland, and India who utilize 100% hydroelectric and solar power for mining $BTC and other cryptocurrencies." },
  { question: "What is the Official Contract Address?", answer: "You can find the contract address on our official website or whitepaper." },
  { question: "Who are the people behind Mr Mint? Where can I read about the team?", answer: "Visit our team page to know more about the founders and developers." },
  { question: "Can I know more about the tokenomics of the $MRMINT token?", answer: "Detailed tokenomics are available in our whitepaper." },
  { question: "How do Mining Rewards Work?", answer: "Mining rewards are used to buy and burn $MRMINT tokens, increasing value and reducing supply." },
  { question: "Someone is messaging me about $MRMINT and asking for my keys, wallets, funds or seed phrase.", answer: "Never give anyone your Wallet Keys or insert them into any links on the internet. The $MRMINT team will never ask you for any of this information. Beware of scammers and anyone that seems suspicious. Always ask in the public chat and wait for a response from an official admin or team member if you are uncertain." },
  { question: "How do I purchase $MRMINT?", answer: "Use Metamask or Trust Wallet and follow the steps on our token purchase page." },
  { question: "I don't have a MetaMask Wallet. Can I still buy the Mr Mint token?", answer: "Yes. You can use other wallets like Trust Wallet as well." },
  { question: "How does the $MRMINT Wallet Interface work?", answer: "It’s user-friendly and supports viewing balances, staking, and rewards." },
  { question: "I have purchased $MRMINT but don't know how to stake? How does $MRMINT Staking work?", answer: "Follow the staking guide on our dashboard to earn rewards." },
  { question: "When can I withdraw my Staking Rewards?", answer: "Staking rewards can be withdrawn anytime unless locked in special pools." }
];

const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAnswer = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Split into two columns
  const mid = Math.ceil(faqs.length / 2);
  const leftColumn = faqs.slice(0, mid);
  const rightColumn = faqs.slice(mid);

  return (
    <section className="relative bg-[#050017] py-16 px-4 font1">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Frequently Asked Questions</h2>
        <p className="text-gray-400 text-xl mt-3">Below is a list of frequently asked questions and answers from partners.</p>
        <p className="text-gray-400 text-sm mt-2">Please check this FAQ before contacting us.</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {[leftColumn, rightColumn].map((column, colIdx) => (
          <div key={colIdx} className="space-y-4">
            {column.map((item, idx) => {
              const globalIndex = colIdx === 0 ? idx : idx + leftColumn.length;
              const isOpen = openIndex === globalIndex;
              return (
                <div
                  key={globalIndex}
                  className="border border-gray-700 rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleAnswer(globalIndex)}
                    className="w-full text-left px-4 py-3 bg-[#100029] text-white font-medium flex items-center justify-between hover:bg-[linear-gradient(to_right,_#27B9DE,_#D426F6)]"
                  >
                    <span>{item.question}</span>
                    {isOpen ? <FaChevronUp className="ml-4" /> : <FaChevronDown className="ml-4" />}
                  </button>
                  {isOpen && (
                    <div className="px-4 py-3 bg-[#0F0F1A] text-gray-300 text-sm ">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-1/2 h-full pointer-events-none">
        <img src={shadow2} className="w-full h-full" alt="" />
      </div>
      <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none">
        <img src={shadow1} className="w-full h-full" alt="" />
      </div>
    </section>
  );
};

export default FaqSection;
