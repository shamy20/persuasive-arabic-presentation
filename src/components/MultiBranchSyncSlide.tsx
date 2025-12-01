import { Building2, Cloud, Zap, RefreshCw, Shield, Globe, CheckCircle } from 'lucide-react';

export default function MultiBranchSyncSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-cyan-50 to-blue-50 p-8 pb-32 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-gradient-to-br from-cyan-600 to-blue-600 p-3 rounded-xl">
            <Globe className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-slate-800 text-5xl">التزامن الفوري متعدد الفروع</h2>
        </div>
        <p className="text-slate-700 text-xl mr-20">
          نظام موحد يربط المقر الرئيسي مع كل الفروع في الوقت الفعلي
        </p>
      </div>

      {/* Architecture Diagram */}
      <div className="mb-8">
        {/* Cloud Center */}
        <div className="flex justify-center mb-6">
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 shadow-2xl text-white relative">
            <div className="absolute -top-3 -right-3 bg-green-500 rounded-full p-2">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <Cloud className="w-16 h-16 mx-auto mb-4" />
            <h3 className="text-2xl text-center mb-2">Cloud Database</h3>
            <p className="text-center text-white/80 mb-4">قاعدة البيانات المركزية</p>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                <div>🔹 العقود</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                <div>🔹 السيارات</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                <div>🔹 المدفوعات</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/20">
                <div>🔹 التقارير</div>
              </div>
            </div>
          </div>
        </div>

        {/* Connection Lines Visual */}
        <div className="flex justify-center mb-6">
          <div className="flex items-center gap-2">
            <div className="h-1 w-32 bg-gradient-to-r from-blue-600 to-transparent"></div>
            <RefreshCw className="w-8 h-8 text-blue-600 animate-spin" style={{ animationDuration: '3s' }} />
            <div className="h-1 w-32 bg-gradient-to-l from-blue-600 to-transparent"></div>
          </div>
        </div>

        {/* Branches */}
        <div className="grid grid-cols-3 gap-6">
          {/* Head Office */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border-t-4 border-purple-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-purple-100 p-3 rounded-xl">
                <Building2 className="w-8 h-8 text-purple-600" />
              </div>
              <div>
                <h4 className="text-slate-800 text-xl">المقر الرئيسي</h4>
                <div className="text-sm text-slate-500">Head Office</div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-purple-50 p-3 rounded-lg">
                <div className="text-slate-700 mb-1">الصلاحيات</div>
                <ul className="text-sm text-slate-600 mr-4">
                  <li>• رؤية كاملة لكل الفروع</li>
                  <li>• تقارير موحدة</li>
                  <li>• إدارة الصلاحيات</li>
                </ul>
              </div>
              <div className="flex items-center gap-2 bg-green-50 p-2 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-700">متصل - Live</span>
              </div>
            </div>
          </div>

          {/* Branch 1 */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border-t-4 border-blue-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-100 p-3 rounded-xl">
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h4 className="text-slate-800 text-xl">الفرع الأول</h4>
                <div className="text-sm text-slate-500">Branch 1</div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="text-slate-700 mb-1">العمليات</div>
                <ul className="text-sm text-slate-600 mr-4">
                  <li>• إنشاء عقود جديدة</li>
                  <li>• تسجيل مدفوعات</li>
                  <li>• تحديث حالة السيارات</li>
                </ul>
              </div>
              <div className="flex items-center gap-2 bg-green-50 p-2 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-700">متصل - Live</span>
              </div>
            </div>
          </div>

          {/* Branch 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border-t-4 border-green-500">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-green-100 p-3 rounded-xl">
                <Building2 className="w-8 h-8 text-green-600" />
              </div>
              <div>
                <h4 className="text-slate-800 text-xl">الفرع الثاني</h4>
                <div className="text-sm text-slate-500">Branch 2</div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="bg-green-50 p-3 rounded-lg">
                <div className="text-slate-700 mb-1">العمليات</div>
                <ul className="text-sm text-slate-600 mr-4">
                  <li>• إنشاء عقود جديدة</li>
                  <li>• تسجيل مدفوعات</li>
                  <li>• تحديث حالة السيارات</li>
                </ul>
              </div>
              <div className="flex items-center gap-2 bg-green-50 p-2 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm text-green-700">متصل - Live</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <Zap className="w-8 h-8" />
            <h4 className="text-xl">تزامن فوري</h4>
          </div>
          <p className="text-white/90">
            أي تعديل في أي فرع يظهر فوراً في كل الفروع الأخرى والمقر الرئيسي - لا حاجة للانتظار أو التحديث اليدوي
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="w-8 h-8" />
            <h4 className="text-xl">صلاحيات حسب الفرع</h4>
          </div>
          <p className="text-white/90">
            كل فرع يرى ويعدل فقط بياناته، والمقر الرئيسي له رؤية شاملة - مع سجل كامل لكل التعديلات
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="w-8 h-8" />
            <h4 className="text-xl">مصدر واحد للحقيقة</h4>
          </div>
          <p className="text-white/90">
            لا يوجد تضارب في البيانات، الجميع يعمل على نفس قاعدة البيانات، تقارير موحدة ودقيقة
          </p>
        </div>
      </div>

      {/* Real-World Scenario */}
      <div className="bg-white rounded-2xl p-6 shadow-xl border-r-4 border-cyan-500">
        <h4 className="text-slate-800 text-xl mb-4 flex items-center gap-2">
          <RefreshCw className="w-6 h-6 text-cyan-600" />
          سيناريو واقعي: كيف يعمل التزامن؟
        </h4>
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-cyan-50 p-4 rounded-lg text-center">
            <div className="bg-cyan-600 text-white rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-2">١</div>
            <p className="text-sm text-slate-700">موظف في الفرع ١ يسجل دفعة جديدة</p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <div className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-2">٢</div>
            <p className="text-sm text-slate-700">النظام يحفظ البيانات في السحابة فوراً</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg text-center">
            <div className="bg-purple-600 text-white rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-2">٣</div>
            <p className="text-sm text-slate-700">الفرع ٢ والمقر الرئيسي يرون التحديث لحظياً</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg text-center">
            <div className="bg-green-600 text-white rounded-full w-10 h-10 flex items-center justify-center mx-auto mb-2">٤</div>
            <p className="text-sm text-slate-700">التقارير المالية تحدث تلقائياً</p>
          </div>
        </div>
      </div>
    </div>
  );
}



