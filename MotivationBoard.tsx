import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";

interface Quote {
  id: number;
  text: string;
}

const quotes: Quote[] = [
  { id: 1, text: "السلوك الحسن لا يُشترى، بل يُزرع" },
  { id: 2, text: "كن قدوة لغيرك، فالسلوك يعدي" },
  { id: 3, text: "الاحترام سر النجاح في كل مكان" },
  { id: 4, text: "أنت أقوى مما تعتقد، والانضباط هو قوتك" },
  { id: 5, text: "كل يوم فرصة جديدة لتكون أفضل من أمس" },
  { id: 6, text: "الصدق يفتح أبوابًا لم تتخيلها أبدًا" },
  { id: 7, text: "النظافة والنظام يعكسان احترامك لنفسك" },
  { id: 8, text: "التعاون يحول الأحلام إلى حقيقة" },
  { id: 9, text: "لا تستسلم للصعوبات، فأنت أقدر على التغلب عليها" },
  { id: 10, text: "المعلم يستحق احترامك لأنه يبني مستقبلك" },
  { id: 11, text: "كل خطأ هو درس، لا تخف من المحاولة مجددًا" },
  { id: 12, text: "أنت لست وحدك، معك زملاؤك ومعلموك دائمًا" },
];

export default function MotivationBoard() {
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
          <h1 className="text-3xl font-bold text-slate-900">لوحة التحفيز</h1>
          <p className="text-slate-600 text-sm mt-2">
            عبارات تحفيزية لتعزيز سلوكك الإيجابي
          </p>
        </div>
      </header>

      <main className="container max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quotes.map((quote) => (
            <Card
              key={quote.id}
              className="p-8 border border-slate-200 bg-slate-50 hover:shadow-md transition-shadow"
            >
              <p className="text-lg font-semibold text-slate-900 text-right leading-relaxed">
                {quote.text}
              </p>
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
