import { Shield, Lock, Eye, UserCheck, History, AlertTriangle, CheckCircle, Database } from 'lucide-react';

export default function PermissionsSecuritySlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-red-50 to-rose-50 p-8 pb-32 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-gradient-to-br from-red-600 to-rose-600 p-3 rounded-xl">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-slate-800 text-5xl">الصلاحيات والأمان</h2>
        </div>
        <p className="text-slate-700 text-xl mr-20">
          نظام صلاحيات متقدم + سجل تعديلات كامل + ضمان عدم الفقد أو التلاعب
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* Left - Permissions System */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-blue-600">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-100 p-3 rounded-xl">
                <UserCheck className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-slate-800 text-2xl">نظام الأدوار والصلاحيات</h3>
            </div>

            <div className="space-y-4">
              {/* Admin Role */}
              <div className="bg-gradient-to-r from-purple-100 to-purple-200 rounded-xl p-4 border-r-4 border-purple-600">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
                  <h4 className="text-slate-800">المدير العام - Admin</h4>
                </div>
                <ul className="text-sm text-slate-600 mr-6 space-y-1">
                  <li>✓ صلاحيات كاملة على كل النظام</li>
                  <li>✓ إدارة المستخدمين والصلاحيات</li>
                  <li>✓ الوصول لكل التقارير</li>
                  <li>✓ حذف وتعديل أي بيانات</li>
                </ul>
              </div>

              {/* Finance Manager */}
              <div className="bg-gradient-to-r from-green-100 to-green-200 rounded-xl p-4 border-r-4 border-green-600">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  <h4 className="text-slate-800">مدير المالية - Finance Manager</h4>
                </div>
                <ul className="text-sm text-slate-600 mr-6 space-y-1">
                  <li>✓ رؤية كل العقود والمدفوعات</li>
                  <li>✓ تعديل المدفوعات والجداول</li>
                  <li>✓ إنشاء التقارير المالية</li>
                  <li>✗ لا يمكنه حذف عقود</li>
                </ul>
              </div>

              {/* Branch Manager */}
              <div className="bg-gradient-to-r from-blue-100 to-blue-200 rounded-xl p-4 border-r-4 border-blue-600">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  <h4 className="text-slate-800">مدير الفرع - Branch Manager</h4>
                </div>
                <ul className="text-sm text-slate-600 mr-6 space-y-1">
                  <li>✓ رؤية وتعديل بيانات فرعه فقط</li>
                  <li>✓ إنشاء عقود جديدة</li>
                  <li>✓ تسجيل مدفوعات</li>
                  <li>✗ لا يرى بيانات الفروع الأخرى</li>
                </ul>
              </div>

              {/* Employee */}
              <div className="bg-gradient-to-r from-orange-100 to-orange-200 rounded-xl p-4 border-r-4 border-orange-600">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-orange-600 rounded-full"></div>
                  <h4 className="text-slate-800">موظف - Employee</h4>
                </div>
                <ul className="text-sm text-slate-600 mr-6 space-y-1">
                  <li>✓ رؤية العقود فقط (Read Only)</li>
                  <li>✓ طباعة التقارير الأساسية</li>
                  <li>✗ لا يمكنه التعديل أو الحذف</li>
                  <li>✗ لا يمكنه رؤية البيانات المالية الحساسة</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Audit & Security */}
        <div className="space-y-6">
          {/* Audit Logs */}
          <div className="bg-gradient-to-br from-amber-600 to-orange-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="flex items-center gap-3 mb-6">
              <History className="w-10 h-10" />
              <h3 className="text-2xl">سجل التعديلات - Audit Logs</h3>
            </div>
            <p className="text-white/90 mb-6">
              كل عملية في النظام مسجلة: من قام بها؟ متى؟ ماذا كان قبل التعديل؟ ماذا أصبح بعد التعديل؟
            </p>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle className="w-5 h-5" />
                <span>ما يُسجّل:</span>
              </div>
              <ul className="text-sm text-white/90 mr-6 space-y-1">
                <li>• إنشاء أو تعديل عقد</li>
                <li>• إضافة أو حذف سيارة</li>
                <li>• تسجيل مدفوعات</li>
                <li>• تغيير صلاحيات مستخدم</li>
                <li>• تصدير تقارير</li>
              </ul>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="text-center">
                <Database className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm text-white/90">
                  السجلات محمية ولا يمكن حذفها حتى من المدير العام
                </p>
              </div>
            </div>
          </div>

          {/* Security Measures */}
          <div className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-red-600">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-red-100 p-3 rounded-xl">
                <Lock className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-slate-800 text-2xl">إجراءات الأمان</h3>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3 bg-green-50 p-4 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-800 mb-1">تشفير البيانات</div>
                  <div className="text-sm text-slate-600">جميع البيانات الحساسة مشفرة</div>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-green-50 p-4 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-800 mb-1">نسخ احتياطي تلقائي</div>
                  <div className="text-sm text-slate-600">نسخ يومي لقاعدة البيانات</div>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-green-50 p-4 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-800 mb-1">مصادقة ثنائية (اختياري)</div>
                  <div className="text-sm text-slate-600">طبقة أمان إضافية للحسابات الحساسة</div>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-green-50 p-4 rounded-lg">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-slate-800 mb-1">مراقبة نشاط غير عادي</div>
                  <div className="text-sm text-slate-600">تنبيهات عند محاولات دخول مشبوهة</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Critical Banner */}
      <div className="bg-gradient-to-r from-red-600 to-rose-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-start gap-4">
          <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl flex-shrink-0">
            <AlertTriangle className="w-10 h-10" />
          </div>
          <div>
            <h3 className="text-2xl mb-3">الضمانة الأساسية: لا فقد، لا حذف، لا تلاعب</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-5 h-5" />
                  <span>كل شيء مرئي</span>
                </div>
                <p className="text-sm text-white/90">من فعل ماذا ومتى</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <Lock className="w-5 h-5" />
                  <span>لا حذف نهائي</span>
                </div>
                <p className="text-sm text-white/90">الحذف = إخفاء فقط، البيانات محفوظة</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5" />
                  <span>صلاحيات محكمة</span>
                </div>
                <p className="text-sm text-white/90">كل مستخدم يرى ويعدل فقط ما يخصه</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



