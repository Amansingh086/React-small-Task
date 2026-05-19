import React from 'react'

function Hero() {
  return (
    <section className="min-h-screen bg-green-500 flex items-center px-30 py-5">
        <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-10 items-center">
            <div>
                <p className="text-blue-600 font-bold uppercase tracking-widest mb-4 ">
                    Frontend developer
                </p>
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                    Build Modern<br/>
                    React website
                </h1>
                <p className="text-gray-600 text-lg font-bold mb-8">
                    I created responsive and modern web application using React js and tailwind css with clean ui and smooth user experienec
                </p>
                <div className="flex gap-4 flex-wrap">
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition">
                        Hire Me
                    </button>
                    <button className="border border-gray-400 hover:bg-gray-200 px-6 py-3  rounded-lg font-medium transition">
                        View Project
                    </button>
                </div>
            </div>
            <div className="flex justify-center">
                <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3" alt="Hero" className="w-full h-[350px] max-w-md rounded-2xl shadow-lg"/>
            </div>

        </div>

    </section>
  )
}

export default Hero