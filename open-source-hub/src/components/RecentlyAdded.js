import React from 'react';

const RecentlyAdded = () => {
  const projects = [
    { name: 'Project A', description: 'A new project.', date: '2024-10-25', tags: ['Web', 'Docs'] },
    { name: 'Project B', description: 'Another new project.', date: '2024-10-24', tags: ['AI', 'API'] },
    // Add more projects here
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Recently Added</h2>
        <div className="space-y-4">
          {projects.map(project => (
            <div key={project.name} className="bg-white rounded-2xl shadow-md p-6 flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{project.name}</h3>
                <p className="text-gray-600">{project.description}</p>
              </div>
              <div className="text-right">
                <div className="text-gray-500">{project.date}</div>
                <div className="flex space-x-2 mt-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="bg-gray-200 text-gray-800 text-sm px-2 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RecentlyAdded;
