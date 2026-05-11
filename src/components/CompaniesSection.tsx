import React from "react"

function CompaniesSection() {
  const companies = [
    "ThermoFisher Scientific",
    "Panasonic",
    "GLENCORE",
    "阿里.com",
    "NTT",
    "RICOH",
  ]

  return (
    <div className="w-full border-t border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between h-24">
        {companies.map((company, index) => (
          <React.Fragment key={index}>
            <div className="text-gray-400 font-medium text-sm hover:text-gray-600 transition cursor-pointer flex-1 text-center">
              {company}
            </div>
            {index < companies.length - 1 && (
              <div className="w-px h-full bg-gray-200"></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export default CompaniesSection
