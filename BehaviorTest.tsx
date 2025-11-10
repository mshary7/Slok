import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { ArrowRight, RotateCcw } from "lucide-react";
import { useState } from "react";

interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    score: number;
  }[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "كيف تتعامل مع الواجبات المدرسية؟",
    options: [
      { text: "أنجزها بكل اهتمام والتزام", score: 10 },
      { text: "أحاول إنجازها لكن أحيانًا أتأخر", score: 6 },
      { text: "أنجزها بسرعة دون اهتمام", score: 3 },
    ],
  },
  {
    id: 2,
    question: "كيف تتعامل مع زملائك في الفصل؟",
    options: [
      { text: "أحترمهم وأساعدهم دائمًا", score: 10 },
      { text: "أتعامل معهم بشكل عادي", score: 6 },
      { text: "أحيانًا أسخر منهم", score: 3 },
    ],
  },
  {
    id: 3,
    question: "هل تحافظ على نظافة الفصل والمدرسة؟",
    options: [
      { text: "نعم، أحافظ عليها دائمًا وأساعد في تنظيفها", score: 10 },
      { text: "أحاول الحفاظ عليها", score: 6 },
      { text: "لا أهتم بالنظافة كثيرًا", score: 3 },
    ],
  },
  {
    id: 4,
    question: "كيف تتعامل مع المعلمين؟",
    options: [
      { text: "أحترمهم وأستمع لهم باهتمام", score: 10 },
      { text: "أحترمهم لكن أحيانًا أشرد", score: 6 },
      { text: "لا أهتم بما يقولونه", score: 3 },
    ],
  },
  {
    id: 5,
    question: "هل تحضر إلى المدرسة في الوقت المحدد؟",
    options: [
      { text: "نعم، دائمًا في الوقت المحدد", score: 10 },
      { text: "أحيانًا أتأخر قليلاً", score: 6 },
      { text: "أتأخر كثيرًا", score: 3 },
    ],
  },
  {
    id: 6,
    question: "كيف تتعامل مع الأخطاء عندما تخطئ؟",
    options: [
      { text: "أعترف بخطئي وأحاول تصحيحه", score: 10 },
      { text: "أحيانًا أعترف بخطئي", score: 6 },
      { text: "أنكر خطئي", score: 3 },
    ],
  },
  {
    id: 7,
    question: "هل تساعد زملاءك الذين يحتاجون إلى مساعدة؟",
    options: [
      { text: "نعم، أساعدهم بكل سرور", score: 10 },
      { text: "أساعدهم أحيانًا", score: 6 },
      { text: "لا أساعدهم", score: 3 },
    ],
  },
  {
    id: 8,
    question: "كيف تتعامل مع ممتلكات الآخرين؟",
    options: [
      { text: "أحترمها وأعتني بها كأنها ملكي", score: 10 },
      { text: "أحاول الاعتناء بها", score: 6 },
      { text: "لا أهتم بها", score: 3 },
    ],
  },
  {
    id: 9,
    question: "هل تتحدث بصدق دائمًا؟",
    options: [
      { text: "نعم، الصدق مبدأي الأساسي", score: 10 },
      { text: "أحاول أن أكون صادقًا", score: 6 },
      { text: "أحيانًا أكذب", score: 3 },
    ],
  },
  {
    id: 10,
    question: "كيف تشعر تجاه قيم المدرسة والانضباط؟",
    options: [
      { text: "أؤمن بها تمامًا وأطبقها", score: 10 },
      { text: "أحاول تطبيقها", score: 6 },
      { text: "لا أهتم بها", score: 3 },
    ],
  },
];

interface ResultType {
  level: string;
  message: string;
  color: string;
}

const getResult = (score: number): ResultType => {
  if (score >= 85) {
    return {
      level: "سلوكك مميز جداً",
      message: "أنت قدوة حسنة! استمر في هذا المسار الرائع.",
      color: "text-green-700",
    };
  } else if (score >= 70) {
    return {
      level: "سلوكك جيد جداً",
      message: "أنت على الطريق الصحيح! حاول تحسين بعض الجوانب.",
      color: "text-blue-700",
    };
  } else if (score >= 55) {
    return {
      level: "سلوكك جيد",
      message: "بحاجة إلى تحسين بسيط. استمر بالتعلم.",
      color: "text-yellow-700",
    };
  } else {
    return {
      level: "بحاجة إلى تحسين",
      message: "ركز على تحسين سلوكك والالتزام بقيم المدرسة.",
      color: "text-orange-700",
    };
  }
};

export default function BehaviorTest() {
  const [, navigate] = useLocation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = questions[currentIndex];
  const totalScore = answers.reduce((sum, score) => sum + score, 0);
  const result = getResult(totalScore);

  const handleAnswerClick = (score: number) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setAnswers([]);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div className="min-h-screen bg-white">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
          <div className="container max-w-4xl mx-auto px-4 py-6">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-slate-900 hover:text-slate-600 transition mb-4"
            >
              <ArrowRight className="w-5 h-5" />
              العودة للرئيسية
            </button>
            <h1 className="text-3xl font-bold text-slate-900">نتيجة اختبارك</h1>
          </div>
        </header>

        <main className="container max-w-4xl mx-auto px-4 py-12">
          <Card className="p-12 text-center border border-slate-200 shadow-sm">
            <h2 className={`text-4xl font-bold mb-4 ${result.color}`}>
              {result.level}
            </h2>
            <div className="text-5xl font-bold text-slate-900 mb-6">
              {totalScore} / 100
            </div>
            <p className="text-lg text-slate-600 mb-12">{result.message}</p>

            <div className="flex gap-4 flex-col sm:flex-row">
              <Button
                onClick={handleReset}
                variant="outline"
                className="flex-1 flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                إعادة الاختبار
              </Button>
              <Button
                onClick={() => navigate("/")}
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white"
              >
                العودة للرئيسية
              </Button>
            </div>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container max-w-4xl mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-slate-900 hover:text-slate-600 transition mb-4"
          >
            <ArrowRight className="w-5 h-5" />
            العودة للرئيسية
          </button>
          <h1 className="text-3xl font-bold text-slate-900">اختبر سلوكك</h1>
        </div>
      </header>

      <main className="container max-w-4xl mx-auto px-4 py-12">
        <div className="mb-12">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-semibold text-slate-600">
              السؤال {currentIndex + 1} من {questions.length}
            </span>
            <span className="text-sm text-slate-500">
              {Math.round(((currentIndex + 1) / questions.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-slate-900 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((currentIndex + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        <Card className="p-8 mb-8 border border-slate-200 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-right">
            {currentQuestion.question}
          </h2>

          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswerClick(option.score)}
                className="w-full text-right px-4 py-4 rounded-lg bg-white border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all duration-200 text-slate-900 font-medium"
              >
                {option.text}
              </button>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}
