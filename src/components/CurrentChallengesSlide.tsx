import { AlertTriangle, FileSpreadsheet, Database, Clock, Shield, BarChart3, Link2, RefreshCw } from 'lucide-react';

export default function CurrentChallengesSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50 p-8 pb-32 overflow-y-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-red-600 p-3 rounded-xl">
            <AlertTriangle className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-slate-800 text-5xl">التحديات قبل النظام</h2>
        </div>
        <p className="text-slate-700 text-xl mr-20">
          المشاكل الحقيقية التي تواجه العمل حالياً وتحتاج لحل تقني عاجل
        </p>
      </div>

      {/* Challenges Grid */}
      <div className="grid grid-cols-2 gap-6">
        {/* Challenge 1 */}
        <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-red-500 hover:shadow-xl transition-all">
          <div className="flex items-start gap-4">
            <div className="bg-red-100 p-3 rounded-lg flex-shrink-0">
              <FileSpreadsheet className="w-7 h-7 text-red-600" />
            </div>
            <div>
              <h3 className="text-slate-800 text-xl mb-2">الاعتماد الكامل على Excel</h3>
              <p className="text-slate-600 leading-relaxed">
                جداول منفصلة، بيانات متكررة، لا يوجد تحقق تلقائي من صحة البيانات، احتمالية عالية للأخطاء اليدوية
              </p>
              <div className="mt-3 bg-red-50 px-4 py-2 rounded-lg">
                <span className="text-red-700">⚠️ خطر: فقدان البيانات أو التلاعب غير المكتشف</span>
              </div>
            </div>
          </div>
        </div>

        {/* Challenge 2 */}
        <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-orange-500 hover:shadow-xl transition-all">
          <div className="flex items-start gap-4">
            <div className="bg-orange-100 p-3 rounded-lg flex-shrink-0">
              <Database className="w-7 h-7 text-orange-600" />
            </div>
            <div>
              <h3 className="text-slate-800 text-xl mb-2">بيانات غير موحدة</h3>
              <p className="text-slate-600 leading-relaxed">
                كل فرع يعمل بشكل منفصل، لا يوجد مصدر واحد للحقيقة (Single Source of Truth)
              </p>
              <div className="mt-3 bg-orange-50 px-4 py-2 rounded-lg">
                <span className="text-orange-700">⚠️ نتيجة: تضارب في التقارير واتخاذ قرارات خاطئة</span>
              </div>
            </div>
          </div>
        </div>

        {/* Challenge 3 */}
        <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-yellow-500 hover:shadow-xl transition-all">
          <div className="flex items-start gap-4">
            <div className="bg-yellow-100 p-3 rounded-lg flex-shrink-0">
              <Link2 className="w-7 h-7 text-yellow-600" />
            </div>
            <div>
              <h3 className="text-slate-800 text-xl mb-2">لا يوجد ربط بين السيارة والعقد</h3>
              <p className="text-slate-600 leading-relaxed">
                صعوبة معرفة حالة السيارة الحالية، هل مؤجرة؟ لمن؟ متى ينتهي العقد؟ ما هي الأقساط المتبقية؟
              </p>
              <div className="mt-3 bg-yellow-50 px-4 py-2 rounded-lg">
                <span className="text-yellow-700">⚠️ تأثير: صعوبة إدارة الأسطول وتخطيط الإيرادات</span>
              </div>
            </div>
          </div>
        </div>

        {/* Challenge 4 */}
        <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-purple-500 hover:shadow-xl transition-all">
          <div className="flex items-start gap-4">
            <div className="bg-purple-100 p-3 rounded-lg flex-shrink-0">
              <BarChart3 className="w-7 h-7 text-purple-600" />
            </div>
            <div>
              <h3 className="text-slate-800 text-xl mb-2">لا توجد تقارير فورية</h3>
              <p className="text-slate-600 leading-relaxed">
                تحتاج إعداد التقارير المالية والتشغيلية إلى أيام، لا يوجد رؤية لحظية للوضع الحالي
              </p>
              <div className="mt-3 bg-purple-50 px-4 py-2 rounded-lg">
                <span className="text-purple-700">⚠️ مشكلة: بطء في اتخاذ القرارات والاستجابة</span>
              </div>
            </div>
          </div>
        </div>

        {/* Challenge 5 */}
        <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-blue-500 hover:shadow-xl transition-all">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-lg flex-shrink-0">
              <Shield className="w-7 h-7 text-blue-600" />
            </div>
            <div>
              <h3 className="text-slate-800 text-xl mb-2">لا يوجد نظام صلاحيات</h3>
              <p className="text-slate-600 leading-relaxed">
                أي شخص يمكنه الوصول لكل البيانات، لا يوجد تتبع للتعديلات (Audit Logs)، مخاطر أمنية كبيرة
              </p>
              <div className="mt-3 bg-blue-50 px-4 py-2 rounded-lg">
                <span className="text-blue-700">⚠️ خطر كبير: إمكانية التلاعب أو الحذف دون رقابة</span>
              </div>
            </div>
          </div>
        </div>

        {/* Challenge 6 */}
        <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-pink-500 hover:shadow-xl transition-all">
          <div className="flex items-start gap-4">
            <div className="bg-pink-100 p-3 rounded-lg flex-shrink-0">
              <Clock className="w-7 h-7 text-pink-600" />
            </div>
            <div>
              <h3 className="text-slate-800 text-xl mb-2">دورة مراجعة بطيئة</h3>
              <p className="text-slate-600 leading-relaxed">
                إعداد العقود يدوياً، طباعة وتوقيع ورقي، إرسال بالبريد الإلكتروني، لا يوجد أتمتة للجداول الزمنية
              </p>
              <div className="mt-3 bg-pink-50 px-4 py-2 rounded-lg">
                <span className="text-pink-700">⚠️ نتيجة: هدر في الوقت وتأخير في بدء العقود</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Summary */}
      <div className="mt-8 bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-4">
          <RefreshCw className="w-12 h-12 flex-shrink-0" />
          <div>
            <h3 className="text-2xl mb-2">الحاجة الملحة لنظام متكامل</h3>
            <p className="text-white/90 text-lg">
              كل هذه التحديات تؤدي إلى: فقدان السيطرة على البيانات المالية، صعوبة التوسع، مخاطر أمنية وقانونية، 
              وعدم القدرة على المنافسة بكفاءة في السوق
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



