import { BarChart3, FileText, TrendingUp, Calendar, DollarSign, Car, PieChart, Download } from 'lucide-react';

export default function ReportingSystemSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-violet-50 to-purple-50 p-8 pb-32 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-gradient-to-br from-violet-600 to-purple-600 p-3 rounded-xl">
            <BarChart3 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-slate-800 text-5xl">نظام التقارير الشامل</h2>
        </div>
        <p className="text-slate-700 text-xl mr-20">
          تقارير فورية، دقيقة، وقابلة للتصدير لكل جوانب العمل
        </p>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Financial Reports */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border-t-4 border-green-600">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-green-100 p-3 rounded-xl">
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-slate-800 text-xl">التقارير المالية</h3>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <div className="text-slate-700">إجمالي الإيرادات</div>
                <div className="text-xs text-slate-500">حسب الفترة / الفرع / نوع العقد</div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <div className="text-slate-700">الأقساط المستحقة</div>
                <div className="text-xs text-slate-500">المتأخرة والقادمة</div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <div className="text-slate-700">التدفقات النقدية</div>
                <div className="text-xs text-slate-500">المدفوعات الفعلية المستلمة</div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <div className="text-slate-700">الديون والمتأخرات</div>
                <div className="text-xs text-slate-500">حسب العميل ومدة التأخير</div>
              </div>
            </li>
          </ul>
        </div>

        {/* Contracts Reports */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border-t-4 border-blue-600">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-100 p-3 rounded-xl">
              <FileText className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-slate-800 text-xl">تقارير العقود</h3>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <div className="text-slate-700">العقود النشطة</div>
                <div className="text-xs text-slate-500">تمويلي / تأجير / حسب الحالة</div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <div className="text-slate-700">العقود المنتهية</div>
                <div className="text-xs text-slate-500">مع تفاصيل نقل الملكية</div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <div className="text-slate-700">العقود القريبة من الانتهاء</div>
                <div className="text-xs text-slate-500">تنبيهات استباقية</div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <div className="text-slate-700">أداء العقود</div>
                <div className="text-xs text-slate-500">نسبة السداد والالتزام</div>
              </div>
            </li>
          </ul>
        </div>

        {/* Fleet Reports */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border-t-4 border-orange-600">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-orange-100 p-3 rounded-xl">
              <Car className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-slate-800 text-xl">تقارير الأسطول</h3>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <div>
                <div className="text-slate-700">حالة السيارات</div>
                <div className="text-xs text-slate-500">متاحة / مؤجرة / صيانة</div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <div>
                <div className="text-slate-700">تاريخ كل سيارة</div>
                <div className="text-xs text-slate-500">العقود السابقة والصيانة</div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <div>
                <div className="text-slate-700">الإيرادات حسب السيارة</div>
                <div className="text-xs text-slate-500">ROI لكل أصل</div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
              <div>
                <div className="text-slate-700">معدل الاستخدام</div>
                <div className="text-xs text-slate-500">نسبة التأجير السنوية</div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Advanced Features */}
      <div className="grid grid-cols-2 gap-6 mb-6">
        {/* Live Dashboards */}
        <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl p-8 text-white shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <PieChart className="w-10 h-10" />
            <h3 className="text-2xl">لوحات معلومات فورية - Live Dashboards</h3>
          </div>
          <div className="space-y-4">
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
              <div className="flex items-center justify-between mb-2">
                <span>الإيرادات الشهرية</span>
                <TrendingUp className="w-5 h-5 text-green-300" />
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-green-400 rounded-full"></div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
              <div className="flex items-center justify-between mb-2">
                <span>معدل التحصيل</span>
                <TrendingUp className="w-5 h-5 text-blue-300" />
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-blue-400 rounded-full"></div>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
              <div className="flex items-center justify-between mb-2">
                <span>نسبة استغلال الأسطول</span>
                <TrendingUp className="w-5 h-5 text-yellow-300" />
              </div>
              <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full w-2/3 bg-yellow-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Export & Customization */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-purple-600">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-purple-100 p-3 rounded-xl">
              <Download className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-slate-800 text-2xl">التصدير والتخصيص</h3>
          </div>
          
          <div className="space-y-4">
            <div className="bg-purple-50 p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <FileText className="w-5 h-5 text-purple-600" />
                <span className="text-slate-800">صيغ التصدير</span>
              </div>
              <div className="flex gap-2 flex-wrap mt-2">
                <span className="bg-white px-3 py-1 rounded-lg text-sm text-slate-600 border border-purple-200">PDF</span>
                <span className="bg-white px-3 py-1 rounded-lg text-sm text-slate-600 border border-purple-200">Excel</span>
                <span className="bg-white px-3 py-1 rounded-lg text-sm text-slate-600 border border-purple-200">CSV</span>
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-purple-600" />
                <span className="text-slate-800">فترات مرنة</span>
              </div>
              <p className="text-sm text-slate-600">
                يومي، أسبوعي، شهري، ربع سنوي، سنوي، أو فترة مخصصة
              </p>
            </div>

            <div className="bg-purple-50 p-4 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <BarChart3 className="w-5 h-5 text-purple-600" />
                <span className="text-slate-800">رسوم بيانية تفاعلية</span>
              </div>
              <p className="text-sm text-slate-600">
                أعمدة، خطوط، دوائر - مع إمكانية الحفر في التفاصيل
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Impact */}
      <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-4">
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl flex-shrink-0">
            <TrendingUp className="w-10 h-10" />
          </div>
          <div>
            <h3 className="text-2xl mb-2">من "أيام لإعداد تقرير" إلى "ثواني لرؤية كاملة"</h3>
            <p className="text-white/90 text-lg">
              التقارير الفورية تعني: قرارات أسرع، اكتشاف المشاكل مبكراً، تحسين التدفق النقدي، 
              وثقة كاملة في دقة البيانات المالية والتشغيلية
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



