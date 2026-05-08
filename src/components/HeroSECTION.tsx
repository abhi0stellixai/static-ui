import React from "react"

function HeroSECTION() {
  return (
    <>
      <div className="w-full">
        <div className="border-b border-gray-200 px-8 md:px-12 lg:px-16 py-8">
          <div className="bg-blue-100 w-fit px-4 py-2 rounded-lg text-blue-700 text-sm font-medium">
            <span className="font-bold pr-2">Forum Now Live</span>
            <span>
              Join discussions, share insights, and explore how others are
              building with Dify. →
            </span>
          </div>
        </div>

        <div className="px-8 md:px-12 lg:px-16 py-20 flex flex-col justify-center min-h-[calc(100vh-200px)]">
          <h1 className="text-5xl md:text-6xl lg:text-7xl leading-tight font-bold text-gray-900 mb-12">
            Build <span className="text-blue-600">Production-Ready</span>
            <br />
            Agentic Workflow
          </h1>

          <div className="flex items-center gap-2 text-gray-700 mb-12">
            <span className="text-blue-600 text-xl">●</span>
            <span className="text-gray-700">
              <span className="font-bold text-gray-900">140.5k</span> stars on{" "}
              <span className="font-bold text-blue-600">GitHub</span>
            </span>
          </div>

          <p className="text-gray-600 text-lg max-w-3xl mb-12">
            Dify offers everything you need — agentic workflows, RAG pipelines,
            integrations, and observability — all in one place, putting AI power
            into your hands.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-10 py-4 text-lg rounded-lg flex items-center gap-3 w-fit transition shadow-lg hover:shadow-xl">
            Get Started
            <span>→</span>
          </button>
        </div>
      </div>
    </>
  )
}

export default HeroSECTION
