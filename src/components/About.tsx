import React from 'react';
import { Code, Brain, Database, Zap } from 'lucide-react';

interface AboutProps {
  darkMode: boolean;
}

// Move highlights array outside the component
const highlights: {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}[] = [
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Developing intelligent systems using modern ML frameworks and neural networks'
  },
  {
    icon: Database,
    title: 'Data Science',
    description: 'Extracting meaningful insights from complex datasets using statistical analysis'
  },
  {
    icon: Code,
    title: 'Software Engineering',
    description: 'Building robust, scalable applications with clean, maintainable code'
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Staying ahead with cutting-edge technologies and industry best practices'
  }
];

const About: React.FC<AboutProps> = ({ darkMode }) => {
  return (
    <section id="about" className={`py-20 ${
      darkMode ? 'bg-gray-900' : 'bg-gray-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-8"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} space-y-6`}>
            <p className="text-lg leading-relaxed">
              I'm a passionate Computer Engineering student with a deep fascination for artificial intelligence 
              and data science. My journey began with curiosity about how machines can learn and make decisions, 
              leading me to explore the fascinating world of AI and its applications.
            </p>
            <p className="text-lg leading-relaxed">
              Through hands-on projects and continuous learning, I've developed expertise in machine learning, 
              deep learning, and data analysis. I believe in the power of data to drive innovation and solve 
              real-world problems.
            </p>
            <p className="text-lg leading-relaxed">
              When I'm not coding, you'll find me exploring the latest AI research papers, contributing to 
              open-source projects, or working on personal projects that push the boundaries of what's possible 
              with technology.
            </p>
          </div>

          <div className="grid gap-6">
            {highlights.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className={`p-6 rounded-xl transition-all duration-300 hover:scale-105 ${
                  darkMode 
                    ? 'bg-gray-800 border border-gray-700' 
                    : 'bg-white border border-gray-200'
                } shadow-lg hover:shadow-xl`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="p-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-lg">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className={`text-lg font-semibold mb-2 ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {title}
                    </h3>
                    <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;