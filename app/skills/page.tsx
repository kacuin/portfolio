import { getSkills } from '@/lib/strapi';

export default async function Skills() {
  const skills = await getSkills();

  return (
    <div className="min-h-screen bg-gray-900 text-white py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">My Skills</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div key={skill.id} className="bg-gray-800 p-6 rounded-lg flex justify-between items-center">
              <span className="text-xl">{skill.attributes.name}</span>
              <div className="flex items-center">
                <div className="w-20 bg-gray-700 rounded-full h-2 mr-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full" 
                    style={{ width: `${skill.attributes.proficiency * 10}%` }}
                  ></div>
                </div>
                <span>{skill.attributes.proficiency}/10</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}