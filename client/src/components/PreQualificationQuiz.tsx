import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle, AlertCircle, X, ArrowRight, ArrowLeft } from 'lucide-react';
import { analytics } from '@/lib/analytics';

interface PreQualificationQuizProps {
  onClose: () => void;
}

interface Question {
  id: string;
  question: string;
  options: { value: string; label: string; points: number }[];
}

const questions: Question[] = [
  {
    id: 'experience',
    question: 'How many years of B2B SaaS lead generation experience does your agency have?',
    options: [
      { value: 'none', label: 'Less than 1 year', points: 0 },
      { value: '1-2', label: '1-2 years', points: 1 },
      { value: '3-5', label: '3-5 years', points: 2 },
      { value: '5+', label: '5+ years', points: 3 }
    ]
  },
  {
    id: 'bant',
    question: 'Does your agency have experience with BANT qualification methodology?',
    options: [
      { value: 'no', label: 'No experience', points: 0 },
      { value: 'basic', label: 'Basic understanding', points: 1 },
      { value: 'experienced', label: 'Experienced, used occasionally', points: 2 },
      { value: 'expert', label: 'Expert, use it consistently', points: 3 }
    ]
  },
  {
    id: 'capacity',
    question: 'What is your realistic monthly SQL delivery capacity?',
    options: [
      { value: 'low', label: 'Less than 10 SQLs/month', points: 0 },
      { value: 'medium', label: '10-20 SQLs/month', points: 1 },
      { value: 'good', label: '20-40 SQLs/month', points: 2 },
      { value: 'high', label: '40+ SQLs/month', points: 3 }
    ]
  },
  {
    id: 'vertical',
    question: 'Do you have experience in construction industry or construction tech?',
    options: [
      { value: 'no', label: 'No experience', points: 0 },
      { value: 'adjacent', label: 'Adjacent industries (real estate, engineering)', points: 1 },
      { value: 'some', label: 'Some construction experience', points: 2 },
      { value: 'extensive', label: 'Extensive construction tech experience', points: 3 }
    ]
  },
  {
    id: 'compliance',
    question: 'How does your agency handle data privacy compliance (GDPR, CCPA)?',
    options: [
      { value: 'unaware', label: 'Not familiar with requirements', points: 0 },
      { value: 'learning', label: 'Learning and implementing', points: 1 },
      { value: 'compliant', label: 'Fully compliant processes', points: 2 },
      { value: 'certified', label: 'Certified and audited', points: 3 }
    ]
  }
];

export default function PreQualificationQuiz({ onClose }: PreQualificationQuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const score = calculateScore();
      const maxScore = questions.length * 3;
      const recommendation = getRecommendation(score);
      analytics.trackQuizCompleted(score, maxScore, recommendation.status);
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateScore = () => {
    let totalPoints = 0;
    Object.entries(answers).forEach(([questionId, answerValue]) => {
      const question = questions.find(q => q.id === questionId);
      const option = question?.options.find(o => o.value === answerValue);
      if (option) {
        totalPoints += option.points;
      }
    });
    return totalPoints;
  };

  const getRecommendation = (score: number) => {
    const maxScore = questions.length * 3;
    const percentage = (score / maxScore) * 100;

    if (percentage >= 80) {
      return {
        status: 'excellent',
        icon: <CheckCircle2 className="h-16 w-16 text-primary" />,
        title: 'Excellent Fit!',
        message: 'Your agency appears to be an excellent match for this partnership. You have the experience, capacity, and compliance framework we\'re looking for.',
        action: 'We strongly encourage you to submit a full proposal. Click the button below to get started.',
        color: 'text-primary'
      };
    } else if (percentage >= 60) {
      return {
        status: 'good',
        icon: <AlertCircle className="h-16 w-16 text-yellow-500" />,
        title: 'Good Potential',
        message: 'Your agency shows good potential for this partnership. While you may not check every box, we\'d still like to learn more about your capabilities.',
        action: 'Consider submitting a proposal highlighting your strengths and how you plan to address any gaps.',
        color: 'text-yellow-500'
      };
    } else {
      return {
        status: 'developing',
        icon: <XCircle className="h-16 w-16 text-red-500" />,
        title: 'May Need More Development',
        message: 'Based on your responses, your agency may need additional experience or capabilities before being a strong fit for this program.',
        action: 'We recommend building more B2B SaaS lead generation experience and BANT expertise before applying. Feel free to reach out with questions.',
        color: 'text-red-500'
      };
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentAnswer = answers[questions[currentQuestion]?.id];

  if (showResults) {
    const score = calculateScore();
    const recommendation = getRecommendation(score);

    return (
      <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 overflow-y-auto">
        <div className="min-h-screen px-4 py-8 flex items-center justify-center">
          <Card className="max-w-2xl w-full bg-card border-border">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-2xl">Assessment Results</CardTitle>
                  <CardDescription className="mt-2">
                    Based on your responses
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="text-foreground/60 hover:text-foreground"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center text-center space-y-4">
                {recommendation.icon}
                <h3 className={`text-2xl font-bold ${recommendation.color}`}>
                  {recommendation.title}
                </h3>
                <p className="text-foreground/80 max-w-lg">
                  {recommendation.message}
                </p>
                <div className="bg-muted/50 p-4 rounded-lg w-full">
                  <p className="text-sm text-foreground/70">
                    <strong>Your Score:</strong> {score} out of {questions.length * 3} points
                  </p>
                </div>
              </div>

              <div className="border-t border-border pt-6">
                <h4 className="font-semibold mb-3">Next Steps:</h4>
                <p className="text-foreground/70 mb-4">
                  {recommendation.action}
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={onClose}
                    className="flex-1"
                  >
                    Close
                  </Button>
                  {recommendation.status !== 'developing' && (
                    <Button
                      onClick={() => {
                        analytics.trackEmailClick('quiz');
                        window.location.href = 'mailto:partnerships@contechhq.com?subject=RFP Submission: Lead Generation Agency Partnership';
                        onClose();
                      }}
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Email Proposal
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen px-4 py-8 flex items-center justify-center">
        <Card className="max-w-2xl w-full bg-card border-border">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-2xl">Pre-Qualification Assessment</CardTitle>
                <CardDescription className="mt-2">
                  Question {currentQuestion + 1} of {questions.length}
                </CardDescription>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  if (!showResults) {
                    analytics.trackQuizAbandoned(currentQuestion + 1, questions.length);
                  }
                  onClose();
                }}
                className="text-foreground/60 hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="mt-4">
              <Progress value={progress} className="h-2" />
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">
                {questions[currentQuestion].question}
              </h3>
              <RadioGroup value={currentAnswer} onValueChange={handleAnswer}>
                <div className="space-y-3">
                  {questions[currentQuestion].options.map((option) => (
                    <div
                      key={option.value}
                      className="flex items-center space-x-3 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                      onClick={() => handleAnswer(option.value)}
                    >
                      <RadioGroupItem value={option.value} id={option.value} />
                      <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            <div className="flex items-center justify-between pt-4">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Previous
              </Button>
              <Button
                onClick={handleNext}
                disabled={!currentAnswer}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {currentQuestion === questions.length - 1 ? 'See Results' : 'Next'}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
