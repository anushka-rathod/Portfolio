import React from 'react';
import { Download, Mail, Phone, MapPin, Github, Linkedin, Calendar, Award, Briefcase, GraduationCap, Code, Brain, Database } from 'lucide-react';

interface ResumeProps {
  darkMode: boolean;
}

const Resume: React.FC<ResumeProps> = ({ darkMode }) => {
  const handleDownload = () => {
    // In a real application, this would trigger a PDF download
    window.print();
  };

  return (
    <section id="resume" className={`py-20 ${
      darkMode ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className={`text-4xl font-bold mb-4 ${
            darkMode ? 'text-white' : 'text-gray-900'
          }`}>
            Resume
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-teal-600 mx-auto mb-8"></div>
          <button
            onClick={handleDownload}
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-600 text-white rounded-lg font-semibold hover:scale-105 transform transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            <Download className="w-5 h-5 mr-2" />
            Download PDF
          </button>
        </div>

        {/* Resume Content */}
        <div className={`${
          darkMode 
            ? 'bg-gray-900 border border-gray-700' 
            : 'bg-white border border-gray-200'
        } rounded-xl shadow-2xl p-8 print:shadow-none print:border-none`}>
          
          {/* Header */}
          <div className="text-center mb-8 pb-6 border-b border-gray-300 dark:border-gray-600">
            <h1 className={`text-4xl font-bold mb-2 ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Anushka Rathod
            </h1>
            <p className={`text-xl mb-4 ${
              darkMode ? 'text-blue-400' : 'text-blue-600'
            }`}>
              Computer Engineering Student | AI & Data Science Enthusiast
            </p>
            
            <div className={`flex flex-wrap justify-center gap-4 text-sm ${
              darkMode ? 'text-gray-300' : 'text-gray-600'
            }`}>
              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-1" />
                <span>rathodanushka1708@gmail.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-1" />
                <span>+918435954300</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span>Indore, Madhya Pradesh</span>
              </div>
              <div className="flex items-center">
                <Github className="w-4 h-4 mr-1" />
                <span>https://github.com/anushka-rathod/</span>
              </div>
              <div className="flex items-center">
                <Linkedin className="w-4 h-4 mr-1" />
                <span>linkedin.com/in/rathod-anushka/</span>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div className="mb-8">
            <h2 className={`text-2xl font-bold mb-4 flex items-center ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <Brain className="w-6 h-6 mr-2 text-blue-600" />
              Professional Summary
            </h2>
            <p className={`leading-relaxed ${
              darkMode ? 'text-gray-300' : 'text-gray-700'
            }`}>
              Passionate Computer Engineering student with strong expertise in Artificial Intelligence, Machine Learning, and Data Science. 
              Proven track record of developing innovative AI solutions and extracting meaningful insights from complex datasets. 
              Experienced in modern ML frameworks, statistical analysis, and building scalable applications. Seeking opportunities to 
              contribute to cutting-edge AI projects and drive technological innovation in a dynamic environment.
            </p>
          </div>

          {/* Education */}
          <div className="mb-8">
            <h2 className={`text-2xl font-bold mb-4 flex items-center ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <GraduationCap className="w-6 h-6 mr-2 text-blue-600" />
              Education
            </h2>
            <div className={`p-4 rounded-lg ${
              darkMode ? 'bg-gray-800' : 'bg-gray-50'
            }`}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className={`text-lg font-semibold ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    Bachelor of Computer Engineering
                  </h3>
                  <p className={`${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                    Shri Vaishnav Vidyapeeth Vishwavidyalaya, Indore
                  </p>
                </div>
                <div className={`text-right ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  <p className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    2023 - 2027
                  </p>
                  <p className="flex items-center mt-1">
                    <Award className="w-4 h-4 mr-1" />
                    GPA: 8.0/10.0
                  </p>
                </div>
              </div>
              <p className={`text-sm ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                <strong>Relevant Coursework:</strong> Machine Learning, Data Structures & Algorithms, Database Systems, 
                Software Engineering, Statistics, Linear Algebra, Computer Vision, Natural Language Processing
              </p>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="mb-8">
            <h2 className={`text-2xl font-bold mb-4 flex items-center ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <Code className="w-6 h-6 mr-2 text-blue-600" />
              Technical Skills
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-lg ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              }`}>
                <h3 className={`font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  AI & Machine Learning
                </h3>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  TensorFlow, PyTorch, Scikit-learn, Keras, OpenCV, NLTK, Transformers, BERT, YOLO
                </p>
              </div>
              <div className={`p-4 rounded-lg ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              }`}>
                <h3 className={`font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Programming Languages
                </h3>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Python, JavaScript, Java, C++, SQL, R, MATLAB
                </p>
              </div>
              <div className={`p-4 rounded-lg ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              }`}>
                <h3 className={`font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Data Science & Analytics
                </h3>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Pandas, NumPy, Matplotlib, Seaborn, Plotly, Jupyter, Apache Spark, Tableau
                </p>
              </div>
              <div className={`p-4 rounded-lg ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              }`}>
                <h3 className={`font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Tools & Technologies
                </h3>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Git, Docker, AWS, Linux, MongoDB, PostgreSQL, React, Node.js, FastAPI
                </p>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="mb-8">
            <h2 className={`text-2xl font-bold mb-4 flex items-center ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <Briefcase className="w-6 h-6 mr-2 text-blue-600" />
              Experience
            </h2>
            
            <div className={`p-4 rounded-lg mb-4 ${
              darkMode ? 'bg-gray-800' : 'bg-gray-50'
            }`}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className={`text-lg font-semibold ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    Data Science Intern
                  </h3>
                  <p className={`${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                    Tech Company • Remote
                  </p>
                </div>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Jun 2023 - Aug 2023
                </p>
              </div>
              <ul className={`text-sm space-y-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <li>• Developed machine learning models for customer behavior prediction, improving accuracy by 25%</li>
                <li>• Analyzed large datasets (10M+ records) to identify business insights and trends using Python and SQL</li>
                <li>• Collaborated with cross-functional teams on data-driven projects, presenting findings to stakeholders</li>
                <li>• Implemented automated data pipelines reducing manual processing time by 60%</li>
              </ul>
            </div>

            <div className={`p-4 rounded-lg ${
              darkMode ? 'bg-gray-800' : 'bg-gray-50'
            }`}>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className={`text-lg font-semibold ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    Research Assistant
                  </h3>
                  <p className={`${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                    University AI Lab • University Campus
                  </p>
                </div>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Jan 2023 - Present
                </p>
              </div>
              <ul className={`text-sm space-y-1 ${
                darkMode ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <li>• Conducting research on natural language processing applications for sentiment analysis</li>
                <li>• Published research paper on advanced sentiment analysis techniques in IEEE conference</li>
                <li>• Mentoring 5+ junior students in machine learning concepts and project development</li>
                <li>• Developed novel deep learning architectures achieving 15% improvement over baseline models</li>
              </ul>
            </div>
          </div>

          {/* Key Projects */}
          <div className="mb-8">
            <h2 className={`text-2xl font-bold mb-4 flex items-center ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <Database className="w-6 h-6 mr-2 text-blue-600" />
              Key Projects
            </h2>
            
            <div className="space-y-4">
              <div className={`p-4 rounded-lg ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              }`}>
                <h3 className={`font-semibold mb-1 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  AI-Powered Chatbot with NLP
                </h3>
                <p className={`text-sm mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Developed intelligent conversational AI using TensorFlow and NLTK, achieving 92% accuracy in intent recognition
                </p>
                <p className={`text-xs ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  <strong>Technologies:</strong> Python, TensorFlow, NLTK, Flask, React
                </p>
              </div>

              <div className={`p-4 rounded-lg ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              }`}>
                <h3 className={`font-semibold mb-1 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Predictive Analytics Dashboard
                </h3>
                <p className={`text-sm mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Built real-time data visualization platform with predictive modeling, processing 1M+ data points daily
                </p>
                <p className={`text-xs ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  <strong>Technologies:</strong> Python, Scikit-learn, Plotly, Streamlit, PostgreSQL
                </p>
              </div>

              <div className={`p-4 rounded-lg ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              }`}>
                <h3 className={`font-semibold mb-1 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Computer Vision Object Detection System
                </h3>
                <p className={`text-sm mb-2 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Implemented real-time object detection using YOLO and OpenCV with 85% mAP on custom dataset
                </p>
                <p className={`text-xs ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  <strong>Technologies:</strong> Python, PyTorch, OpenCV, YOLO, FastAPI
                </p>
              </div>
            </div>
          </div>

          {/* Achievements & Certifications */}
          <div className="mb-8">
            <h2 className={`text-2xl font-bold mb-4 flex items-center ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              <Award className="w-6 h-6 mr-2 text-blue-600" />
              Achievements & Certifications
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-lg ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              }`}>
                <h3 className={`font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Academic Achievements
                </h3>
                <ul className={`text-sm space-y-1 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <li>• Dean's List - Fall 2023, Spring 2023</li>
                  <li>• AI/ML Hackathon Winner - TechFest 2023</li>
                  <li>• Outstanding Student Award - Computer Engineering</li>
                </ul>
              </div>
              
              <div className={`p-4 rounded-lg ${
                darkMode ? 'bg-gray-800' : 'bg-gray-50'
              }`}>
                <h3 className={`font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Certifications
                </h3>
                <ul className={`text-sm space-y-1 ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <li>• Machine Learning Specialization - Stanford</li>
                  <li>• Data Science Professional Certificate - IBM</li>
                  <li>• AWS Cloud Practitioner</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="border-t border-gray-300 dark:border-gray-600 pt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className={`font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Languages
                </h3>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  English (Native)
                </p>
              </div>
              <div>
                <h3 className={`font-semibold mb-2 ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  Interests
                </h3>
                <p className={`text-sm ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  AI Research, Open Source Contribution, Data Visualization, Tech Blogging
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;