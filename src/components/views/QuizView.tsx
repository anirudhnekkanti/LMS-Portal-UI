import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, XCircle, Award, Home, RotateCcw } from 'lucide-react';

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface QuizData {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  passingScore: number;
}

interface QuizViewProps {
  courseTitle: string;
  topicTitle: string;
  onBack: () => void;
  onComplete: (score: number, passed: boolean) => void;
  onReviewCourse: () => void;
}

const getMockQuizData = (courseTitle: string, topicTitle: string): QuizData => {
  const quizzes: { [key: string]: QuizData } = {
    'pci-dss-compliance': {
      id: 'pci-dss-quiz',
      title: 'PCI DSS Compliance Quiz',
      description: 'Test your understanding of PCI DSS compliance requirements',
      passingScore: 70,
      questions: [
        {
          id: 1,
          question: 'How many main requirements are there in the PCI DSS framework?',
          options: ['6 requirements', '10 requirements', '12 requirements', '15 requirements'],
          correctAnswer: 2,
          explanation: 'PCI DSS consists of 12 requirements organized into 6 main security goals to protect cardholder data.'
        },
        {
          id: 2,
          question: 'What type of data is considered "cardholder data" under PCI DSS?',
          options: [
            'Only credit card numbers',
            'Credit card numbers and CVV codes',
            'Primary Account Number (PAN), cardholder name, expiration date, and service code',
            'All customer information including addresses'
          ],
          correctAnswer: 2,
          explanation: 'Cardholder data includes the PAN along with cardholder name, expiration date, and service code. CVV/CVC codes are considered sensitive authentication data.'
        },
        {
          id: 3,
          question: 'Which encryption standard is required for transmitting cardholder data over public networks?',
          options: ['SSL 3.0', 'TLS 1.0 or higher', 'TLS 1.2 or higher', 'Any HTTPS connection'],
          correctAnswer: 2,
          explanation: 'PCI DSS requires TLS 1.2 or higher for encrypting cardholder data transmission over open, public networks. Older protocols like SSL and TLS 1.0/1.1 are no longer compliant.'
        },
        {
          id: 4,
          question: 'How often must organizations conduct vulnerability scans for PCI DSS compliance?',
          options: ['Monthly', 'Quarterly', 'Annually', 'After any significant change'],
          correctAnswer: 1,
          explanation: 'PCI DSS requires quarterly vulnerability scans by an Approved Scanning Vendor (ASV), as well as scans after any significant changes to the network.'
        }
      ]
    },
    'payment-gateway-integration': {
      id: 'payment-gateway-quiz',
      title: 'Payment Gateway Integration Quiz',
      description: 'Test your knowledge of payment gateway integration',
      passingScore: 70,
      questions: [
        {
          id: 1,
          question: 'What is the primary purpose of tokenization in payment processing?',
          options: [
            'To encrypt payment data',
            'To replace sensitive card data with a non-sensitive equivalent',
            'To speed up transactions',
            'To reduce transaction costs'
          ],
          correctAnswer: 1,
          explanation: 'Tokenization replaces sensitive card data with a unique identifier (token) that has no exploitable value, reducing PCI DSS compliance scope.'
        },
        {
          id: 2,
          question: 'What does 3D Secure authentication provide in online card transactions?',
          options: [
            'Additional layer of security by verifying cardholder identity',
            'Faster transaction processing',
            'Lower transaction fees',
            'Automatic fraud detection'
          ],
          correctAnswer: 0,
          explanation: '3D Secure adds an authentication step where the cardholder verifies their identity through their card issuer, reducing fraud and liability for merchants.'
        },
        {
          id: 3,
          question: 'Why is idempotency important in payment API requests?',
          options: [
            'To improve performance',
            'To prevent duplicate charges from network retries',
            'To reduce API costs',
            'To enable caching'
          ],
          correctAnswer: 1,
          explanation: 'Idempotency ensures that duplicate API requests (due to network issues or retries) do not result in duplicate charges to the customer.'
        },
        {
          id: 4,
          question: 'Which HTTP status code indicates a successful payment authorization?',
          options: ['200 OK', '201 Created', '202 Accepted', '204 No Content'],
          correctAnswer: 0,
          explanation: 'A 200 OK status typically indicates successful authorization, though some gateways may use 201 Created for newly created transactions.'
        }
      ]
    },
    'microservices-design-patterns': {
      id: 'microservices-quiz',
      title: 'Microservices Design Patterns Quiz',
      description: 'Test your understanding of microservices architecture',
      passingScore: 70,
      questions: [
        {
          id: 1,
          question: 'What is the main benefit of the "Database per Service" pattern?',
          options: [
            'Reduced storage costs',
            'Easier data backup',
            'Service independence and loose coupling',
            'Improved query performance'
          ],
          correctAnswer: 2,
          explanation: 'The Database per Service pattern ensures each microservice has its own database, enabling independent development, deployment, and scaling without tight coupling.'
        },
        {
          id: 2,
          question: 'Which pattern should be used for maintaining data consistency across multiple microservices?',
          options: [
            'Two-phase commit',
            'SAGA pattern',
            'Event sourcing',
            'Database replication'
          ],
          correctAnswer: 1,
          explanation: 'The SAGA pattern manages distributed transactions through a sequence of local transactions, with compensating transactions for rollback, making it suitable for microservices.'
        },
        {
          id: 3,
          question: 'What is the purpose of the API Gateway pattern in microservices?',
          options: [
            'To store API documentation',
            'To provide a single entry point for all client requests',
            'To host microservices',
            'To manage databases'
          ],
          correctAnswer: 1,
          explanation: 'An API Gateway provides a single entry point for clients, handling routing, authentication, rate limiting, and request aggregation to simplify client interactions.'
        },
        {
          id: 4,
          question: 'In banking systems, why is CQRS (Command Query Responsibility Segregation) particularly useful?',
          options: [
            'It reduces development time',
            'It allows optimizing read and write operations independently',
            'It eliminates the need for databases',
            'It automatically scales services'
          ],
          correctAnswer: 1,
          explanation: 'CQRS separates read and write models, allowing each to be optimized independently - critical for banking where transaction writes must be consistent but reads need high performance.'
        }
      ]
    },
    'apache-kafka-financial': {
      id: 'kafka-quiz',
      title: 'Apache Kafka for Financial Systems Quiz',
      description: 'Test your knowledge of Kafka for transaction processing',
      passingScore: 70,
      questions: [
        {
          id: 1,
          question: 'What semantic does Kafka provide for critical financial transactions?',
          options: [
            'At-most-once',
            'At-least-once',
            'Exactly-once',
            'Best-effort'
          ],
          correctAnswer: 2,
          explanation: 'Kafka provides exactly-once semantics (EOS) using idempotent producers and transactional APIs, ensuring each transaction is processed exactly once - critical for financial systems.'
        },
        {
          id: 2,
          question: 'How should partition keys be chosen for credit card transactions?',
          options: [
            'Random distribution',
            'By transaction amount',
            'By card number or customer ID for ordering guarantees',
            'By timestamp'
          ],
          correctAnswer: 2,
          explanation: 'Using card number or customer ID as partition keys ensures all transactions for a specific card are processed in order within the same partition, maintaining transaction sequence.'
        },
        {
          id: 3,
          question: 'What is Kafka Streams primarily used for in financial applications?',
          options: [
            'Storing transaction data',
            'Real-time stream processing and analytics',
            'Batch processing',
            'Data archival'
          ],
          correctAnswer: 1,
          explanation: 'Kafka Streams enables real-time processing of streaming transaction data for applications like fraud detection, analytics, and real-time notifications.'
        },
        {
          id: 4,
          question: 'Why is the replication factor important in Kafka for banking systems?',
          options: [
            'To increase processing speed',
            'To ensure fault tolerance and data durability',
            'To reduce storage costs',
            'To simplify configuration'
          ],
          correctAnswer: 1,
          explanation: 'Replication factor ensures that transaction data is copied across multiple brokers, providing fault tolerance and preventing data loss in case of broker failures.'
        }
      ]
    }
  };

  const key = topicTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').substring(0, 30);

  return quizzes[key] || {
    id: 'default-quiz',
    title: `${topicTitle} Quiz`,
    description: `Test your understanding of ${topicTitle}`,
    passingScore: 70,
    questions: [
      {
        id: 1,
        question: 'What is a key principle of secure software development in financial services?',
        options: [
          'Speed over security',
          'Security by obscurity',
          'Defense in depth and least privilege',
          'Single point of security'
        ],
        correctAnswer: 2,
        explanation: 'Defense in depth and least privilege are fundamental security principles, ensuring multiple layers of security and minimal access rights.'
      },
      {
        id: 2,
        question: 'Why is encryption important for financial data?',
        options: [
          'To compress data',
          'To protect sensitive information from unauthorized access',
          'To speed up transactions',
          'To reduce storage costs'
        ],
        correctAnswer: 1,
        explanation: 'Encryption protects sensitive financial data from unauthorized access, ensuring confidentiality during storage and transmission.'
      },
      {
        id: 3,
        question: 'What is the purpose of audit logging in banking systems?',
        options: [
          'To improve performance',
          'To track and review all system activities for compliance and security',
          'To reduce storage needs',
          'To speed up transactions'
        ],
        correctAnswer: 1,
        explanation: 'Audit logging records all system activities, enabling compliance verification, security monitoring, and forensic investigation when needed.'
      }
    ]
  };
};

const QuizView: React.FC<QuizViewProps> = ({ courseTitle, topicTitle, onBack, onComplete, onReviewCourse }) => {
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchQuizData = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 600));
        const mockQuiz = getMockQuizData(courseTitle, topicTitle);
        setQuizData(mockQuiz);
        setSelectedAnswers(new Array(mockQuiz.questions.length).fill(-1));
      } catch (error) {
        console.error('Error fetching quiz data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuizData();
  }, [courseTitle, topicTitle]);

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < (quizData?.questions.length || 0) - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmitQuiz = async () => {
    if (!quizData) return;

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowResults(true);
    } catch (error) {
      console.error('Error submitting quiz:', error);
    }
  };

  const handleRetakeQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers(new Array(quizData!.questions.length).fill(-1));
    setShowResults(false);
  };

  const calculateScore = () => {
    if (!quizData) return 0;

    const correctAnswers = selectedAnswers.reduce((count, answer, index) => {
      return answer === quizData.questions[index].correctAnswer ? count + 1 : count;
    }, 0);

    return Math.round((correctAnswers / quizData.questions.length) * 100);
  };

  const score = calculateScore();
  const passed = score >= (quizData?.passingScore || 70);
  const correctCount = selectedAnswers.filter((answer, index) =>
    quizData && answer === quizData.questions[index].correctAnswer
  ).length;
  const incorrectCount = selectedAnswers.filter((answer, index) =>
    quizData && answer !== quizData.questions[index].correctAnswer && answer !== -1
  ).length;

  if (isLoading) {
    return (
      <div className="py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-700 rounded w-1/3 mb-8"></div>
            <div className="bg-gray-800 rounded-lg p-6">
              <div className="h-6 bg-gray-700 rounded w-3/4 mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-700 rounded w-full"></div>
                <div className="h-4 bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-700 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!quizData) {
    return (
      <div className="py-6">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">Quiz not found.</p>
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

  if (showResults) {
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
            <h1 className="text-2xl font-bold text-white">Quiz Results</h1>
          </div>

          <div className="bg-gray-800 rounded-lg p-8 mb-6 border border-gray-700 text-center">
            <div className="mb-6">
              {passed ? (
                score === 100 ? (
                  <>
                    <Award className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
                    <h2 className="text-3xl font-bold mb-2 text-yellow-400">Perfect Score!</h2>
                    <p className="text-gray-300 text-lg">Outstanding! You got all questions correct!</p>
                  </>
                ) : (
                  <>
                    <Award className="h-16 w-16 text-lime-500 mx-auto mb-4" />
                    <h2 className="text-3xl font-bold mb-2 text-lime-500">You Passed!</h2>
                    <p className="text-gray-300 text-lg">Congratulations on completing this module!</p>
                  </>
                )
              ) : (
                <>
                  <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold mb-2 text-red-500">Below Passing Score</h2>
                  <p className="text-gray-300 text-lg">Please review the material and retake the quiz.</p>
                </>
              )}
            </div>
            <div className="mb-6">
              <p className={`text-5xl font-bold mb-2 ${passed ? (score === 100 ? 'text-yellow-400' : 'text-lime-500') : 'text-red-500'}`}>
                {score}%
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-green-500">{correctCount}</p>
                <p className="text-gray-400">Correct</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-red-500">{incorrectCount}</p>
                <p className="text-gray-400">Incorrect</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{quizData.passingScore}%</p>
                <p className="text-gray-400">Required</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-800 rounded-lg border border-gray-700 mb-6">
            <div className="p-6 border-b border-gray-700">
              <h3 className="text-lg font-semibold text-white">Review Your Answers</h3>
            </div>
            <div className="divide-y divide-gray-700">
              {quizData.questions.map((question, index) => {
                const userAnswer = selectedAnswers[index];
                const isCorrect = userAnswer === question.correctAnswer;

                return (
                  <div key={question.id} className="p-6">
                    <div className="flex items-start space-x-3 mb-4">
                      {isCorrect ? (
                        <CheckCircle className="h-6 w-6 text-lime-500 flex-shrink-0 mt-1" />
                      ) : (
                        <XCircle className="h-6 w-6 text-red-500 flex-shrink-0 mt-1" />
                      )}
                      <div className="flex-1">
                        <h4 className="text-white font-medium mb-3">
                          Question {index + 1}: {question.question}
                        </h4>
                        <div className="space-y-2 mb-4">
                          {question.options.map((option, optionIndex) => (
                            <div
                              key={optionIndex}
                              className={`p-3 rounded-lg border ${
                                optionIndex === question.correctAnswer
                                  ? 'border-lime-500 bg-lime-500/10 text-lime-500'
                                  : optionIndex === userAnswer && !isCorrect
                                  ? 'border-red-500 bg-red-500/10 text-red-500'
                                  : 'border-gray-600 text-gray-300'
                              }`}
                            >
                              {option}
                              {optionIndex === question.correctAnswer && (
                                <span className="ml-2 text-sm font-medium">(Correct)</span>
                              )}
                              {optionIndex === userAnswer && !isCorrect && (
                                <span className="ml-2 text-sm font-medium">(Your answer)</span>
                              )}
                            </div>
                          ))}
                        </div>
                        <div className="bg-gray-700 rounded-lg p-4">
                          <p className="text-gray-300 text-sm">
                            <strong className="text-white">Explanation:</strong> {question.explanation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center gap-4">
            {passed ? (
              <>
                <button
                  onClick={() => onComplete(score, passed)}
                  className="bg-lime-500 hover:bg-lime-600 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center"
                >
                  <Home className="w-5 h-5 mr-2" />
                  Back to Home
                </button>
                <button
                  onClick={onReviewCourse}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Review Course
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleRetakeQuiz}
                  className="bg-lime-500 hover:bg-lime-600 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center"
                >
                  <RotateCcw className="w-5 h-5 mr-2" />
                  Retake Quiz
                </button>
                <button
                  onClick={() => onComplete(score, passed)}
                  className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center"
                >
                  <Home className="w-5 h-5 mr-2" />
                  Back to Home
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  const currentQ = quizData.questions[currentQuestion];
  const allQuestionsAnswered = selectedAnswers.every(answer => answer !== -1);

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
            <h1 className="text-2xl font-bold text-white">{quizData.title}</h1>
            <p className="text-gray-400 mt-1">{quizData.description}</p>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-4 mb-6 border border-gray-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white font-medium">
              Question {currentQuestion + 1} of {quizData.questions.length}
            </span>
            <span className="text-gray-400">
              {Math.round(((currentQuestion + 1) / quizData.questions.length) * 100)}% Complete
            </span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div
              className="bg-lime-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentQuestion + 1) / quizData.questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
          <h2 className="text-xl font-semibold text-white mb-6">
            {currentQ.question}
          </h2>
          <div className="space-y-3">
            {currentQ.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  selectedAnswers[currentQuestion] === index
                    ? 'border-lime-500 bg-lime-500/10 text-lime-500'
                    : 'border-gray-600 hover:border-gray-500 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <div className="flex items-center">
                  <div className={`w-4 h-4 rounded-full border-2 mr-3 flex-shrink-0 ${
                    selectedAnswers[currentQuestion] === index
                      ? 'border-lime-500 bg-lime-500'
                      : 'border-gray-500'
                  }`}>
                    {selectedAnswers[currentQuestion] === index && (
                      <div className="w-full h-full rounded-full bg-white scale-50"></div>
                    )}
                  </div>
                  {option}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="px-6 py-2 rounded-lg border border-gray-600 text-gray-300 hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Previous
          </button>

          <div className="flex space-x-2">
            {quizData.questions.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuestion(index)}
                className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                  index === currentQuestion
                    ? 'bg-lime-500 text-white'
                    : selectedAnswers[index] !== -1
                    ? 'bg-gray-600 text-white'
                    : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {currentQuestion === quizData.questions.length - 1 ? (
            <button
              onClick={handleSubmitQuiz}
              disabled={!allQuestionsAnswered}
              className="px-6 py-2 rounded-lg bg-lime-500 hover:bg-lime-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-medium transition-colors"
            >
              Submit Quiz
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={selectedAnswers[currentQuestion] === -1}
              className="px-6 py-2 rounded-lg bg-lime-500 hover:bg-lime-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-medium transition-colors"
            >
              Next
            </button>
          )}
        </div>

        {!allQuestionsAnswered && (
          <div className="mt-4 text-center">
            <p className="text-gray-400 text-sm">
              Please answer all questions before submitting the quiz
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizView;
