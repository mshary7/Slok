import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { ArrowRight, CheckCircle, AlertCircle } from "lucide-react";
import { useState } from "react";

interface Situation {
  id: number;
  question: string;
  correctAnswer: string;
  correctMessage: string;
  wrongMessage: string;
}

const situations: Situation[] = [
  {
    id: 1,
    question: "رأيت زميلك يرمي نفاية في الفصل، ماذا تفعل؟",
    correctAnswer: "تنبهه بلطف وتطلب منه رمي النفاية في سلة المهملات",
    correctMessage: "✓ تصرف صحيح! هذا يدل على سلوك مميز.",
    wrongMessage: "✗ فكر أكثر، النصيحة بلطف أفضل.",
  },
  {
    id: 2,
    question: "شخص يتأخر عن الطابور كل يوم، كيف تنصحه؟",
    correctAnswer: "تحدثه برفق وتشرح له أهمية الانضباط",
    correctMessage: "✓ تصرف صحيح! أنت تساهم في نشر الانضباط.",
    wrongMessage: "✗ فكر أكثر، النصيحة بحكمة أهم.",
  },
  {
    id: 3,
    question: "معلمك طلب منك مساعدة زميل متأخر دراسيًا، ماذا تفعل؟",
    correctAnswer: "توافق بحماس وتساعده بصبر",
    correctMessage: "✓ تصرف صحيح! التعاون من أجمل القيم.",
    wrongMessage: "✗ فكر أكثر، مساعدة الآخرين تعكس قوتك.",
  },
  {
    id: 4,
    question: "رأيت طالبًا يقول كذبة، كيف تتعامل معه؟",
    correctAnswer: "تنبهه بحكمة على أهمية الصدق",
    correctMessage: "✓ تصرف صحيح! الصدق أساس الثقة.",
    wrongMessage: "✗ فكر أكثر، الصدق مهم جداً.",
  },
  {
    id: 5,
    question: "زميلك نسي واجبه المدرسي، كيف تساعده؟",
    correctAnswer: "تشجعه على إخبار المعلم والالتزام مستقبلاً",
    correctMessage: "✓ تصرف صحيح! التشجيع مهم.",
    wrongMessage: "✗ فكر أكثر، الدعم أفضل من التجاهل.",
  },
  {
    id: 6,
    question: "لاحظت أن الفصل غير نظيف، ماذا تفعل؟",
    correctAnswer: "تبادر بتنظيف الفصل وتشجع زملاءك",
    correctMessage: "✓ تصرف صحيح! النظافة مسؤولية الجميع.",
    wrongMessage: "✗ فكر أكثر، النظافة مهمة.",
  },
  {
    id: 7,
    question: "معلمك أخطأ في حل مسألة، كيف تتصرف؟",
    correctAnswer: "تخبره بأدب واحترام عن الخطأ",
    correctMessage: "✓ تصرف صحيح! الاحترام دائماً.",
    wrongMessage: "✗ فكر أكثر، احترم المعلم دائماً.",
  },
  {
    id: 8,
    question: "زميلك يسخر من طالب آخر، ماذا تفعل؟",
    correctAnswer: "تطلب منه التوقف وتدافع عن الطالب",
    correctMessage: "✓ تصرف صحيح! الدفاع عن الآخرين نبيل.",
    wrongMessage: "✗ فكر أكثر، السخرية تؤذي.",
  },
  {
    id: 9,
    question: "وجدت محفظة زميلك في الفصل، ماذا تفعل؟",
    correctAnswer: "تعيدها له فورًا",
    correctMessage: "✓ تصرف صحيح! الأمانة مهمة.",
    wrongMessage: "✗ فكر أكثر، الأمانة أساس الثقة.",
  },
  {
    id: 10,
    question: "معك واجب صعب، كيف تتعامل معه؟",
    correctAnswer: "تحاول حله بنفسك ثم تطلب المساعدة",
    correctMessage: "✓ تصرف صحيح! المثابرة مهمة.",
    wrongMessage: "✗ فكر أكثر، المحاولة تعلمك الكثير.",
  },
  {
    id: 11,
    question: "زميلك حزين ويريد أن يتحدث معك، ماذا تفعل؟",
    correctAnswer: "تستمع له باهتمام وتحاول مساعدته",
    correctMessage: "✓ تصرف صحيح! الاستماع مهم.",
    wrongMessage: "✗ فكر أكثر، الاستماع يقوي العلاقات.",
  },
  {
    id: 12,
    question: "رأيت طالبًا يرتدي ملابس غير نظيفة، كيف تتعامل؟",
    correctAnswer: "تحدثه برفق عن أهمية النظافة",
    correctMessage: "✓ تصرف صحيح! النصيحة بلطف أفضل.",
    wrongMessage: "✗ فكر أكثر، النظافة مهمة.",
  },
  {
    id: 13,
    question: "معلمك أعطاك درجة منخفضة، كيف تتعامل معها؟",
    correctAnswer: "تقبلها وتحاول تحسين أدائك",
    correctMessage: "✓ تصرف صحيح! الفشل درس.",
    wrongMessage: "✗ فكر أكثر، التحسن يأتي من الفشل.",
  },
  {
    id: 14,
    question: "زميلك يريد أن يغش في الاختبار، كيف تتصرف؟",
    correctAnswer: "تنصحه بعدم الغش وتشجعه على الاعتماد على نفسه",
    correctMessage: "✓ تصرف صحيح! الأمانة أساسية.",
    wrongMessage: "✗ فكر أكثر، الغش يقلل قيمتك.",
  },
  {
    id: 15,
    question: "لاحظت أن زميلك يتنمر على طالب ضعيف، ماذا تفعل؟",
    correctAnswer: "تخبر المعلم أو الموجه الطلابي",
    correctMessage: "✓ تصرف صحيح! الإبلاغ يحمي الآخرين.",
    wrongMessage: "✗ فكر أكثر، التنمر خطير.",
  },
];

export default function DailySituations() {
  const [, navigate] = useLocation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const currentSituation = situations[currentIndex];

  const handleAnswerClick = (answer: string) => {
    setSelectedAnswer(answer);
    setIsCorrect(answer === currentSituation.correctAnswer);
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentIndex < situations.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      navigate("/");
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container max-w-4xl mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-slate-900 hover:text-slate-600 transition mb-4"
          >
            <ArrowRight className="w-5 h-5" />
            العودة للرئيسية
          </button>
          <h1 className="text-3xl font-bold text-slate-900">المواقف اليومية</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-4xl mx-auto px-4 py-12">
        {/* Progress */}
        <div className="mb-12">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-semibold text-slate-600">
              الموقف {currentIndex + 1} من {situations.length}
            </span>
            <span className="text-sm text-slate-500">
              {Math.round(((currentIndex + 1) / situations.length) * 100)}%
            </span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-slate-900 h-2 rounded-full transition-all duration-300"
              style={{
                width: `${((currentIndex + 1) / situations.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Question Card */}
        <Card className="p-8 mb-8 border border-slate-200 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-8 text-right">
            {currentSituation.question}
          </h2>

          {/* Answers */}
          <div className="space-y-3 mb-8">
            {[
              currentSituation.correctAnswer,
              currentSituation.wrongMessage.substring(
                currentSituation.wrongMessage.indexOf("✗") + 2
              ),
            ].map((answer, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswerClick(answer)}
                disabled={showFeedback}
                className={`w-full text-right px-4 py-4 rounded-lg transition-all duration-200 border-2 font-medium ${
                  selectedAnswer === answer
                    ? isCorrect
                      ? "bg-green-50 border-green-300 text-green-900"
                      : "bg-red-50 border-red-300 text-red-900"
                    : "bg-white border-slate-200 hover:border-slate-300 text-slate-900"
                } ${showFeedback ? "cursor-not-allowed" : "cursor-pointer"}`}
              >
                {answer}
              </button>
            ))}
          </div>

          {/* Feedback */}
          {showFeedback && (
            <div
              className={`p-4 rounded-lg flex items-start gap-3 ${
                isCorrect
                  ? "bg-green-50 border border-green-200"
                  : "bg-red-50 border border-red-200"
              }`}
            >
              {isCorrect ? (
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              )}
              <p
                className={`text-sm font-medium text-right ${
                  isCorrect ? "text-green-900" : "text-red-900"
                }`}
              >
                {isCorrect
                  ? currentSituation.correctMessage
                  : currentSituation.wrongMessage}
              </p>
            </div>
          )}
        </Card>

        {/* Navigation */}
        <div className="flex gap-4">
          <Button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            variant="outline"
            className="flex-1"
          >
            السابق
          </Button>

          {showFeedback && (
            <Button
              onClick={handleNext}
              className="flex-1 bg-slate-900 hover:bg-slate-800 text-white"
            >
              {currentIndex === situations.length - 1 ? "انتهى" : "التالي"}
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}
