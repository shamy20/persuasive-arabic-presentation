import { TrendingUp, Calendar, DollarSign, Key, CheckCircle2, ArrowRight } from 'lucide-react';

export default function FinancialLeasingSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-teal-50 p-8 pb-32 overflow-y-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-gradient-to-br from-emerald-600 to-teal-600 p-3 rounded-xl">
            <TrendingUp className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-slate-800 text-5xl">التأجير التمويلي</h2>
        </div>
        <p className="text-slate-700 text-xl mr-20">
          فهم دقيق لنموذج العمل الأساسي وكيف يعالجه النظام تقنياً
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-5 gap-6 mb-8">
        {/* Flow Steps */}
        <div className="col-span-3 space-y-4">
          {/* Step 1 */}
          <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-blue-500">
            <div className="flex items-start gap-4">
              <div className="bg-blue-100 p-3 rounded-full flex-shrink-0">
                <span className="text-blue-700 text-xl">١</span>
              </div>
              <div className="flex-1">
                <h3 className="text-slate-800 text-xl mb-2">بداية العقد - Contract Initiation</h3>
                <p className="text-slate-600 mb-3">
                  العميل يختار سيارة من الأسطول المتاح، يتم إنشاء عقد تأجير تمويلي بمدة محددة (عادة من ١ إلى ٥ سنوات)
                </p>
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="text-blue-700">🔹 النظام يربط السيارة بالعقد تلقائياً ويحدث حالتها إلى "مؤجرة تمويلياً"</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-green-500">
            <div className="flex items-start gap-4">
              <div className="bg-green-100 p-3 rounded-full flex-shrink-0">
                <span className="text-green-700 text-xl">٢</span>
              </div>
              <div className="flex-1">
                <h3 className="text-slate-800 text-xl mb-2">الأقساط الشهرية الثابتة - Fixed Monthly Installments</h3>
                <p className="text-slate-600 mb-3">
                  العميل يدفع قسط شهري ثابت طوال مدة العقد، مع إمكانية إضافة دفعة أولى (Down Payment)
                </p>
                <div className="bg-green-50 p-3 rounded-lg">
                  <span className="text-green-700">🔹 النظام يولد جدول سداد تلقائي لكل الأقساط مع تواريخ الاستحقاق</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-orange-500">
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 p-3 rounded-full flex-shrink-0">
                <span className="text-orange-700 text-xl">٣</span>
              </div>
              <div className="flex-1">
                <h3 className="text-slate-800 text-xl mb-2">تتبع السداد - Payment Tracking</h3>
                <p className="text-slate-600 mb-3">
                  النظام يسجل كل دفعة، يحدد المتأخرات، ويوفر تقارير فورية عن حالة كل عقد
                </p>
                <div className="bg-orange-50 p-3 rounded-lg">
                  <span className="text-orange-700">🔹 تنبيهات تلقائية للأقساط المستحقة والمتأخرة</span>
                </div>
              </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-xl p-6 shadow-lg border-r-4 border-purple-500">
            <div className="flex items-start gap-4">
              <div className="bg-purple-100 p-3 rounded-full flex-shrink-0">
                <span className="text-purple-700 text-xl">٤</span>
              </div>
              <div className="flex-1">
                <h3 className="text-slate-800 text-xl mb-2">نهاية العقد - نقل الملكية - Ownership Transfer</h3>
                <p className="text-slate-600 mb-3">
                  عند إتمام كل الأقساط، السيارة تنتقل ملكيتها للعميل، العقد يتحول لحالة "مكتمل"
                </p>
                <div className="bg-purple-50 p-3 rounded-lg">
                  <span className="text-purple-700">🔹 النظام يحدث حالة السيارة إلى "مُباعة" أو "منقولة الملكية" مع سجل كامل</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Visual Summary */}
        <div className="col-span-2 space-y-6">
          {/* Key Features Box */}
          <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-8 text-white shadow-xl">
            <h3 className="text-2xl mb-6 flex items-center gap-2">
              <CheckCircle2 className="w-8 h-8" />
              مزايا النظام
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <div className="mb-1">حساب تلقائي للجداول</div>
                  <div className="text-sm text-white/80">لا حاجة لإنشاء Excel يدوي</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <DollarSign className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <div className="mb-1">ضمان عدم الفقد المالي</div>
                  <div className="text-sm text-white/80">كل دفعة مسجلة ومحمية</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Key className="w-6 h-6 flex-shrink-0 mt-1" />
                <div>
                  <div className="mb-1">تتبع نقل الملكية</div>
                  <div className="text-sm text-white/80">السيارة تتحول لأصل مُباع</div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Visual */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h4 className="text-slate-800 mb-4 text-center">خط زمني نموذجي</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <div className="flex-1 text-sm text-slate-600">شهر ١: بداية العقد</div>
              </div>
              <div className="border-r-2 border-dashed border-slate-300 h-6 mr-1.5"></div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div className="flex-1 text-sm text-slate-600">شهر ٢-٤٧: أقساط شهرية</div>
              </div>
              <div className="border-r-2 border-dashed border-slate-300 h-6 mr-1.5"></div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <div className="flex-1 text-sm text-slate-600">شهر ٤٨: نقل الملكية</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Highlight */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-4">
          <ArrowRight className="w-10 h-10 flex-shrink-0" />
          <div>
            <h3 className="text-2xl mb-2">الفرق الجوهري عن التأجير العادي</h3>
            <p className="text-white/90 text-lg">
              في التأجير العادي: السيارة تعود للشركة بعد انتهاء المدة | 
              في التأجير التمويلي: السيارة تصبح ملك العميل نهائياً - 
              لذلك النظام يجب أن يتتبع تحول الأصل من "مؤجر" إلى "مُباع" مع سجل مالي كامل
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



