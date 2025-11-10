import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { ArrowRight } from "lucide-react";

export default function About() {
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
          <h1 className="text-3xl font-bold text-slate-900">عن المشروع</h1>
        </div>
      </header>

      <main className="container max-w-4xl mx-auto px-4 py-12">
        <Card className="p-8 border border-slate-200 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-right">
            ما هو موقع سلوكنا الجميل؟
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed text-right">
            موقع <span className="font-bold text-slate-900">سلوكنا الجميل</span>{" "}
            صُمم ليعزز القيم والسلوك الإيجابي في مدارسنا بطريقة تفاعلية تجمع
            بين التعلم والمتعة. يهدف الموقع إلى تعزيز الانضباط المدرسي وتطوير
            الوعي السلوكي لدى الطلاب من خلال مواقف تربوية واقعية واختبارات
            تفاعلية.
          </p>
        </Card>

        <Card className="p-8 border border-slate-200 mb-8 bg-slate-50">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 text-right">
            أهداف الموقع
          </h2>
          <ul className="space-y-4 text-right">
            <li className="flex items-start gap-3">
              <span className="text-slate-900 font-bold flex-shrink-0">✓</span>
              <span className="text-slate-600">
                تعزيز القيم الإيجابية والسلوك الحميد بين الطلاب
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-slate-900 font-bold flex-shrink-0">✓</span>
              <span className="text-slate-600">
                زيادة الوعي السلوكي والأخلاقي من خلال مواقف واقعية
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-slate-900 font-bold flex-shrink-0">✓</span>
              <span className="text-slate-600">
                خلق مجتمع مدرسي متماسك يقوم على الاحترام والتعاون
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-slate-900 font-bold flex-shrink-0">✓</span>
              <span className="text-slate-600">
                تطوير مهارات التفكير النقدي واتخاذ القرارات الصحيحة
              </span>
            </li>
          </ul>
        </Card>

        <Card className="p-8 border border-slate-200 text-center bg-slate-900 text-white">
          <h2 className="text-2xl font-bold mb-4">شكرًا لكم جميعًا</h2>
          <p className="text-lg leading-relaxed mb-4">
            شكرًا لكل من يسهم في نشر السلوك الطيب والقدوة الحسنة في مدرستنا
            الغالية. معًا نبني مستقبلاً أفضل لأجيالنا القادمة.
          </p>
          <p className="text-lg font-semibold">
            نتمنى لكم عامًا دراسيًا مليئًا بالإنجازات والتميز
          </p>
        </Card>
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
