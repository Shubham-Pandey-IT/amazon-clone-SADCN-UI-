import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)

  const handleSubmit = () => {
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError(true)
      return
    }
    setError(false)
    setSubmitted(true)
  }

  return (
    <div className="bg-[#232f3e] text-white py-20 px-6">
      <div className="max-w-2xl mx-auto text-center space-y-8">
        
        <div className="space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Amazon India News
          </h2>
          <p className="text-gray-300 text-base md:text-lg max-w-lg mx-auto leading-relaxed">
            Sign up for the latest news, facts, analysis, and original stories 
            about Amazon India delivered to you.
          </p>
        </div>

        {submitted ? (
          <div className="py-4 px-8 bg-green-500/10 border border-green-500/20 rounded-full inline-block">
            <p className="text-green-400 font-bold flex items-center gap-2">
              <span>✓</span> Thank you for signing up!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
              <Input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError(false)
                }}
                placeholder="Your email address"
                className="h-12 bg-white text-gray-900 border-none rounded-full px-6 focus-visible:ring-2 focus-visible:ring-orange-500"
              />
              <Button
                onClick={handleSubmit}
                className="h-12 px-8 bg-[#FF9900] hover:bg-[#e68a00] text-[#131921] font-bold rounded-full transition-all shrink-0"
              >
                Sign Up
              </Button>
            </div>
            {error && (
              <p className="text-red-400 text-sm font-medium animate-pulse">
                Please enter a valid email address.
              </p>
            )}
          </div>
        )}

        {/* Legal Disclaimer */}
        <div className="pt-4 text-[11px] text-gray-400 uppercase tracking-widest leading-loose">
          Protected by reCAPTCHA.{" "}
          <a href="#" className="text-white hover:text-orange-400 transition-colors underline-offset-4 underline">
            Privacy Policy
          </a>{" "}
          <span className="mx-2 opacity-30">|</span> Opt out anytime
        </div>
      </div>
    </div>
  )
}