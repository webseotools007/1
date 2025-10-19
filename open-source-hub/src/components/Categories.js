import React from 'react';

const CategoryCard = ({ category }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 flex items-center space-x-4 hover:shadow-xl transition-shadow duration-300 cursor-pointer">
      <div className="text-4xl">{category.icon}</div>
      <div>
        <h3 className="text-xl font-bold text-gray-800">{category.name}</h3>
        <p className="text-gray-600">{category.description}</p>
      </div>
    </div>
  );
};

const Categories = () => {
  const categories = [
    { name: 'AI & Machine Learning', description: 'Tools for building intelligent systems.', icon: '🤖' },
    { name: 'Developer Tools', description: 'Tools to make your life easier.', icon: '🛠️' },
    { name: 'Web Frameworks', description: 'Libraries for building web apps.', icon: '🌐' },
    // Add more categories here
  ];

  return (
    <section className="bg-gray-50 py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Browse by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map(category => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
