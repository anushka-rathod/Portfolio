import React from 'react';
import { GraduationCap, Award, Briefcase, Calendar, MapPin, Star } from 'lucide-react';

interface EducationProps {
  darkMode: boolean;
}

const Education: React.FC<EducationProps> = ({ darkMode }) => {
  const education = [
    {
      degree: 'Bachelor of Computer Engineering',
      institution: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya',
      location: 'Indore, India',
      period: '2023 - 2027',
      gpa: '8.0/10.0',
      relevant: ['Artifical Intelligent','Machine Learning', 'Data Structures', 'Algorithms', 'Database Systems', 'Software Engineering']
    }
  ];

  const achievements = [
    {
      title: 'Student of the Year',
      organization: "St Mary's Convent Senior. Secondary. School",
      year: '2022 ',
      description: 'Recognition of academic excellence, leadership qualities, active participation in co-curricular activities, and exemplary conduct'
    },
    {
      title: 'Smart India Hackathon Participant',
      organization: 'Shri Vaishnav Vidyapeeth Vishwavidyalaya',
      year: '2025',
      description: 'Working on hackathon problem statement provided by the Ministry of Education, Government of India'
    },
    {
      title: 'Data Science Certification',
      organization: 'Coursera',
      year: '2023',
      description: 'Completed comprehensive data science specialization program'
    },
    {
      title: 'Machine Learning Specialization',
      organization: 'Stanford Online',
      year: '2022',
      description: 'Successfully completed Andrew Ng\'s Machine Learning course'
    }
  ];

  const experience = [
    {
      title: 'Data Science Intern',
      company: 'Tech Company',
      location: 'Remote',
      period: 'Jun 2023 - Aug 2023',
      description: [
        'Developed machine learning models for customer behavior prediction',
        'Analyzed large datasets to identify business insights and trends',
        'Collaborated with cross-functional teams on data-driven projects'
      ]
    },
    // {
    //   title: 'Research Assistant',
    //   company: 'University AI Lab',
    //   location: 'University Campus',
    //   period: 'Jan 2023 - Present',
    //   description: [  
    //     'Conducting research on natural language processing applications',
    //     'Published research paper on sentiment analysis techniques',
    //     'Mentoring junior students in machine learning concepts'
    //   ]
    // }
  ];

  return (
    <section id="education" className={`py-20 ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className={`text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Education & Experience
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Education */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <GraduationCap className={`w-6 h-6 mr-3 ${
                darkMode ? 'text-blue-400' : 'text-blue-600'
              }`} />
              <h3 className={`text-2xl font-bold ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Education
              </h3>
            </div>

            {education.map((edu, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl mb-6 transition-all duration-300 hover:scale-105 ${
                  darkMode 
                    ? 'bg-gray-900 border border-gray-700' 
                    : 'bg-gray-50 border border-gray-200'
                } shadow-lg hover:shadow-xl`}
              >
                <h4 className={`text-lg font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {edu.degree}
                </h4>
                <p className={`font-medium mb-1 ${
                  darkMode ? 'text-blue-400' : 'text-blue-600'
                }`}>
                  {edu.institution}
                </p>
                <div className={`flex items-center text-sm mb-2 ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="mr-4">{edu.location}</span>
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>{edu.period}</span>
                </div>
                <div className={`flex items-center mb-3 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <Star className="w-4 h-4 mr-1 text-yellow-500" />
                  <span className="font-medium">GPA: {edu.gpa}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.relevant.map((course) => (
                    <span
                      key={course}
                      className={`px-2 py-1 rounded text-xs ${
                        darkMode 
                          ? 'bg-gray-800 text-gray-300' 
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <Briefcase className={`w-6 h-6 mr-3 ${
                darkMode ? 'text-teal-400' : 'text-teal-600'
              }`} />
              <h3 className={`text-2xl font-bold ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Experience
              </h3>
            </div>

            {experience.map((exp, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl mb-6 transition-all duration-300 hover:scale-105 ${
                  darkMode 
                    ? 'bg-gray-900 border border-gray-700' 
                    : 'bg-gray-50 border border-gray-200'
                } shadow-lg hover:shadow-xl`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h4 className={`text-lg font-semibold mb-1 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {exp.title}
                </h4>
                <p className={`font-medium mb-2 ${
                  darkMode ? 'text-teal-400' : 'text-teal-600'
                }`}>
                  {exp.company}
                </p>
                <div className={`flex items-center text-sm mb-3 ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  <MapPin className="w-4 h-4 mr-1" />
                  <span className="mr-4">{exp.location}</span>
                  <Calendar className="w-4 h-4 mr-1" />
                  <span>{exp.period}</span>
                </div>
                <ul className={`space-y-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start">
                      <span className="w-2 h-2 bg-gradient-to-r from-blue-600 to-teal-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <Award className={`w-6 h-6 mr-3 ${
                darkMode ? 'text-orange-400' : 'text-orange-600'
              }`} />
              <h3 className={`text-2xl font-bold ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Achievements
              </h3>
            </div>

            {achievements.map((achievement, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl mb-6 transition-all duration-300 hover:scale-105 ${
                  darkMode 
                    ? 'bg-gray-900 border border-gray-700' 
                    : 'bg-gray-50 border border-gray-200'
                } shadow-lg hover:shadow-xl`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <h4 className={`text-lg font-semibold mb-1 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {achievement.title}
                </h4>
                <p className={`font-medium mb-1 ${
                  darkMode ? 'text-orange-400' : 'text-orange-600'
                }`}>
                  {achievement.organization}
                </p>
                <p className={`text-sm mb-2 ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {achievement.year}
                </p>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {achievement.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;