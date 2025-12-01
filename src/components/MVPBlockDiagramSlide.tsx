import { Database, Car, FileText, Users, DollarSign, BarChart3, Shield, Cloud, Layers, ArrowDown, ArrowLeft } from 'lucide-react';

export default function MVPBlockDiagramSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-50 to-blue-50 p-12">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-3">
          <div className="w-2 h-12 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></div>
          <h2 className="text-slate-800 text-4xl">مخطط النظام الأساسي MVP</h2>
        </div>
        <p className="text-slate-600 text-lg mr-6">
          البنية التقنية والوظيفية الكاملة للمنتج الأساسي - رسم دقيق وليس تصويري
        </p>
      </div>

      {/* Diagram Container */}
      <div className="bg-white rounded-2xl p-8 shadow-xl">
        {/* Top Layer - User Interface */}
        <div className="mb-6">
          <div className="text-center mb-4">
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full text-sm">
              طبقة واجهة المستخدم - User Interface Layer
            </span>
          </div>
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-4 text-center border-2 border-purple-300">
              <Users className="w-8 h-8 text-purple-700 mx-auto mb-2" />
              <div className="text-slate-800">لوحة الإدارة</div>
              <div className="text-xs text-slate-600 mt-1">Dashboard</div>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-4 text-center border-2 border-purple-300">
              <FileText className="w-8 h-8 text-purple-700 mx-auto mb-2" />
              <div className="text-slate-800">إدارة العقود</div>
              <div className="text-xs text-slate-600 mt-1">Contracts</div>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-4 text-center border-2 border-purple-300">
              <Car className="w-8 h-8 text-purple-700 mx-auto mb-2" />
              <div className="text-slate-800">إدارة الأسطول</div>
              <div className="text-xs text-slate-600 mt-1">Fleet</div>
            </div>
            <div className="bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl p-4 text-center border-2 border-purple-300">
              <BarChart3 className="w-8 h-8 text-purple-700 mx-auto mb-2" />
              <div className="text-slate-800">التقارير</div>
              <div className="text-xs text-slate-600 mt-1">Reports</div>
            </div>
          </div>
        </div>

        {/* Arrow Down */}
        <div className="flex justify-center mb-6">
          <ArrowDown className="w-8 h-8 text-blue-600 animate-bounce" />
        </div>

        {/* Middle Layer - Core Business Logic */}
        <div className="mb-6">
          <div className="text-center mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-full text-sm">
              طبقة المنطق التجاري - Business Logic Layer (Laravel)
            </span>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-300">
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-slate-800">محرك العقود</h4>
              </div>
              <ul className="space-y-1 text-sm text-slate-600 mr-4">
                <li>• إنشاء عقود تلقائي</li>
                <li>• حساب الأقساط</li>
                <li>• جداول السداد</li>
                <li>• تحويل الملكية</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border-2 border-green-300">
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-green-600 p-2 rounded-lg">
                  <Car className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-slate-800">محرك الأصول</h4>
              </div>
              <ul className="space-y-1 text-sm text-slate-600 mr-4">
                <li>• تتبع حالة السيارة</li>
                <li>• ربط بالعقود</li>
                <li>• تاريخ الصيانة</li>
                <li>• إدارة التوافر</li>
              </ul>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border-2 border-orange-300">
              <div className="flex items-center gap-2 mb-3">
                <div className="bg-orange-600 p-2 rounded-lg">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-slate-800">المحرك المالي</h4>
              </div>
              <ul className="space-y-1 text-sm text-slate-600 mr-4">
                <li>• حسابات الإيرادات</li>
                <li>• تتبع المدفوعات</li>
                <li>• التقارير المالية</li>
                <li>• ضمان عدم الفقد</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Arrow Down */}
        <div className="flex justify-center mb-6">
          <ArrowDown className="w-8 h-8 text-green-600 animate-bounce" />
        </div>

        {/* Security & Infrastructure Layer */}
        <div className="mb-6">
          <div className="text-center mb-4">
            <span className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-6 py-2 rounded-full text-sm">
              طبقة الأمان والبنية التحتية - Security & Infrastructure
            </span>
          </div>
          <div className="grid grid-cols-5 gap-3">
            <div className="bg-gradient-to-br from-red-100 to-red-200 rounded-xl p-4 text-center border-2 border-red-300">
              <Shield className="w-7 h-7 text-red-700 mx-auto mb-2" />
              <div className="text-sm text-slate-800">نظام الصلاحيات</div>
            </div>
            <div className="bg-gradient-to-br from-red-100 to-red-200 rounded-xl p-4 text-center border-2 border-red-300">
              <Database className="w-7 h-7 text-red-700 mx-auto mb-2" />
              <div className="text-sm text-slate-800">سجل التعديلات</div>
            </div>
            <div className="bg-gradient-to-br from-red-100 to-red-200 rounded-xl p-4 text-center border-2 border-red-300">
              <Cloud className="w-7 h-7 text-red-700 mx-auto mb-2" />
              <div className="text-sm text-slate-800">التزامن الفوري</div>
            </div>
            <div className="bg-gradient-to-br from-red-100 to-red-200 rounded-xl p-4 text-center border-2 border-red-300">
              <Layers className="w-7 h-7 text-red-700 mx-auto mb-2" />
              <div className="text-sm text-slate-800">API Gateway</div>
            </div>
            <div className="bg-gradient-to-br from-red-100 to-red-200 rounded-xl p-4 text-center border-2 border-red-300">
              <FileText className="w-7 h-7 text-red-700 mx-auto mb-2" />
              <div className="text-sm text-slate-800">PDF Engine</div>
            </div>
          </div>
        </div>

        {/* Arrow Down */}
        <div className="flex justify-center mb-6">
          <ArrowDown className="w-8 h-8 text-slate-600" />
        </div>

        {/* Data Layer */}
        <div>
          <div className="text-center mb-4">
            <span className="bg-gradient-to-r from-slate-700 to-slate-900 text-white px-6 py-2 rounded-full text-sm">
              طبقة البيانات - Data Layer (MySQL / PostgreSQL)
            </span>
          </div>
          <div className="bg-gradient-to-br from-slate-100 to-slate-200 rounded-xl p-6 border-2 border-slate-400">
            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <Database className="w-10 h-10 text-slate-700 mx-auto mb-2" />
                <div className="text-slate-800 mb-1">قاعدة البيانات الموحدة</div>
                <div className="text-xs text-slate-600">عقود + سيارات + مدفوعات + مستخدمين + صلاحيات</div>
              </div>
              <ArrowLeft className="w-6 h-6 text-slate-600" />
              <div className="text-center">
                <Cloud className="w-10 h-10 text-slate-700 mx-auto mb-2" />
                <div className="text-slate-800 mb-1">نسخ احتياطي تلقائي</div>
                <div className="text-xs text-slate-600">ضمان عدم فقدان البيانات</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



