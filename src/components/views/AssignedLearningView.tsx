import React from 'react';
import { ExternalLink, Clock, BookOpen, Award } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  description: string;
  platform: string;
  duration: string;
  level: string;
  image: string;
  link: string;
  assignedBy: string;
  dueDate: string;
  progress: number;
}

const AssignedLearningView: React.FC = () => {
  const assignedCourses: Course[] = [
    {
      id: '1',
      title: 'PCI DSS Compliance and Security',
      description: 'Master Payment Card Industry Data Security Standards for secure payment processing',
      platform: 'Udemy',
      duration: '6 hours',
      level: 'Intermediate',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      link: 'https://www.udemy.com/course/pci-dss-compliance/',
      assignedBy: 'Security Team Lead',
      dueDate: '2024-01-15',
      progress: 35
    },
    {
      id: '2',
      title: 'Microservices Architecture Patterns',
      description: 'Learn microservices design patterns for scalable banking applications',
      platform: 'Coursera',
      duration: '8 hours',
      level: 'Advanced',
      image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      link: 'https://www.coursera.org/learn/microservices-architecture',
      assignedBy: 'Engineering Manager',
      dueDate: '2024-01-20',
      progress: 60
    },
    {
      id: '3',
      title: 'Apache Kafka for Financial Systems',
      description: 'Real-time data streaming and processing for banking transactions',
      platform: 'Coursera',
      duration: '10 hours',
      level: 'Advanced',
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      link: 'https://www.coursera.org/learn/apache-kafka',
      assignedBy: 'Principal Architect',
      dueDate: '2024-01-25',
      progress: 20
    },
    {
      id: '4',
      title: 'AWS Solutions for Financial Services',
      description: 'Cloud architecture and services specifically for banking and finance',
      platform: 'Udemy',
      duration: '7 hours',
      level: 'Intermediate',
      image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      link: 'https://www.udemy.com/course/aws-financial-services/',
      assignedBy: 'Cloud Team Lead',
      dueDate: '2024-02-01',
      progress: 0
    },
    {
      id: '5',
      title: 'DevSecOps for Banking Applications',
      description: 'Security-first DevOps practices for financial software development',
      platform: 'Coursera',
      duration: '9 hours',
      level: 'Advanced',
      image: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      link: 'https://www.coursera.org/learn/devsecops',
      assignedBy: 'DevOps Manager',
      dueDate: '2024-02-05',
      progress: 0
    },
    {
      id: '6',
      title: 'System Design for High-Volume Transactions',
      description: 'Design scalable systems handling millions of credit card transactions',
      platform: 'Udemy',
      duration: '12 hours',
      level: 'Advanced',
      image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=400&h=250&fit=crop',
      link: 'https://www.udemy.com/course/scalability-patterns/',
      assignedBy: 'CTO',
      dueDate: '2024-02-10',
      progress: 0
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'beginner':
        return 'bg-green-500';
      case 'intermediate':
        return 'bg-blue-500';
      case 'advanced':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'coursera':
        return 'text-blue-400';
      case 'udemy':
        return 'text-purple-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between mb-8">
          <div className="flex-1 min-w-0">
            <div className="flex items-center">
              <div className="w-2 h-8 bg-lime-500 mr-4"></div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  Assigned Learning
                </h1>
                <p className="text-gray-400 text-sm mt-1">
                  Courses assigned by your team leaders
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 flex md:mt-0 md:ml-4">
            <div className="text-right">
              <p className="text-gray-400 text-sm">Total Progress</p>
              <p className="text-white font-semibold">{assignedCourses.filter(c => c.progress > 0).length} of {assignedCourses.length} started</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {assignedCourses.map((course) => (
            <div
              key={course.id}
              className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden hover:border-lime-500 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3">
                  <span className={`${getLevelColor(course.level)} text-white text-xs px-2 py-1 rounded-full font-medium`}>
                    {course.level}
                  </span>
                </div>
                {course.progress > 0 && (
                  <div className="absolute bottom-0 left-0 right-0 bg-gray-900 bg-opacity-80 px-4 py-2">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-white text-xs">Progress</span>
                      <span className="text-lime-500 text-xs font-medium">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-1.5">
                      <div
                        className="bg-lime-500 h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-2">
                  <span className={`${getPlatformColor(course.platform)} text-sm font-medium`}>
                    {course.platform}
                  </span>
                  <div className="flex items-center text-gray-400 text-xs">
                    <Clock className="w-3 h-3 mr-1" />
                    {course.duration}
                  </div>
                </div>

                <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2">
                  {course.title}
                </h3>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2 flex-1">
                  {course.description}
                </p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm">
                    <BookOpen className="w-4 h-4 text-gray-500 mr-2" />
                    <span className="text-gray-400">Assigned by: </span>
                    <span className="text-gray-300 ml-1">{course.assignedBy}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <Award className="w-4 h-4 text-gray-500 mr-2" />
                    <span className="text-gray-400">Due date: </span>
                    <span className="text-gray-300 ml-1">{new Date(course.dueDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <a
                  href={course.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-lime-500 hover:bg-lime-600 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
                >
                  {course.progress > 0 ? 'Continue Course' : 'Start Course'}
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {assignedCourses.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No Assigned Courses</h3>
            <p className="text-gray-400">You don't have any assigned courses at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssignedLearningView;
