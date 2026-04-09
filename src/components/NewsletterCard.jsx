import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function NewsletterCard() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!email || !email.includes("@")) {
      setError(true);
      return;
    }
    setError(false);
    setSubmitted(true);
  };

  return (
    <div className="bg-[#1a2535] text-white rounded-lg p-8 flex flex-col justify-center space-y-5 h-full">
      <h2 className="text-xl font-bold text-orange-400">Amazon India News</h2>
      <p className="text-gray-300 text-sm leading-relaxed">
        Sign up for the latest news, facts, analysis, and original stories about
        Amazon India delivered to you.
      </p>

      {submitted ? (
        <p className="text-green-400 font-semibold">
          ✓ Thank you for signing up!
        </p>
      ) : (
        <div className="space-y-2">
          {error && (
            <p className="text-red-400 text-xs">Please enter a valid email!</p>
          )}
          <div
            className={`flex items-center border-b-2 ${
              error ? "border-red-500" : "border-gray-500"
            } focus-within:border-white transition-colors`}
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(false);
              }}
              placeholder="Enter email"
              className="flex-1 bg-transparent text-white placeholder-gray-400 text-sm py-2 focus:outline-none"
            />
            <button
              onClick={handleSubmit}
              className="bg-white text-gray-900 rounded-full p-1.5 hover:bg-orange-400 hover:text-white transition-colors"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}

      <p className="text-xs text-gray-500">
        Protected by reCAPTCHA. The Google{" "}
        <span className="underline cursor-pointer text-gray-400">
          Privacy Policy
        </span>{" "}
        and{" "}
        <span className="underline cursor-pointer text-gray-400">
          Terms of Service
        </span>{" "}
        apply.
        <br />
        <span className="underline cursor-pointer text-gray-400">
          Privacy Policy
        </span>{" "}
        | Opt out anytime
      </p>
    </div>
  );
}