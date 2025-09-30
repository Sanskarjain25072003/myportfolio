import React from 'react';
import { motion } from 'framer-motion';
import { Code, Database, Settings, GitBranch, FileText } from 'lucide-react';

const techGroups = [
  {
    title: 'Frontend',
    items: ['React.js', 'Redux', 'JavaScript (ES6+)', 'TailwindCSS', 'HTML5', 'CSS3'],
    icon: Code,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'REST APIs'],
    icon: Settings,
    color: 'from-purple-500 to-pink-500'
  },
  {
    title: 'Database',
    items: ['MongoDB', 'Firebase'],
    icon: Database,
    color: 'from-green-500 to-emerald-500'
  },
  {
    title: 'Tools',
    items: ['Git & GitHub', 'VS Code', 'Postman', 'Vercel', 'Netlify'],
    icon: GitBranch,
    color: 'from-orange-500 to-red-500'
  },
  {
    title: 'Additional Skills',
    items: ['Python', 'Machine Learning Libraries (Scikit-learn, Pandas, NumPy)'],
    icon: FileText,
    color: 'from-indigo-500 to-violet-500'
  }
];

const Technology: React.FC = () => {
  return (
    <section id="technology" className="py-20 bg-gray-800">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Tech Stack & Tools</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techGroups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-900/50 rounded-xl p-6 border border-gray-700 hover:border-gray-600 transition-colors duration-300"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${group.color}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{group.title}</h3>
                </div>
                <ul className="space-y-2">
                  {group.items.map((item, i) => (
                    <li key={i} className="text-gray-300 flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Technology;
