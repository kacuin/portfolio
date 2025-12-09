import { getAbout } from '@/lib/strapi'; // @/ is Next.js alias for root
import { getProjects } from '@/lib/strapi';
import Image from 'next/image';
import Link from 'next/link';

export default async function Home() {
  const about = await getAbout();
  const projects = await getProjects();

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          {about?.attributes?.profileImage?.data && (
            <Image
              src={`${process.env.NEXT_PUBLIC_STRAPI_API_URL}${about.attributes.profileImage.data.attributes.url}`}
              alt="Profile Photo"
              width={150}
              height={150}
              className="mx-auto rounded-full mb-6"
            />
          )}
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hi, I’m <span className="text-blue-400">KC</span>
          </h1>
          <p className="text-2xl md:text-3xl text-gray-300 mb-8">
            Tech Lead • Full-Stack Engineer • System Architect
          </p>
          <p className="text-lg text-gray-400 leading-relaxed">
            {about?.attributes?.bio || "10+ years building scalable solutions. Let's connect!"}
          </p>
        </div>
      </section>

      {/* Featured Projects Teaser */}
      {projects.length > 0 && (
        <section className="py-16 px-6 bg-gray-800">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.slice(0, 3).map((project) => (
                <div key={project.id} className="bg-gray-700 p-6 rounded-lg">
                  {project.attributes.image?.data && (
                    <Image
                      src={`${process.env.NEXT_PUBLIC_STRAPI_API_URL}${project.attributes.image.data.attributes.url}`}
                      alt={project.attributes.title}
                      width={300}
                      height={200}
                      className="w-full h-32 object-cover rounded mb-4"
                    />
                  )}
                  <h3 className="text-xl font-semibold mb-2">{project.attributes.title}</h3>
                  <p className="text-gray-300 mb-2">{project.attributes.description.substring(0, 100)}...</p>
                  <p className="text-sm text-blue-400">Tech: {project.attributes.techStack}</p>
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link href="/projects" className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg">
                View All Projects →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 text-center">
        <Link 
          href="/projects" 
          className="inline-block bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg text-xl font-semibold transition"
        >
          Explore My Work
        </Link>
      </section>
    </div>
  );
}