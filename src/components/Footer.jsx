export function Footer() {
  return (
    <footer className="bg-[#131921] text-white pt-20 pb-10">
      <div className=" `max-w-350` mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="text-3xl font-bold tracking-tighter">
            <span>a</span><span className="text-orange-400">mazon</span>
          </div>

          {/* Links Grid */}
          <nav className="grid grid-cols-2 sm:grid-cols-3 gap-x-16 gap-y-4">
            {["Amazon News", "Press Center", "Amazon.in", "Investor Resources", "Careers", "Facts"].map((item) => (
              <a key={item} href="#" className="text-sm text-gray-300 hover:text-orange-400 transition-colors">
                {item}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom Legal */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-gray-800 text-[12px] text-gray-500 gap-4">
          <p>© 1996–2026 Amazon.com, Inc. or its affiliates</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Notice</a>
            <a href="#" className="hover:text-white">Conditions of Use</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  )
}