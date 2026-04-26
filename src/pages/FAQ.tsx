import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const FAQS = [
  {
    question: "What is your minimum order quantity (MOQ)?",
    answer: "We require a minimum of 10 pieces per design to ensure you get the best pricing and premium production quality. Need sample sizing? Let's chat on Messenger!"
  },
  {
    question: "How long does production take?",
    answer: "Standard turnaround is 10 to 14 working days after design approval and downpayment. Good things take time, but we guarantee it's worth the wait."
  },
  {
    question: "Is the design mockup really free?",
    answer: "100% Yes. Once you commit to an order of 10+ pieces and provide your pegs, our artists will design a premium digital 3D mockup for your approval. No hidden design fees."
  },
  {
    question: "How do I pay?",
    answer: "We make it easy. We accept GCash, Maya, BDO, BPI, and major bank transfers. We require a 50% downpayment to start production, and the remaining 50% before shipping."
  },
  {
    question: "Do you ship nationwide?",
    answer: "Yes! Luzon, Visayas, Mindanao—we got you. We use trusted couriers (LBC, J&T, AP Cargo) to ensure your gear arrives safe and fast. Shipping fees are calculated upon checkout/final billing."
  },
  {
    question: "Do you offer physical samples?",
    answer: "Given the custom nature of our products, we offer physical sizing samples for bulk orders (50+ pcs) upon request. For smaller batches, we provide detailed sizing charts to ensure the perfect fit."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-true-black min-h-screen pt-12 pb-24 px-4 font-sans text-white">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="inline-block px-3 py-1 bg-volt-yellow text-true-black text-[10px] font-black uppercase tracking-[0.2em] mb-4">You Got Questions</div>
          <h1 className="text-[60px] md:text-[100px] font-heading leading-[0.85] uppercase tracking-tight mb-6">Need <br/><span className="text-volt-yellow">Answers?</span></h1>
          <p className="text-gray-400 text-lg">
            Everything you need to know before we start cooking your order.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4 mb-20">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx} 
                className={`border rounded-lg transition-colors duration-300 ${isOpen ? 'border-volt-yellow/50 bg-deep-gunmetal' : 'border-white/10 bg-transparent hover:border-white/30'}`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center p-6 text-left"
                >
                  <span className="font-heading text-xl md:text-2xl tracking-wide uppercase">{faq.question}</span>
                  <ChevronDown 
                    className={`w-6 h-6 text-volt-yellow transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} 
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-gray-300 font-sans leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* Support Section */}
        <div className="bg-deep-gunmetal p-8 md:p-12 rounded-xl text-center border border-white/10">
           <h3 className="font-heading text-3xl uppercase tracking-wide mb-4">Can't find your answer?</h3>
           <p className="text-gray-400 mb-8 max-w-md mx-auto">Skip the reading and chat directly with our team. We're online and ready to help.</p>
           <a 
              href="https://m.me/ZapplottClothing" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-true-black font-heading text-xl px-8 py-4 rounded-sm hover:-translate-y-1 transition-transform"
            >
              CHAT WITH SUPPORT <MessageCircle className="w-5 h-5" />
            </a>
        </div>

      </div>
    </div>
  );
}
