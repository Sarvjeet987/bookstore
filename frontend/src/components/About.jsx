import React from 'react'

const About = () => {
  return (
    <>
      <div className="min-h-screen bg-[#0f172a] flex justify-center items-center px-4">
        <div className="w-full max-w-4xl bg-[#020617] border border-gray-700 rounded-lg p-6 md:p-10 shadow-lg
                        animate-fadeInUp">

          {/* Heading */}
          <h1 className="text-2xl md:text-4xl font-bold text-white text-center">
            About Book<span className="text-pink-500">Store</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 text-center text-gray-400 animate-fadeIn">
            Learn something new every day with us 📚
          </p>

          {/* Content */}
          <div className="mt-8 space-y-6 text-gray-300 leading-relaxed">
            <p className="animate-slideLeft">
              BookStore is a modern online learning platform designed for
              students, developers, and knowledge seekers. We focus on
              delivering high-quality educational content in an easy and
              engaging way.
            </p>

            <p className="animate-slideRight">
              Our platform offers free and premium courses, well-structured
              learning paths, and carefully curated books to help you build
              real-world skills.
            </p>

            <p className="animate-fadeInUp">
              Whether you are a beginner or an advanced learner, BookStore is
              your trusted companion in the journey of continuous learning.
            </p>
          </div>

          {/* Cards */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#020617] border border-gray-700 rounded-md p-4 text-center
                            hover:scale-105 transition duration-300">
              <h3 className="text-white font-semibold">📚 Quality Content</h3>
              <p className="text-sm text-gray-400 mt-2">
                Carefully curated books and courses.
              </p>
            </div>

            <div className="bg-[#020617] border border-gray-700 rounded-md p-4 text-center
                            hover:scale-105 transition duration-300">
              <h3 className="text-white font-semibold">🚀 Skill Growth</h3>
              <p className="text-sm text-gray-400 mt-2">
                Industry-ready learning paths.
              </p>
            </div>

            <div className="bg-[#020617] border border-gray-700 rounded-md p-4 text-center
                            hover:scale-105 transition duration-300">
              <h3 className="text-white font-semibold">🌍 For Everyone</h3>
              <p className="text-sm text-gray-400 mt-2">
                Beginner to advanced friendly.
              </p>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default About




