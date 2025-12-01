import { CheckCircle, MessageCircle, Calendar, Rocket, Mail, Phone, Award } from 'lucide-react';

export default function NextStepsSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-16 text-white">
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
            <Rocket className="w-16 h-16 text-white" />
          </div>
        </div>
        <h2 className="text-6xl mb-4">الخطوات القادمة</h2>
        <p className="text-white/90 text-2xl">
          من العرض التقديمي إلى النظام الحي
        </p>
      </div>

      {/* Next Steps Timeline */}
      <div className="grid grid-cols-4 gap-6 mb-10">
        {/* Step 1 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/20 text-center">
          <div className="bg-white text-indigo-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <MessageCircle className="w-8 h-8" />
          </div>
          <h3 className="text-2xl mb-3">١. مناقشة وتوضيح</h3>
          <p className="text-white/80 text-sm mb-4">
            جلسة تفصيلية لمناقشة أي أسئلة، توضيح المتطلبات، والاتفاق على النطاق النهائي
          </p>
          <div className="bg-white/10 backdrop-blur-sm py-2 px-4 rounded-lg">
            <span className="text-xs">١-٢ يوم</span>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/20 text-center">
          <div className="bg-white text-indigo-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Award className="w-8 h-8" />
          </div>
          <h3 className="text-2xl mb-3">٢. عرض سعر نهائي</h3>
          <p className="text-white/80 text-sm mb-4">
            تقديم عرض سعر شامل يغطي: التطوير، الاستضافة، التدريب، والدعم الفني
          </p>
          <div className="bg-white/10 backdrop-blur-sm py-2 px-4 rounded-lg">
            <span className="text-xs">٢-٣ أيام</span>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/20 text-center">
          <div className="bg-white text-indigo-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="text-2xl mb-3">٣. التوقيع والبدء</h3>
          <p className="text-white/80 text-sm mb-4">
            توقيع العقد، استلام الدفعة الأولى، وبدء مرحلة التخطيط التفصيلي والتصميم
          </p>
          <div className="bg-white/10 backdrop-blur-sm py-2 px-4 rounded-lg">
            <span className="text-xs">١ أسبوع</span>
          </div>
        </div>

        {/* Step 4 */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border-2 border-white/20 text-center">
          <div className="bg-white text-indigo-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Rocket className="w-8 h-8" />
          </div>
          <h3 className="text-2xl mb-3">٤. التطوير والتسليم</h3>
          <p className="text-white/80 text-sm mb-4">
            بداية التنفيذ الفعلي مع مراجعات أسبوعية وتسليم النظام خلال ٣-٤ أشهر
          </p>
          <div className="bg-white/10 backdrop-blur-sm py-2 px-4 rounded-lg">
            <span className="text-xs">١٢-١٦ أسبوع</span>
          </div>
        </div>
      </div>

      {/* What You Get */}
      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border-2 border-white/20 mb-10">
        <h3 className="text-3xl mb-6 text-center">ماذا تحصل عند التنفيذ؟</h3>
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <CheckCircle className="w-8 h-8 mb-3 text-green-300" />
            <h4 className="text-xl mb-2">النظام الكامل</h4>
            <ul className="text-sm text-white/80 space-y-1 mr-4">
              <li>• كود المصدر كامل</li>
              <li>• قاعدة بيانات محسّنة</li>
              <li>• واجهات عربية وإنجليزية</li>
              <li>• نظام صلاحيات متقدم</li>
            </ul>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <CheckCircle className="w-8 h-8 mb-3 text-blue-300" />
            <h4 className="text-xl mb-2">الاستضافة والنشر</h4>
            <ul className="text-sm text-white/80 space-y-1 mr-4">
              <li>• استضافة سحابية آمنة</li>
              <li>• شهادة SSL</li>
              <li>• نسخ احتياطي تلقائي</li>
              <li>• مراقبة الأداء</li>
            </ul>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <CheckCircle className="w-8 h-8 mb-3 text-purple-300" />
            <h4 className="text-xl mb-2">التدريب والدعم</h4>
            <ul className="text-sm text-white/80 space-y-1 mr-4">
              <li>• تدريب الفريق الفني</li>
              <li>• دليل استخدام شامل</li>
              <li>• دعم فني لمدة محددة</li>
              <li>• تحديثات أمنية</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-2xl p-8 text-slate-800">
          <h3 className="text-3xl mb-6">هل لديك أسئلة؟</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Mail className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <div className="text-sm text-slate-500">البريد الإلكتروني</div>
                <div className="text-lg">[سيتم إضافة البريد]</div>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl">
              <div className="bg-green-100 p-3 rounded-lg">
                <Phone className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <div className="text-sm text-slate-500">رقم الهاتف</div>
                <div className="text-lg">[سيتم إضافة الرقم]</div>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <div className="text-sm text-slate-500">حجز اجتماع</div>
                <div className="text-lg">[رابط التقويم]</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 text-slate-800">
          <h3 className="text-3xl mb-6">لماذا نحن الخيار الصحيح؟</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <div className="mb-1">فهم عميق للعمل</div>
                <p className="text-sm text-slate-600">ليس مجرد مبرمجين، بل شركاء يفهمون التحديات</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <div className="mb-1">تقنيات حديثة وموثوقة</div>
                <p className="text-sm text-slate-600">لا تجارب، بل أدوات مثبتة النجاح</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <div className="mb-1">التزام بالمواعيد والجودة</div>
                <p className="text-sm text-slate-600">خطة واقعية ووعود قابلة للتحقيق</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <div className="mb-1">دعم مستمر بعد التسليم</div>
                <p className="text-sm text-slate-600">علاقة طويلة المدى، ليس مجرد مشروع</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Final CTA */}
      <div className="bg-white rounded-2xl p-10 text-center">
        <h2 className="text-slate-800 text-4xl mb-4">
          جاهزون لتحويل عملك؟
        </h2>
        <p className="text-slate-600 text-xl mb-8">
          لنبدأ رحلة التحول الرقمي لشركتك - من الفوضى إلى النظام، من Excel إلى ERP محترف
        </p>
        <div className="flex gap-4 justify-center">
          <button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-10 py-4 rounded-xl text-xl transition-all shadow-lg hover:shadow-xl">
            احجز اجتماع تفصيلي
          </button>
          <button className="bg-slate-200 hover:bg-slate-300 text-slate-800 px-10 py-4 rounded-xl text-xl transition-all">
            اطلب عرض سعر
          </button>
        </div>
      </div>
    </div>
  );
}



