import React, { useState, useEffect } from 'react';
import { ArrowLeft, ExternalLink } from 'lucide-react';

interface TopicContent {
  title: string;
  description: string;
  image: string;
  sections: Array<{
    title: string;
    content: string;
  }>;
  external_links: Array<{
    title: string;
    url: string;
  }>;
  quizAvailable: boolean;
}

interface TopicDetailViewProps {
  courseTitle: string;
  topicTitle: string;
  onBack: () => void;
  onComplete: () => void;
}

const getMockTopicContent = (courseTitle: string, topicTitle: string): TopicContent => {
  const mockData: { [key: string]: TopicContent } = {
    'pci-dss-compliance': {
      title: 'PCI DSS Compliance Fundamentals',
      description: 'The Payment Card Industry Data Security Standard (PCI DSS) is an information security standard used to handle credit cards from major card brands. This course covers the fundamentals of PCI DSS compliance for banking and financial institutions.',
      image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
      sections: [
        {
          title: 'Understanding PCI DSS Requirements',
          content: 'PCI DSS consists of 12 requirements organized into 6 goals: Build and Maintain a Secure Network, Protect Cardholder Data, Maintain a Vulnerability Management Program, Implement Strong Access Control Measures, Regularly Monitor and Test Networks, and Maintain an Information Security Policy.'
        },
        {
          title: 'Scope and Applicability',
          content: 'PCI DSS applies to all entities that store, process, or transmit cardholder data. This includes merchants, processors, acquirers, issuers, and service providers. Understanding your compliance level is crucial for implementing appropriate security measures.'
        },
        {
          title: 'Key Security Controls',
          content: 'Essential security controls include network segmentation, encryption of cardholder data at rest and in transit, strong access controls, regular security testing, and comprehensive logging and monitoring of all access to network resources and cardholder data.'
        }
      ],
      external_links: [
        {
          title: 'Complete PCI DSS Compliance Course on Udemy',
          url: 'https://www.udemy.com/course/pci-dss-compliance/'
        },
        {
          title: 'PCI Security Standards Council Official Website',
          url: 'https://www.pcisecuritystandards.org/'
        }
      ],
      quizAvailable: true
    },
    'payment-gateway-integration': {
      title: 'Payment Gateway Integration',
      description: 'Learn how to integrate secure payment gateways into banking applications. This module covers API integration, security best practices, error handling, and compliance requirements for processing credit card transactions.',
      image: 'https://images.pexels.com/photos/50987/money-card-business-credit-card-50987.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
      sections: [
        {
          title: 'Payment Gateway Architecture',
          content: 'Payment gateways act as intermediaries between merchants and payment processors. They handle the secure transmission of payment information, tokenization, and communication with card networks to authorize and settle transactions.'
        },
        {
          title: 'API Integration Best Practices',
          content: 'Implement robust API integration using RESTful services or SDKs. Use proper authentication mechanisms like OAuth 2.0, implement idempotency for transaction requests, and handle various response codes and error scenarios gracefully.'
        },
        {
          title: 'Security and Compliance',
          content: 'Never store sensitive card data on your servers. Use tokenization to replace card details with secure tokens. Implement 3D Secure authentication, maintain PCI DSS compliance, and use TLS 1.2+ for all communications.'
        }
      ],
      external_links: [
        {
          title: 'Payment Systems Course on Coursera',
          url: 'https://www.coursera.org/learn/payment-systems'
        },
        {
          title: 'Stripe API Documentation',
          url: 'https://stripe.com/docs/api'
        }
      ],
      quizAvailable: true
    },
    'microservices-design-patterns': {
      title: 'Microservices Design Patterns',
      description: 'Explore architectural patterns for building scalable microservices in banking systems. Learn about service decomposition, inter-service communication, data management, and resilience patterns.',
      image: 'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
      sections: [
        {
          title: 'Service Decomposition Strategies',
          content: 'Learn to break down monolithic banking applications into microservices based on business capabilities, domain-driven design principles, and bounded contexts. Each service should own its data and have a clear business purpose.'
        },
        {
          title: 'Communication Patterns',
          content: 'Implement synchronous communication using REST or gRPC for request-response scenarios, and asynchronous messaging using event-driven patterns for loose coupling and better scalability in transaction processing systems.'
        },
        {
          title: 'Data Management in Microservices',
          content: 'Apply the Database per Service pattern to ensure data independence. Use SAGA patterns for distributed transactions, implement CQRS for read-write separation, and maintain data consistency using eventual consistency principles.'
        }
      ],
      external_links: [
        {
          title: 'Microservices Architecture on Coursera',
          url: 'https://www.coursera.org/learn/microservices-architecture'
        },
        {
          title: 'Microservices.io Patterns',
          url: 'https://microservices.io/patterns/'
        }
      ],
      quizAvailable: true
    },
    'apache-kafka-financial': {
      title: 'Apache Kafka for Financial Data',
      description: 'Master Apache Kafka for real-time transaction processing in banking systems. Learn about event streaming, data pipelines, and building scalable, fault-tolerant systems for credit card transaction processing.',
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
      sections: [
        {
          title: 'Kafka Architecture for Banking',
          content: 'Kafka provides a distributed, fault-tolerant platform for handling millions of credit card transactions per second. Understand topics, partitions, producers, consumers, and broker clusters for building reliable financial data pipelines.'
        },
        {
          title: 'Transaction Processing Patterns',
          content: 'Implement exactly-once semantics for critical financial transactions using idempotent producers and transactional consumers. Design partition strategies based on card numbers or merchant IDs for optimal performance and ordering guarantees.'
        },
        {
          title: 'Stream Processing with Kafka Streams',
          content: 'Build real-time fraud detection systems using Kafka Streams. Perform stateful operations like aggregations and joins on streaming transaction data. Implement windowing operations for time-based analytics and anomaly detection.'
        }
      ],
      external_links: [
        {
          title: 'Apache Kafka Course on Coursera',
          url: 'https://www.coursera.org/learn/apache-kafka'
        },
        {
          title: 'Kafka Documentation',
          url: 'https://kafka.apache.org/documentation/'
        }
      ],
      quizAvailable: true
    }
  };

  const key = topicTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').substring(0, 30);

  return mockData[key] || {
    title: topicTitle,
    description: 'This is a comprehensive course module designed specifically for senior software engineers working in the banking and credit card domain. The content covers industry best practices, security standards, and technical implementation details.',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800&h=400&fit=crop',
    sections: [
      {
        title: 'Introduction',
        content: 'This module provides essential knowledge and practical skills needed for implementing secure and scalable solutions in financial services.'
      },
      {
        title: 'Key Concepts',
        content: 'Learn the fundamental principles and advanced techniques used by leading financial institutions worldwide.'
      },
      {
        title: 'Implementation',
        content: 'Apply your knowledge through real-world examples and best practices from the banking industry.'
      }
    ],
    external_links: [
      {
        title: 'Course on Coursera',
        url: 'https://www.coursera.org/'
      },
      {
        title: 'Course on Udemy',
        url: 'https://www.udemy.com/'
      }
    ],
    quizAvailable: true
  };
};

const TopicDetailView: React.FC<TopicDetailViewProps> = ({
  courseTitle,
  topicTitle,
  onBack,
  onComplete
}) => {
  const [topicContent, setTopicContent] = useState<TopicContent | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTopicContent = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 800));
        const mockContent = getMockTopicContent(courseTitle, topicTitle);
        setTopicContent(mockContent);
      } catch (error) {
        console.error('Error fetching topic content:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTopicContent();
  }, [courseTitle, topicTitle]);

  if (isLoading) {
    return (
      <div className="py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-1/3 mb-8"></div>
            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <div className="h-6 bg-gray-700 rounded w-3/4 mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-700 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!topicContent) {
    return (
      <div className="py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">Topic content not found.</p>
            <button
              onClick={onBack}
              className="mt-4 text-lime-500 hover:text-lime-400 transition-colors"
            >
              Go back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center mb-6">
          <button
            onClick={onBack}
            className="text-gray-400 hover:text-white mr-4 transition-colors"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white">{topicContent.title}</h1>
            <p className="text-gray-400 mt-1">{courseTitle}</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg overflow-hidden mb-6 border border-gray-700">
          <img
            src={topicContent.image}
            alt={topicContent.title}
            className="w-full h-64 object-cover"
          />
        </div>

        <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-4">Overview</h2>
          <p className="text-gray-300 leading-relaxed mb-6" style={{ lineHeight: '1.8' }}>
            {topicContent.description}
          </p>

          {topicContent.sections && topicContent.sections.length > 0 && (
            <div className="space-y-6">
              {topicContent.sections.map((section, index) => (
                <div key={index} className="border-l-4 border-lime-500 pl-6">
                  <h3 className="text-lg font-semibold text-white mb-3">
                    {section.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed" style={{ lineHeight: '1.8' }}>
                    {section.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {topicContent.external_links && topicContent.external_links.length > 0 && (
          <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
            <h2 className="text-lg font-semibold text-white mb-4">External Resources</h2>
            <div className="space-y-3">
              {topicContent.external_links.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center p-4 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors group"
                >
                  <ExternalLink className="h-5 w-5 text-lime-500 mr-3 flex-shrink-0" />
                  <span className="text-white group-hover:text-lime-500 transition-colors">
                    {link.title}
                  </span>
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="text-center">
          <button
            onClick={onComplete}
            disabled={!topicContent.quizAvailable}
            className={`px-8 py-3 rounded-lg font-medium transition-colors ${
              topicContent.quizAvailable
                ? 'bg-lime-500 hover:bg-lime-600 text-white'
                : 'bg-gray-600 text-gray-400 cursor-not-allowed'
            }`}
          >
            {topicContent.quizAvailable ? 'Complete Module & Take Quiz' : 'Quiz Not Available'}
          </button>
          {!topicContent.quizAvailable && (
            <p className="text-gray-400 text-sm mt-2">
              Quiz is not available for this topic
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopicDetailView;
