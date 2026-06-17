import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coffee, Sparkles, Heart, Star, RefreshCcw, ArrowRight } from 'lucide-react';

const questions = [
  {
    id: 1,
    question: "Apa rasa dominan yang kamu cari hari ini?",
    options: [
      { text: "Manis Lokal (Aren)", value: "aren", icon: <Star className="w-6 h-6 mb-3 text-accent" /> },
      { text: "Lembut & Harum", value: "vanilla", icon: <Sparkles className="w-6 h-6 mb-3 text-accent" /> },
      { text: "Kaya & Gurih", value: "butterscotch", icon: <Heart className="w-6 h-6 mb-3 text-accent" /> },
      { text: "Manis Karamel", value: "caramel", icon: <Coffee className="w-6 h-6 mb-3 text-accent" /> },
    ]
  },
  {
    id: 2,
    question: "Seberapa creamy kopi yang kamu inginkan?",
    options: [
      { text: "Biasa / Ringan", value: "light", icon: <Coffee className="w-6 h-6 mb-3 text-accent" /> },
      { text: "Sangat Creamy", value: "creamy", icon: <Sparkles className="w-6 h-6 mb-3 text-accent" /> },
    ]
  }
];

const matchResults = {
  "aren-light": { name: "Beri Kopi", desc: "Kopi susu gula aren yang autentik dan pas.", price: "19.000" },
  "aren-creamy": { name: "Coffe Creamy", desc: "Sensasi creamy maksimal dengan sentuhan manis.", price: "22.000" },
  "vanilla-light": { name: "Beri Inspirasi", desc: "Es kopi susu vanilla yang menenangkan jiwa.", price: "22.000" },
  "vanilla-creamy": { name: "Beri Inspirasi", desc: "Es kopi susu vanilla yang super lembut.", price: "22.000" },
  "butterscotch-light": { name: "Beri Hati", desc: "Kopi susu butterscotch yang kaya rasa dan bermakna.", price: "23.500" },
  "butterscotch-creamy": { name: "Beri Hati", desc: "Kelembutan butterscotch yang ekstra gurih.", price: "23.500" },
  "caramel-light": { name: "Beri Caramel Macchiato", desc: "Kombinasi klasik kopi dan manisnya karamel.", price: "19.000" },
  "caramel-creamy": { name: "Beri Kehormatan", desc: "Kopi susu caramel spesial untuk menghargai harimu.", price: "21.000" },
};

const CoffeeMatchmaker = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isFinished, setIsFinished] = useState(false);

  const handleSelect = (questionId, value) => {
    const newAnswers = { ...answers, [questionId]: value };
    setAnswers(newAnswers);

    if (currentStep < questions.length - 1) {
      setTimeout(() => setCurrentStep(currentStep + 1), 400);
    } else {
      setTimeout(() => setIsFinished(true), 400);
    }
  };

  const resetMatchmaker = () => {
    setCurrentStep(0);
    setAnswers({});
    setIsFinished(false);
  };

  const getResult = () => {
    const key = `${answers[1]}-${answers[2]}`;
    return matchResults[key] || matchResults["aren-light"];
  };

  return (
    <section className="py-24 bg-background dark:bg-black text-text dark:text-white relative overflow-hidden transition-colors duration-500" id="matchmaker">
      {/* Decorative background elements */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold font-syne mb-4 tracking-tight">
              Coffee <span className="text-accent italic">Matchmaker</span>
            </h2>
            <p className="text-lg text-text-light dark:text-gray-400 max-w-2xl mx-auto">
              Bingung mau pesan apa? Ikuti kuis singkat ini untuk menemukan kopi spesial Beri Kopi yang paling cocok dengan seleramu hari ini.
            </p>
          </motion.div>
        </div>

        <div className="bg-surface dark:bg-gray-900/50 backdrop-blur-md border border-gray-200 dark:border-gray-800 rounded-3xl p-8 md:p-12 shadow-xl min-h-[400px] flex flex-col justify-center relative transition-colors duration-500">
          
          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={`step-${currentStep}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                <div className="flex justify-between items-center mb-8">
                  <span className="text-sm font-semibold tracking-wider text-accent uppercase">
                    Pertanyaan {currentStep + 1} / {questions.length}
                  </span>
                  <div className="flex gap-1">
                    {questions.map((_, idx) => (
                      <div 
                        key={idx} 
                        className={`h-2 rounded-full transition-all duration-300 ${idx === currentStep ? 'w-8 bg-accent' : 'w-2 bg-gray-300 dark:bg-gray-700'}`} 
                      />
                    ))}
                  </div>
                </div>

                <h3 className="text-2xl md:text-3xl font-bold font-syne mb-8 text-center">
                  {questions[currentStep].question}
                </h3>

                <div className="grid grid-cols-2 gap-4 md:gap-6">
                  {questions[currentStep].options.map((option) => (
                    <motion.button
                      key={option.value}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelect(questions[currentStep].id, option.value)}
                      className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all duration-300
                        ${answers[questions[currentStep].id] === option.value 
                          ? 'border-accent bg-accent/10 dark:bg-accent/20' 
                          : 'border-gray-200 dark:border-gray-800 hover:border-accent/50 hover:bg-gray-50 dark:hover:bg-gray-800/50 bg-white dark:bg-gray-900'}
                      `}
                    >
                      {option.icon}
                      <span className="font-semibold text-lg">{option.text}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", duration: 0.6 }}
                className="text-center w-full"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-accent/20 text-accent rounded-full mb-6">
                  <Sparkles className="w-10 h-10" />
                </div>
                <h3 className="text-xl md:text-2xl font-medium text-text-light dark:text-gray-400 mb-2">
                  Match kamu hari ini adalah...
                </h3>
                <h4 className="text-4xl md:text-5xl font-extrabold font-syne mb-4 text-accent">
                  {getResult().name}
                </h4>
                <p className="text-xl mb-8 max-w-lg mx-auto">
                  {getResult().desc}
                </p>
                <div className="text-2xl font-bold mb-8">
                  Rp {getResult().price}
                </div>

                <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
                  <button className="px-8 py-4 bg-accent hover:bg-accent-dark text-white rounded-full font-bold transition-colors flex items-center gap-2 group">
                    Pesan Sekarang
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={resetMatchmaker}
                    className="px-8 py-4 bg-transparent border-2 border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 rounded-full font-bold transition-colors flex items-center gap-2"
                  >
                    <RefreshCcw className="w-5 h-5" />
                    Coba Lagi
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default CoffeeMatchmaker;
