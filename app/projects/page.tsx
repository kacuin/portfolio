import { getProjects } from '@/lib/strapi';
import Image from 'next/image';
import Link from 'next/link';

export default async function Projects() {
  const projects = await getProjects();

  return (
    <div className="min-h-screen bg-gray-900 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">My Projects</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="bg-gray-800 p-6 rounded-lg">
              {project.attributes.image?.data && (
                <Image
                  src={`${process.env.NEXT_PUBLIC_STRAPI_API_URL}${project.attributes.image.data.attributes.url}`}
                  alt={project.attributes.title}
                  width={400}
                  height={250}
                  className="w-full h-48 object-cover rounded mb-4"
                />
              )}
              <h2 className="text-2xl font-semibold mb-3">{project.attributes.title}</h2>
              <p className="text-gray-300 mb-4">{project.attributes.description}</p>
              <div className="flex justify-between text-sm text-gray-400">
                <span>Tech: {project.attributes.techStack}</span>
                <span>{new Date(project.attributes.dateCompleted).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
        {projects.length === 0 && (
          <p className="text-center text-gray-400">No projects yet—check back soon!</p>
        )}
      </div>
    </div>
  );
}