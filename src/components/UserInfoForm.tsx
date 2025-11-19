import React, { useState } from 'react';
import { useApp } from '../contexts/AppContext';
import FloatingChat from './FloatingChat';
import { ChevronDown } from 'lucide-react';

interface UserInfoData {
  experienceYears: number;
  currentTechStack: string;
  expectedRole: string;
  companyDomain: string;
}

// Mock data for dropdowns
const experienceOptions = [
  { value: 0, label: 'Less than 1 year' },
  { value: 1, label: '1-2 years' },
  { value: 3, label: '3-5 years' },
  { value: 6, label: '6-8 years' },
  { value: 9, label: '9+ years' }
];

const techStackOptions = [
  'React', 'Angular', 'Vue.js', 'Node.js', 'Express.js', 'Next.js',
  'Python', 'Django', 'Flask', 'FastAPI', 'Java', 'Spring Boot',
  'C#', '.NET', 'ASP.NET', 'PHP', 'Laravel', 'Ruby', 'Ruby on Rails',
  'JavaScript', 'TypeScript', 'HTML/CSS', 'SASS/SCSS',
  'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes',
  'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'Elasticsearch',
  'Git', 'Jenkins', 'CI/CD', 'Terraform', 'Ansible',
  'GraphQL', 'REST APIs', 'Microservices', 'Serverless'
];

const roleOptions = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Senior Frontend Developer',
  'Senior Backend Developer',
  'Senior Full Stack Developer',
  'Lead Developer',
  'Principal Engineer',
  'Software Architect',
  'DevOps Engineer',
  'Site Reliability Engineer (SRE)',
  'Cloud Engineer',
  'Data Engineer',
  'Machine Learning Engineer',
  'Mobile Developer (iOS)',
  'Mobile Developer (Android)',
  'React Native Developer',
  'QA Engineer',
  'Test Automation Engineer',
  'Product Manager',
  'Technical Lead',
  'Engineering Manager',
  'CTO',
  'Others'
];

const domainOptions = [
  // Finance
  'Banking & Financial Services',
  'Investment Banking',
  'Insurance',
  'Fintech',
  'Payment Processing',
  'Cryptocurrency & Blockchain',
  'Wealth Management',
  'Credit & Lending',
  
  // Retail & E-commerce
  'E-commerce',
  'Retail',
  'Fashion & Apparel',
  'Consumer Goods',
  'Supply Chain & Logistics',
  'Marketplace Platforms',
  
  // Technology
  'Software Development',
  'SaaS Products',
  'Cloud Services',
  'Cybersecurity',
  'AI & Machine Learning',
  'Data Analytics',
  'EdTech',
  'Gaming',
  
  // Healthcare
  'Healthcare',
  'Telemedicine',
  'Medical Devices',
  'Pharmaceuticals',
  'Health Insurance',
  
  // Media & Entertainment
  'Media & Entertainment',
  'Streaming Services',
  'Social Media',
  'Content Management',
  'Digital Marketing',
  'AdTech',
  
  // Other Industries
  'Real Estate',
  'Travel & Hospitality',
  'Transportation',
  'Energy & Utilities',
  'Manufacturing',
  'Telecommunications',
  'Government',
  'Non-profit',
  'Consulting',
  'Others'
];

const UserInfoForm: React.FC = () => {
  const [experienceYears, setExperienceYears] = useState<number>(0);
  const [selectedTechStack, setSelectedTechStack] = useState<string[]>([]);
  const [customTechStack, setCustomTechStack] = useState('');
  const [expectedRole, setExpectedRole] = useState('');
  const [customRole, setCustomRole] = useState('');
  const [companyDomain, setCompanyDomain] = useState('');
  const [customDomain, setCustomDomain] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Dropdown states
  const [showTechDropdown, setShowTechDropdown] = useState(false);
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showDomainDropdown, setShowDomainDropdown] = useState(false);
  
  const { user, completeUserInfo, setLearningPlan } = useApp();

  const handleTechStackToggle = (tech: string) => {
    setSelectedTechStack(prev =>
      prev.includes(tech)
        ? prev.filter(t => t !== tech)
        : [...prev, tech]
    );
  };

  const handleAddCustomTech = () => {
    if (customTechStack.trim() && !selectedTechStack.includes(customTechStack.trim())) {
      setSelectedTechStack(prev => [...prev, customTechStack.trim()]);
      setCustomTechStack('');
    }
  };

  const handleRoleSelect = (role: string) => {
    setExpectedRole(role);
    setShowRoleDropdown(false);
    if (role !== 'Others') {
      setCustomRole('');
    }
  };

  const handleDomainSelect = (domain: string) => {
    setCompanyDomain(domain);
    setShowDomainDropdown(false);
    if (domain !== 'Others') {
      setCustomDomain('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    const finalTechStack = selectedTechStack.join(', ');
    const finalRole = expectedRole === 'Others' ? customRole : expectedRole;
    const finalDomain = companyDomain === 'Others' ? customDomain : companyDomain;
    
    const userInfoData: UserInfoData = {
      experienceYears,
      currentTechStack: finalTechStack,
      expectedRole: finalRole,
      companyDomain: finalDomain,
    };

    try {
      const mockLearningPlan = [
        {
          id: "week1",
          title: "Week 1: Payment Systems Architecture & Security",
          tasks: [
            { id: "pci-dss", title: "PCI DSS Compliance Fundamentals - https://www.udemy.com/course/pci-dss-compliance/", completed: false },
            { id: "payment-gateway", title: "Payment Gateway Integration - https://www.coursera.org/learn/payment-systems", completed: false },
            { id: "fraud-detection", title: "Fraud Detection Systems - https://www.udemy.com/course/fraud-detection-machine-learning/", completed: false },
            { id: "secure-coding", title: "Secure Coding for Financial Applications - https://www.coursera.org/learn/secure-coding-principles", completed: false }
          ]
        },
        {
          id: "week2",
          title: "Week 2: Microservices & Cloud Architecture for Banking",
          tasks: [
            { id: "microservices-patterns", title: "Microservices Design Patterns - https://www.coursera.org/learn/microservices-architecture", completed: false },
            { id: "aws-banking", title: "AWS Solutions for Financial Services - https://www.udemy.com/course/aws-financial-services/", completed: false },
            { id: "event-driven", title: "Event-Driven Architecture - https://www.coursera.org/learn/event-driven-architecture", completed: false },
            { id: "api-gateway", title: "API Gateway & Service Mesh - https://www.udemy.com/course/api-gateway-design/", completed: false }
          ]
        },
        {
          id: "week3",
          title: "Week 3: Real-Time Transaction Processing",
          tasks: [
            { id: "kafka-streams", title: "Apache Kafka for Financial Data - https://www.coursera.org/learn/apache-kafka", completed: false },
            { id: "stream-processing", title: "Real-Time Stream Processing - https://www.udemy.com/course/stream-processing/", completed: false },
            { id: "cqrs-event-sourcing", title: "CQRS & Event Sourcing - https://www.coursera.org/learn/cqrs-event-sourcing", completed: false },
            { id: "distributed-transactions", title: "Distributed Transaction Management - https://www.udemy.com/course/distributed-transactions/", completed: false }
          ]
        },
        {
          id: "week4",
          title: "Week 4: Database Design for Credit Card Systems",
          tasks: [
            { id: "postgresql-advanced", title: "Advanced PostgreSQL for Finance - https://www.coursera.org/learn/postgresql-advanced", completed: false },
            { id: "data-modeling", title: "Financial Data Modeling - https://www.udemy.com/course/data-modeling-finance/", completed: false },
            { id: "database-security", title: "Database Security & Encryption - https://www.coursera.org/learn/database-security", completed: false },
            { id: "nosql-banking", title: "NoSQL for Banking Applications - https://www.udemy.com/course/nosql-banking/", completed: false }
          ]
        },
        {
          id: "week5",
          title: "Week 5: DevOps & CI/CD for Financial Services",
          tasks: [
            { id: "devsecops", title: "DevSecOps for Banking - https://www.coursera.org/learn/devsecops", completed: false },
            { id: "kubernetes-finance", title: "Kubernetes for Financial Applications - https://www.udemy.com/course/kubernetes-finance/", completed: false },
            { id: "monitoring-observability", title: "Monitoring & Observability - https://www.coursera.org/learn/monitoring-observability", completed: false },
            { id: "disaster-recovery", title: "Disaster Recovery Planning - https://www.udemy.com/course/disaster-recovery/", completed: false }
          ]
        },
        {
          id: "week6",
          title: "Week 6: Leadership & System Design",
          tasks: [
            { id: "system-design-banking", title: "System Design for Banking Systems - https://www.coursera.org/learn/system-design", completed: false },
            { id: "tech-leadership", title: "Technical Leadership Skills - https://www.udemy.com/course/technical-leadership/", completed: false },
            { id: "architecture-patterns", title: "Enterprise Architecture Patterns - https://www.coursera.org/learn/enterprise-architecture", completed: false },
            { id: "scalability", title: "Scalability for High-Volume Transactions - https://www.udemy.com/course/scalability-patterns/", completed: false }
          ]
        }
      ];

      setLearningPlan(mockLearningPlan);
      completeUserInfo(userInfoData);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4">
      <div className="bg-gray-800 rounded-2xl shadow-xl p-8 w-full max-w-2xl border border-gray-700">
        {/* Three green dots header */}
        <div className="flex justify-center mb-6">
          <div className="flex space-x-1">
            <div className="w-3 h-3 bg-lime-500 rounded-full"></div>
            <div className="w-3 h-3 bg-lime-500 rounded-full"></div>
            <div className="w-3 h-3 bg-lime-500 rounded-full"></div>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-white text-center mb-2">
          Welcome, {user?.name || 'User'}!
        </h1>
        <p className="text-gray-400 text-center mb-8">
          Help us personalize your learning experience
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Years of Experience */}
          <div>
            <label htmlFor="experience" className="block text-sm font-medium text-gray-300 mb-3">
              Years of Experience
            </label>
            <select
              id="experience"
              value={experienceYears}
              onChange={(e) => setExperienceYears(Number(e.target.value))}
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition-colors"
              required
            >
              <option value={0}>Select your experience level</option>
              {experienceOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Current Tech Stack */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Experience & Current Tech Stack (Past & Present)
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowTechDropdown(!showTechDropdown)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition-colors flex items-center justify-between"
              >
                <span className="text-left">
                  {selectedTechStack.length > 0 
                    ? `${selectedTechStack.length} technologies selected`
                    : 'Select technologies you have experience with'
                  }
                </span>
                <ChevronDown className="h-5 w-5" />
              </button>
              
              {showTechDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-gray-700 border border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  <div className="p-3 border-b border-gray-600">
                    <div className="flex space-x-2">
                      <input
                        type="text"
                        value={customTechStack}
                        onChange={(e) => setCustomTechStack(e.target.value)}
                        placeholder="Add custom technology..."
                        className="flex-1 bg-gray-600 border border-gray-500 rounded px-3 py-2 text-white text-sm focus:ring-1 focus:ring-lime-500 outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddCustomTech}
                        className="bg-lime-500 hover:bg-lime-600 text-white px-3 py-2 rounded text-sm transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                  <div className="p-2">
                    {techStackOptions.map((tech) => (
                      <label key={tech} className="flex items-center p-2 hover:bg-gray-600 rounded cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedTechStack.includes(tech)}
                          onChange={() => handleTechStackToggle(tech)}
                          className="mr-3 text-lime-500 focus:ring-lime-500"
                        />
                        <span className="text-white text-sm">{tech}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            {/* Selected Technologies Display */}
            {selectedTechStack.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedTechStack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-lime-500 text-white px-3 py-1 rounded-full text-sm flex items-center"
                  >
                    {tech}
                    <button
                      type="button"
                      onClick={() => handleTechStackToggle(tech)}
                      className="ml-2 hover:bg-lime-600 rounded-full w-4 h-4 flex items-center justify-center"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Expected Role */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Expected Role
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowRoleDropdown(!showRoleDropdown)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition-colors flex items-center justify-between text-left"
              >
                <span>{expectedRole || 'Select your target role'}</span>
                <ChevronDown className="h-5 w-5" />
              </button>
              
              {showRoleDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-gray-700 border border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {roleOptions.map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => handleRoleSelect(role)}
                      className="w-full text-left p-3 hover:bg-gray-600 text-white transition-colors"
                    >
                      {role}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {expectedRole === 'Others' && (
              <input
                type="text"
                value={customRole}
                onChange={(e) => setCustomRole(e.target.value)}
                placeholder="Please specify your expected role..."
                className="w-full mt-3 bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition-colors"
                required
              />
            )}
          </div>

          {/* Company Domain */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Company Domain Knowledge (Context)
            </label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowDomainDropdown(!showDomainDropdown)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition-colors flex items-center justify-between text-left"
              >
                <span>{companyDomain || 'Select your industry domain'}</span>
                <ChevronDown className="h-5 w-5" />
              </button>
              
              {showDomainDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-gray-700 border border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                  {domainOptions.map((domain) => (
                    <button
                      key={domain}
                      type="button"
                      onClick={() => handleDomainSelect(domain)}
                      className="w-full text-left p-3 hover:bg-gray-600 text-white transition-colors"
                    >
                      {domain}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {companyDomain === 'Others' && (
              <input
                type="text"
                value={customDomain}
                onChange={(e) => setCustomDomain(e.target.value)}
                placeholder="Please specify your company domain..."
                className="w-full mt-3 bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition-colors"
                required
              />
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading || !experienceYears || selectedTechStack.length === 0 || !expectedRole || !companyDomain}
            className="w-full bg-lime-500 hover:bg-lime-600 disabled:bg-lime-300 text-white font-medium py-4 px-6 rounded-full transition-colors duration-200 text-lg"
          >
            {isLoading ? 'Setting up your profile...' : 'Complete Setup'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-400 text-sm">
            This information helps us create a personalized learning path for you
          </p>
        </div>
      </div>
      <FloatingChat />
    </div>
  );
};

export default UserInfoForm;