import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { ArrowRight, Heart, Users, Zap, BookOpen, Handshake, Shield } from "lucide-react";

interface Value {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const values: Value[] = [
  {
    id: 1,
    title: "احترام المعلم",
    description:
      "احترام المعلم أساس العملية التعليمية. المعلم هو القدوة والموجه.",
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    id: 2,
    title: "النظام",
    description:
      "النظام أساس نجاح أي مجتمع. الالتزام بالقوانين يضمن بيئة آمنة.",
    icon: <Shield className="w-6 h-6" />,
  },
  {
    id: 3,
    title: "النظافة",
    description:
      "النظافة من الإيمان. الحفاظ على نظافتنا ومدرستنا يعكس احترامنا.",
    icon: <Zap className="w-6 h-6" />,
  },
  {
    id: 4,
    title: "الصدق",
    description:
      "الصدق أساس الثقة والاحترام. الكلمة الصادقة تبني سمعة طيبة.",
    icon: <Heart className="w-6 h-6" />,
  },
  {
    id: 5,
    title: "التعاون",
    description:
      "التعاون يجعلنا أقوى. العمل معًا نحو هدف مشترك يحقق إنجازات أكبر.",
    icon: <Handshake className="w-6 h-6" />,
  },
  {
    id: 6,
    title: "الانضباط",
    description:
      "الانضباط الذاتي مفتاح النجاح. السيطرة على أنفسنا تعود بالفائدة.",
    icon: <Users className="w-6 h-6" />,
  },
];

export default function OurValues() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-slate-900 hover:text-slate-600 transition mb-4"
          >
            <ArrowRight className="w-5 h-5" />
            العودة للرئيسية
          </button>
          <h1 className="text-3xl font-bold text-slate-900">قيمنا الجميلة</h1>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((value) => (
            <Card
              key={value.id}
              className="p-6 border border-slate-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                <div className="text-slate-900 flex-shrink-0 mt-1">
                  {value.icon}
                </div>
                <div className="flex-1 text-right">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>

      <footer className="bg-slate-900 text-white py-12 px-4 mt-16">
        <div className="container max-w-6xl mx-auto">
          <div className="border-t border-slate-800 pt-8">
            <p className="text-center text-slate-400 text-sm">
              إعداد <span className="text-white font-semibold">مشاري</span>
              <br />
              تحت إشراف <span className="text-white font-semibold">أستاذ عبدالله الحارثي</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
