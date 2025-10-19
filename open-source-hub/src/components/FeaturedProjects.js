import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className="p-6">
        <div className="flex items-center space-x-4">
          <img src={project.logo} alt={`${project.name} logo`} className="w-16 h-16" />
          <div>
            <h3 className="text-xl font-bold text-gray-800">{project.name}</h3>
            <p className="text-gray-600">{project.description}</p>
          </div>
        </div>
        <div className="mt-4 flex space-x-2">
          {project.tags.map(tag => (
            <span key={tag} className="bg-gray-200 text-gray-800 text-sm px-2 py-1 rounded-full">{tag}</span>
          ))}
        </div>
        <div className="mt-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-gray-600">{project.stars} stars</span>
            <span className="text-gray-600">{project.license}</span>
          </div>
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
            View Repo
          </a>
        </div>
      </div>
    </div>
  );
};

const FeaturedProjects = () => {
  const projects = [
    {
      name: 'Project 1',
      description: 'A short description of the project.',
      logo: 'https://via.placeholder.com/150',
      tags: ['AI', 'Web'],
      stars: '1.2k',
      license: 'MIT',
      repo: '#',
    },
    // Add more projects here
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Featured Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(project => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
