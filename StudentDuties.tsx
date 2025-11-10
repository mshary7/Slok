import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { ArrowRight, CheckCircle } from "lucide-react";

interface Duty {
  id: number;
  title: string;
  description: string;
}

const duties: Duty[] = [
  {
    id: 1,
    title: "الاعتزاز بالقيم الإسلامية والمواطنة",
    description:
      "الاعتزاز بالقيم الإسلامية، والانتماء والمواطنة، والولاء للقيادة الرشيدة، والمحافظة على أمن الوطن وممتلكاته.",
  },
  {
    id: 2,
    title: "الالتزام بتعليمات المدرسة",
    description:
      "الالتزام بتعليمات المدرسة وقواعدها وأنظمتها في جميع الأوقات والأماكن.",
  },
  {
    id: 3,
    title: "الوسطية والاعتدال الفكري",
    description:
      "التحلّي بالوسطية والاعتدال الفكري والبعد عن التطرف بجميع أشكاله.",
  },
  {
    id: 4,
    title: "تقدير التنوع الثقافي",
    description:
      "تقدير التنوع الثقافي، واحترام الآخرين وتقبّلهم بغض النظر عن خلفياتهم.",
  },
  {
    id: 5,
    title: "آداب التعامل الرقمي",
    description:
      "الالتزام بآداب التعامل الرقمي والاستخدام الآمن والمسؤول للتكنولوجيا.",
  },
  {
    id: 6,
    title: "السلوك الإيجابي",
    description:
      "الالتزام بالسلوك الإيجابي داخل المدرسة وخارجها في جميع تعاملات الحياة.",
  },
  {
    id: 7,
    title: "الانضباط الذاتي والمسؤولية",
    description:
      "التحلّي بالانضباط الذاتي وتحمل المسؤولية عن تصرفاتك وأفعالك.",
  },
  {
    id: 8,
    title: "الحضور المنتظم والالتزام بالحصص",
    description:
      "الحرص على الحضور المدرسي المنتظم، والالتزام بحضور الحصص في الوقت المحدد.",
  },
  {
    id: 9,
    title: "التعامل الواعي مع التحديات",
    description:
      "التعامل مع التحديات والمشكلات بطريقة واعية وتفكير إيجابي وحكمة.",
  },
  {
    id: 10,
    title: "المحافظة على الممتلكات",
    description:
      "المحافظة على ممتلكات الطلاب والمدرسة واحترام ممتلكات الآخرين.",
  },
  {
    id: 11,
    title: "التواصل مع إدارة المدرسة",
    description:
      "التواصل مع إدارة المدرسة أو الموجه الطلابي في حال تعرض الطالب أو زملائه لمشكلة سلوكية.",
  },
];

export default function StudentDuties() {
  const [, navigate] = useLocation();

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
          <h1 className="text-3xl font-bold text-slate-900">واجبات الطالب</h1>
          <p className="text-slate-600 text-sm mt-2">
            من قواعس السلوك والمواظبة (الإصدار الخامس 1447)
          </p>
        </div>
      </header>

      <main className="container max-w-4xl mx-auto px-4 py-12">
        <div className="space-y-4">
          {duties.map((duty) => (
            <Card
              key={duty.id}
              className="p-6 border border-slate-200 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-4 items-start">
                <CheckCircle className="w-5 h-5 text-slate-900 flex-shrink-0 mt-1" />
                <div className="flex-1 text-right">
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {duty.id}. {duty.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {duty.description}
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
