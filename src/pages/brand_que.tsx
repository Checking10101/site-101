import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createClient } from "@supabase/supabase-js";
import { ArrowRight, CheckCircle, XCircle } from "lucide-react";

// 🔑 Replace with your Supabase credentials
const supabase = createClient(
  "https://YOUR_PROJECT_ID.supabase.co", // Supabase URL
  "YOUR_SUPABASE_ANON_KEY" // Supabase anon key
);

const Questionnaire_brand: React.FC = () => {
  const questions = [
    { label: "What's your Brand name?", field: "name", type: "text" },
    { label: "What's your email address?", field: "email", type: "email" },
  
    { label: "What’s your campaign goal?", field: "goal", type: "text" },
    { label: "Who is your target audience?", field: "audience", type: "text" },


  ];

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateInput = () => {
    const currentQ = questions[step];
    const value = answers[currentQ.field]?.trim();

    if (!value) {
      return `${currentQ.label} is required.`;
    }
    if (currentQ.type === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return "Hmm... that email doesn't look right";
      }
    }
    return null;
  };

  const handleNext = async () => {
    const validationError = validateInput();
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);

    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      // Save to Supabase
      const { error: dbError } = await supabase
        .from("questionnaire_responses")
        .insert([answers]);

      if (dbError) {
        console.error(dbError);
        setError("Something went wrong. Please contact via email.");
      } else {
        setSubmitted(true);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAnswers({ ...answers, [questions[step].field]: e.target.value });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-red-900 to-black text-red-500 px-6">
      <div className="w-full max-w-3xl text-center">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-lg text-red-400 mb-6 font-semibold">
                {step + 1} / {questions.length}
              </p>
              <h2 className="text-4xl md:text-5xl font-bold mb-10 text-red-500">
                {questions[step].label}
              </h2>

              <input
                type={questions[step].type}
                value={answers[questions[step].field] || ""}
                onChange={handleChange}
                placeholder="Type your answer here..."
                className="w-full text-center text-2xl px-6 py-6 bg-black text-red-500 border-2 border-red-600 rounded-2xl font-semibold focus:outline-none focus:ring-4 focus:ring-red-500"
                required
              />

              {error && (
                <div className="mt-6 flex items-center justify-center text-red-400 font-semibold text-lg">
                  <XCircle className="mr-2" size={24} /> {error}
                </div>
              )}

              <button
                onClick={handleNext}
                className="mt-10 px-12 py-6 bg-red-600 text-black rounded-full font-bold text-2xl hover:bg-red-500 transition flex items-center justify-center mx-auto"
              >
                {step === questions.length - 1 ? "Submit" : "OK"}
                <ArrowRight className="ml-3" size={28} />
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <CheckCircle className="mx-auto mb-6 text-red-500" size={80} />
              <h2 className="text-4xl font-bold text-red-500 mb-4">
                Thank you!
              </h2>
              <p className="text-xl text-red-300">
                Your responses have been saved. Our team will contact you soon.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Questionnaire_brand;
