import React from 'react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-r from-blue-50 to-purple-50 py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Discover Your Next Favorite Open-Source Project</h1>
        <p className="text-lg text-gray-600 mb-8">Search open-source projects, tools, and libraries.</p>

        <div className="flex justify-center">
          <div className="relative w-full max-w-2xl">
            <input
              type="text"
              placeholder="Search open-source projects..."
              className="w-full px-6 py-4 text-lg text-gray-700 bg-white border-2 border-gray-200 rounded-full focus:outline-none focus:border-blue-500"
            />
            <button className="absolute right-0 top-0 mt-3 mr-4">
              <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </button>
          </div>
        </div>

        <div className="flex justify-center space-x-4 mt-6">
          <button className="bg-white text-gray-800 px-4 py-2 rounded-full border border-gray-200 hover:bg-gray-100">All</button>
          <button className="bg-white text-gray-800 px-4 py-2 rounded-full border border-gray-200 hover:bg-gray-100">Popular</button>
          <button className="bg-white text-gray-800 px-4 py-2 rounded-full border border-gray-200 hover:bg-gray-100">New</button>
          <button className="bg-white text-gray-800 px-4 py-2 rounded-full border border-gray-200 hover:bg-gray-100">Active</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
