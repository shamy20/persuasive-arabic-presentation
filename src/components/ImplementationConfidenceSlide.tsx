import { CheckCircle, Target, Users, Code, Rocket, Award, TrendingUp } from 'lucide-react';

export default function ImplementationConfidenceSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-50 p-8 pb-32 overflow-y-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-3 rounded-xl">
            <Award className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-slate-800 text-5xl">الثقة في التنفيذ</h2>
        </div>
        <p className="text-slate-700 text-xl mr-20">
          لماذا هذا المشروع سينجح؟ - ضمانات واقعية وليست وعود فارغة
        </p>
      </div>

      {/* Confidence Factors Grid */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* Clear Requirements */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border-r-4 border-green-600">
          <div className="flex items-start gap-4">
            <div className="bg-green-100 p-3 rounded-xl flex-shrink-0">
              <Target className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <h3 className="text-slate-800 text-2xl mb-3">١. نطاق واضح ومحدد</h3>
              <p className="text-slate-600 mb-4">
                النظام ليس حلماً غامضاً، بل نطاق عمل واضح: تأجير تمويلي + تأجير عادي + إدارة أسطول
              </p>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-green-700">الضمانة:</span>
                </div>
                <p className="text-slate-600 text-sm">
                  لا يوجد ميزات غير ضرورية، كل شيء محدد وقابل للقياس، مما يقلل مخاطر التأخير
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Proven Technology */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border-r-4 border-blue-600">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-xl flex-shrink-0">
              <Code className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h3 className="text-slate-800 text-2xl mb-3">٢. تقنيات مثبتة وموثوقة</h3>
              <p className="text-slate-600 mb-4">
                Laravel ليس تجربة جديدة، بل Framework عمره +١٠ سنوات، يستخدمه ملايين المطورين
              </p>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  <span className="text-blue-700">الضمانة:</span>
                </div>
                <p className="text-slate-600 text-sm">
                  مكتبة ضخمة من الحلول الجاهزة، مجتمع دعم نشط، وأمثلة عديدة لمشاريع مشابهة
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Real Business Understanding */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border-r-4 border-purple-600">
          <div className="flex items-start gap-4">
            <div className="bg-purple-100 p-3 rounded-xl flex-shrink-0">
              <Users className="w-8 h-8 text-purple-600" />
            </div>
            <div>
              <h3 className="text-slate-800 text-2xl mb-3">٣. فهم عميق للعمل</h3>
              <p className="text-slate-600 mb-4">
                هذا العرض ليس نموذج عام، بل مبني على فهم دقيق لطبيعة التأجير التمويلي ونقاط الألم الحقيقية
              </p>
              <div className="bg-purple-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-purple-600" />
                  <span className="text-purple-700">الضمانة:</span>
                </div>
                <p className="text-slate-600 text-sm">
                  الحلول المقترحة تعالج مشاكل حقيقية، ليست features عشوائية، بل احتياجات مدروسة
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Iterative Approach */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border-r-4 border-orange-600">
          <div className="flex items-start gap-4">
            <div className="bg-orange-100 p-3 rounded-xl flex-shrink-0">
              <Rocket className="w-8 h-8 text-orange-600" />
            </div>
            <div>
              <h3 className="text-slate-800 text-2xl mb-3">٤. نهج تدريجي - MVP First</h3>
              <p className="text-slate-600 mb-4">
                البدء بالأساسيات، التأكد من نجاحها، ثم التوسع - وليس بناء كل شيء دفعة واحدة
              </p>
              <div className="bg-orange-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-orange-600" />
                  <span className="text-orange-700">الضمانة:</span>
                </div>
                <p className="text-slate-600 text-sm">
                  عائد على الاستثمار سريع، إمكانية التصحيح المبكر، تقليل المخاطر المالية
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline & Milestones */}
      <div className="bg-white rounded-2xl p-8 shadow-xl mb-8">
        <h3 className="text-slate-800 text-2xl mb-6 flex items-center gap-2">
          <TrendingUp className="w-8 h-8 text-indigo-600" />
          خطة تنفيذ واقعية
        </h3>
        
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-xl p-6 mb-3">
              <div className="text-3xl mb-2">١</div>
              <div>التخطيط والتصميم</div>
            </div>
            <p className="text-sm text-slate-600">٢-٣ أسابيع</p>
            <ul className="text-xs text-slate-500 mt-2 text-right mr-4">
              <li>• قاعدة البيانات</li>
              <li>• واجهات المستخدم</li>
              <li>• تدفقات العمل</li>
            </ul>
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-br from-green-600 to-emerald-600 text-white rounded-xl p-6 mb-3">
              <div className="text-3xl mb-2">٢</div>
              <div>التطوير الأساسي</div>
            </div>
            <p className="text-sm text-slate-600">٦-٨ أسابيع</p>
            <ul className="text-xs text-slate-500 mt-2 text-right mr-4">
              <li>• العقود والأصول</li>
              <li>• الصلاحيات</li>
              <li>• التقارير الأساسية</li>
            </ul>
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-br from-orange-600 to-red-600 text-white rounded-xl p-6 mb-3">
              <div className="text-3xl mb-2">٣</div>
              <div>الاختبار والتحسين</div>
            </div>
            <p className="text-sm text-slate-600">٢-٣ أسابيع</p>
            <ul className="text-xs text-slate-500 mt-2 text-right mr-4">
              <li>• اختبارات شاملة</li>
              <li>• إصلاح الأخطاء</li>
              <li>• تحسين الأداء</li>
            </ul>
          </div>

          <div className="text-center">
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-xl p-6 mb-3">
              <div className="text-3xl mb-2">٤</div>
              <div>النشر والتدريب</div>
            </div>
            <p className="text-sm text-slate-600">١-٢ أسبوع</p>
            <ul className="text-xs text-slate-500 mt-2 text-right mr-4">
              <li>• نشر على السحابة</li>
              <li>• تدريب الفريق</li>
              <li>• نقل البيانات</li>
            </ul>
          </div>
        </div>

        <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border-2 border-green-200">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-green-600" />
            <div>
              <span className="text-green-700">إجمالي التنفيذ: ١٢-١٦ أسبوع (٣-٤ أشهر)</span>
              <p className="text-sm text-slate-600">مع مراجعات أسبوعية وتسليمات تدريجية</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Guarantee */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center gap-4">
          <div className="bg-white/20 backdrop-blur-sm p-4 rounded-xl flex-shrink-0">
            <Award className="w-12 h-12" />
          </div>
          <div>
            <h3 className="text-3xl mb-3">التزام واقعي</h3>
            <p className="text-white/90 text-lg mb-4">
              هذا ليس "برنامج سحري يحل كل شيء"، بل نظام مصمم بعناية لحل مشاكل محددة، 
              مبني على تقنيات مثبتة، وبخطة تنفيذ واقعية
            </p>
            <div className="flex gap-4 flex-wrap">
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                ✓ نطاق واضح
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                ✓ تقنيات موثوقة
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                ✓ خطة واقعية
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                ✓ نهج تدريجي
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



