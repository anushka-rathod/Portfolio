import React from 'react';
import { ExternalLink, Github,  } from 'lucide-react';

interface ProjectsProps {
  darkMode: boolean;
}

const Projects: React.FC<ProjectsProps> = ({ darkMode }) => {
  const projects = [
      {
  title: 'House Price Prediction',
  description: 'A machine learning project that predicts house prices based on features like location, size, number of rooms, and other factors. Uses regression models to provide accurate price estimations for real estate insights.',
  techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Flask'],
  image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
  github: 'https://github.com/anushka-rathod/House-Price-Prediction.',
  demo: '#',
  featured: true
},
    // {
    //   title: 'AI-Powered Chatbot',
    //   description: 'Intelligent conversational AI using natural language processing and machine learning to provide human-like responses.',
    //   techStack: ['Python', 'TensorFlow', 'NLTK', 'Flask', 'React'],
    //   image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
    //   github: '#',
    //   demo: '#',
    //   featured: true
    // },
    // {
    //   title: 'Predictive Analytics Dashboard',
    //   description: 'Real-time data visualization and predictive modeling platform for business intelligence and decision making.',
    //   techStack: ['Python', 'Pandas', 'Scikit-learn', 'Plotly', 'Streamlit'],
    //   image: 'https://images.pexels.com/photos/669615/pexels-photo-669615.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
    //   github: '#',
    //   demo: '#',
    //   featured: true
    // },
    // {
    //   title: 'Computer Vision Object Detection',
    //   description: 'Advanced object detection system using deep learning for real-time image and video analysis.',
    //   techStack: ['Python', 'PyTorch', 'OpenCV', 'YOLO', 'FastAPI'],
    //   image: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
    //   github: '#',
    //   demo: '#',
    //   featured: false
    // },
    // {
    //   title: 'Sentiment Analysis Tool',
    //   description: 'Social media sentiment analysis using transformer models to analyze public opinion and trends.',
    //   techStack: ['Python', 'BERT', 'Transformers', 'Twitter API', 'MongoDB'],
    //   image: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
    //   github: '#',
    //   demo: '#',
    //   featured: false
    // },
    // {
    //   title: 'Recommendation Engine',
    //   description: 'Machine learning-based recommendation system using collaborative filtering and content-based approaches.',
    //   techStack: ['Python', 'Surprise', 'Pandas', 'NumPy', 'Django'],
    //   image: 'https://images.pexels.com/photos/534216/pexels-photo-534216.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
    //   github: '#',
    //   demo: '#',
    //   featured: false
    // },
    // {
    //   title: 'Time Series Forecasting',
    //   description: 'Advanced forecasting models for financial markets and business metrics using deep learning techniques.',
    //   techStack: ['Python', 'LSTM', 'Prophet', 'Matplotlib', 'Jupyter'],
    //   image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop',
    //   github: '#',
    //   demo: '#',
    //   featured: false
    // }
  ];

  return (
    <section id="projects" className={`py-20 ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-8"></div>
          <p className={`text-lg max-w-2xl mx-auto ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Here are some of my recent projects showcasing my expertise in AI, Machine Learning, and Data Science
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`group relative overflow-hidden rounded-xl transition-all duration-300 hover:scale-105 ${
                darkMode 
                  ? 'bg-gray-900 border border-gray-700' 
                  : 'bg-gray-50 border border-gray-200'
              } shadow-lg hover:shadow-2xl ${project.featured ? 'ring-2 ring-blue-500' : ''}`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {project.featured && (
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-gradient-to-r from-blue-600 to-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    Featured
                  </span>
                </div>
              )}

              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                  <a
                    href={project.github}
                    className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                  >
                    <Github className="w-4 h-4 text-gray-900" />
                  </a>
                  <a
                    href={project.demo}
                    className="p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-gray-900" />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className={`text-xl font-bold mb-3 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {project.title}
                </h3>
                <p className={`mb-4 leading-relaxed ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        darkMode 
                          ? 'bg-gray-800 text-gray-300' 
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
        </div>
      </div>
    </section>
  );
};

export default Projects;