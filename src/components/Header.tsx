import React from "react"

function Header() {
  return (
    <>
      <div className="flex w-full h-16 border-b border-gray-200 bg-white sticky top-0 z-40">
        <div className="flex items-center justify-between w-full px-8 max-w-7xl mx-auto">
          {/* Logo and Menu */}
          <div className="flex items-center gap-12">
            <div className="font-bold text-2xl">
              D<span className="text-blue-600">if</span>y
            </div>
            <ul className="flex items-center gap-8 text-gray-600 font-medium text-sm">
              <li className="hover:text-gray-900 cursor-pointer">
                Marketplace
              </li>
              <li className="hover:text-gray-900 cursor-pointer flex items-center gap-1">
                Solutions
                <span className="text-xs">▼</span>
              </li>
              <li className="">Pricing</li>
              <li className="">Docs</li>
              <li className="">Blog</li>
              <li className=" flex items-center gap-1">
                Community
                <span className="text-xs">▼</span>
              </li>
            </ul>
          </div>

          <div className="flex items-stretch gap-4 h-full">
            <div className="flex items-center gap-2 text-gray-600 font-medium text-sm">
              <span>140.5k</span>
            </div>
            <button className="bg-blue-600 h-full hover:bg-blue-700 text-white font-semibold px-8 flex items-center gap-2 transition text-base border-l border-gray-200">
              Get Started
              <span>→</span>
            </button>
            <div className="flex items-center gap-1 text-gray-600 text-sm">
              <span>🌐</span>
              <span>EN</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Header
