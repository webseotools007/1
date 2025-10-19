import React from 'react';

const Contribute = () => {
  return (
    <section className="bg-blue-500 text-white py-20">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Have an open-source project?</h2>
        <p className="text-lg mb-8">Share it with the community.</p>
        <button className="bg-white text-blue-500 px-6 py-3 rounded-full font-bold hover:bg-gray-100">
          Submit Your Project
        </button>
      </div>
    </section>
  );
};

export default Contribute;
