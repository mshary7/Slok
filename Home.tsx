import { Button } from "@/components/ui/button";
import { APP_LOGO, APP_TITLE } from "@/const";
import { useLocation } from "wouter";
import { BookOpen, Users, Lightbulb } from "lucide-react";

interface Section {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  pages: {
    path: string;
    label: string;
  }[];
}

const sections: Section[] = [
  {
    id: "behavior",
    title: "السلوك الإيجابي",
    icon: <Users className="w-8 h-8" />,
    description: "تعلم كيفية التصرف بشكل صحيح في مواقف مختلفة",
    pages: [
      { path: "/daily-situations", label: "المواقف اليومية" },
      { path: "/behavior-test", label: "اختبر سلوكك" },
    ],
  },
  {
    id: "respect",
    title: "الاحترام والقيم",
    icon: <Lightbulb className="w-8 h-8" />,
    description: "اكتشف القيم التي تبني شخصية قوية",
    pages: [
      { path: "/our-values", label: "قيمنا الجميلة" },
      { path: "/motivation-board", label: "لوحة التحفيز" },
    ],
  },
  {
    id: "learning",
    title: "التعلم والمسؤولية",
    icon: <BookOpen className="w-8 h-8" />,
    description: "فهم واجباتك وحقوقك كطالب",
    pages: [
      { path: "/student-duties", label: "واجبات الطالب" },
      { path: "/about", label: "عن المشروع" },
    ],
  },
];

export default function Home() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="container max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <img
              src={APP_LOGO}
              alt="شعار المدرسة"
              className="w-16 h-16 object-contain"
            />
            <div>
              <h1 className="text-3xl font-bold text-slate-900">سلوكنا الجميل</h1>
              <p className="text-slate-600 text-sm">
                مدرسة ابن سينا المتوسطة
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-16 px-4">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            ابدأ يومك بسلوك جميل
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            السلوك الإيجابي هو أساس نجاحك الأكاديمي والشخصي. من خلال الاحترام والانضباط والتعلم المستمر، تبني شخصية قوية تؤثر إيجاباً على من حولك.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => navigate("/daily-situations")}
              className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-lg font-semibold"
            >
              ابدأ الآن
            </Button>
            <Button
              onClick={() => navigate("/about")}
              variant="outline"
              className="border-slate-300 text-slate-900 px-8 py-3 rounded-lg font-semibold"
            >
              تعرف أكثر
            </Button>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-20 px-4 bg-white">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-16">
            ثلاث ركائز أساسية
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1: Behavior */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-6">
                <Users className="w-8 h-8 text-slate-900" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">السلوك</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                تصرفاتك اليومية تعكس شخصيتك. تعلم كيفية التعامل مع المواقف بحكمة واحترام.
              </p>
            </div>

            {/* Pillar 2: Respect */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-6">
                <Lightbulb className="w-8 h-8 text-slate-900" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">الاحترام</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                احترم معلميك وزملاءك وقيم المدرسة. الاحترام هو أساس بناء علاقات قوية.
              </p>
            </div>

            {/* Pillar 3: Learning */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 rounded-full mb-6">
                <BookOpen className="w-8 h-8 text-slate-900" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">التعلم</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                التعلم مستمر. اكتسب معرفة جديدة وطور مهاراتك كل يوم.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Sections */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="container max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-16">
            اختر المسار الذي تريد
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sections.map((section) => (
              <div
                key={section.id}
                className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                {/* Section Header */}
                <div className="bg-slate-100 p-8 text-center border-b border-slate-200">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-white rounded-full mb-4">
                    <div className="text-slate-900">{section.icon}</div>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">
                    {section.title}
                  </h3>
                  <p className="text-slate-600 text-sm mt-2">
                    {section.description}
                  </p>
                </div>

                {/* Pages List */}
                <div className="p-6 space-y-3">
                  {section.pages.map((page) => (
                    <button
                      key={page.path}
                      onClick={() => navigate(page.path)}
                      className="w-full text-right px-4 py-3 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-900 font-semibold transition-colors duration-200 border border-slate-200 hover:border-slate-300"
                    >
                      {page.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">
            هل أنت مستعد لتحسين سلوكك؟
          </h2>
          <p className="text-lg text-slate-600 mb-8">
            ابدأ رحلتك نحو سلوك أفضل واكتشف قيمتك الحقيقية
          </p>
          <Button
            onClick={() => navigate("/behavior-test")}
            className="bg-slate-900 hover:bg-slate-800 text-white px-8 py-3 rounded-lg font-semibold text-lg"
          >
            اختبر سلوكك الآن
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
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
