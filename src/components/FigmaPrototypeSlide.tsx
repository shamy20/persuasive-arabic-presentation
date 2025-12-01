import { Figma, MousePointer, Eye, Layout } from 'lucide-react';

export default function FigmaPrototypeSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-pink-50 to-purple-50 p-8 pb-32 overflow-y-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-gradient-to-br from-pink-600 to-purple-600 p-3 rounded-xl">
            <Figma className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-slate-800 text-5xl">النماذج التفاعلية - Interactive Prototypes</h2>
        </div>
        <p className="text-slate-700 text-xl mr-20">
          تجربة الواجهات قبل التطوير - رؤية واقعية للنظام
        </p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* Left - Prototype Preview Frame */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-pink-600">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-slate-800 text-2xl">معاينة النماذج</h3>
            <div className="flex gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
          </div>

          {/* Prototype Preview */}
          <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl mb-6 overflow-hidden border-2 border-slate-300 relative">
            <img
              src="/src/assets/demo-preview.png"
              alt="Demo Preview"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end justify-center pb-8">
              <a
                href="https://demo.muhamednasser.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white rounded-lg px-8 py-4 inline-block border-none shadow-xl transition-all transform hover:scale-105"
              >
                <p className="text-lg font-medium">🔗 افتح النموذج التفاعلي</p>
                <p className="text-sm opacity-90 mt-1">demo.muhamednasser.com</p>
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-pink-50 p-4 rounded-xl">
            <MousePointer className="w-6 h-6 text-pink-600" />
            <p className="text-slate-700">
              انقر واستكشف كل شاشة بشكل تفاعلي
            </p>
          </div>
        </div>

        {/* Right - What to Expect */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <Eye className="w-10 h-10" />
              <h3 className="text-2xl">ماذا ستجد في النماذج؟</h3>
            </div>

            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <h4 className="mb-2">📊 لوحة المعلومات الرئيسية</h4>
                <p className="text-sm text-white/90">
                  رؤية شاملة للمقاييس الرئيسية، الإيرادات، العقود النشطة، حالة الأسطول
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <h4 className="mb-2">📝 واجهة إنشاء عقد جديد</h4>
                <p className="text-sm text-white/90">
                  خطوات واضحة لإنشاء عقد تمويلي أو تأجير، اختيار السيارة، تحديد الشروط
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <h4 className="mb-2">🚗 صفحة تفاصيل السيارة</h4>
                <p className="text-sm text-white/90">
                  كل معلومات السيارة، العقود المرتبطة، السجل، الحالة الحالية
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <h4 className="mb-2">💰 واجهة تسجيل المدفوعات</h4>
                <p className="text-sm text-white/90">
                  تسجيل دفعة جديدة، ربطها بالعقد، تحديث جدول السداد تلقائياً
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <h4 className="mb-2">📈 شاشات التقارير</h4>
                <p className="text-sm text-white/90">
                  تقارير مالية، تشغيلية، رسوم بيانية تفاعلية، فلاتر متقدمة
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <h4 className="mb-2">👥 إدارة المستخدمين والصلاحيات</h4>
                <p className="text-sm text-white/90">
                  إضافة مستخدمين، تحديد الأدوار، التحكم في الوصول
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Features */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg text-center">
          <div className="bg-blue-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
            <span className="text-2xl">🌐</span>
          </div>
          <h4 className="text-slate-800 mb-2">واجهة عربية كاملة</h4>
          <p className="text-sm text-slate-600">
            كل النصوص والقوائم والتنبيهات باللغة العربية، مع دعم الإنجليزية
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg text-center">
          <div className="bg-green-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
            <span className="text-2xl">📱</span>
          </div>
          <h4 className="text-slate-800 mb-2">تصميم متجاوب</h4>
          <p className="text-sm text-slate-600">
            يعمل على كل الأجهزة: حاسوب مكتبي، لابتوب، تابلت، هاتف
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg text-center">
          <div className="bg-purple-100 p-4 rounded-full w-16 h-16 mx-auto mb-3 flex items-center justify-center">
            <span className="text-2xl">🎨</span>
          </div>
          <h4 className="text-slate-800 mb-2">تجربة مستخدم احترافية</h4>
          <p className="text-sm text-slate-600">
            واجهات واضحة، ألوان متناسقة، تفاعل سلس، تصميم عصري
          </p>
        </div>
      </div>

      {/* Call to Action */}
      <div className="mt-8 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl text-center">
        <h3 className="text-2xl mb-2">جرّب النظام قبل البناء!</h3>
        <p className="text-white/90 text-lg">
          النماذج التفاعلية تضمن: فهم واضح للنظام، اكتشاف التحسينات مبكراً، توافق الرؤية بين الفريقين،
          وتقليل التعديلات أثناء التطوير
        </p>
      </div>
    </div>
  );
}



