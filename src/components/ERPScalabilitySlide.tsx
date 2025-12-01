import { TrendingUp, ArrowUp, ArrowLeft, ArrowRight, Layers, Rocket, Target } from 'lucide-react';

export default function ERPScalabilitySlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-emerald-50 to-cyan-50 p-8 pb-32 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-gradient-to-br from-emerald-600 to-cyan-600 p-3 rounded-xl">
            <Rocket className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-slate-800 text-5xl">رؤية التوسع: من MVP إلى ERP متكامل</h2>
        </div>
        <p className="text-slate-700 text-xl mr-20">
          النظام مصمم للنمو في ٣ اتجاهات واضحة ومدروسة
        </p>
      </div>

      {/* Core MVP - Center */}
      <div className="flex justify-center mb-8">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-3xl p-8 shadow-2xl text-white relative">
          <div className="absolute -top-4 -right-4 bg-yellow-500 rounded-full px-6 py-2">
            <span className="text-slate-900">النواة الحالية</span>
          </div>
          <Target className="w-16 h-16 mx-auto mb-4" />
          <h3 className="text-3xl text-center mb-4">MVP - المنتج الأساسي</h3>
          <div className="grid grid-cols-3 gap-3 text-sm">
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg text-center border border-white/20">
              التأجير التمويلي
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg text-center border border-white/20">
              تأجير السيارات
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-3 rounded-lg text-center border border-white/20">
              إدارة الأسطول
            </div>
          </div>
        </div>
      </div>

      {/* Three Directions */}
      <div className="grid grid-cols-3 gap-8">
        {/* Vertical Expansion */}
        <div className="relative">
          <div className="flex justify-center mb-4">
            <ArrowUp className="w-12 h-12 text-purple-600 animate-bounce" style={{ animationDuration: '2s' }} />
          </div>
          <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="text-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <ArrowUp className="w-10 h-10" />
              </div>
              <h3 className="text-2xl mb-2">التوسع الرأسي</h3>
              <p className="text-sm text-white/80">Vertical Expansion</p>
            </div>
            
            <div className="space-y-3">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <h4 className="mb-2">🎯 إضافة وحدات لنفس القطاع</h4>
                <ul className="text-sm text-white/90 mr-4 space-y-1">
                  <li>• إدارة الصيانة المتقدمة</li>
                  <li>• نظام التأمين على السيارات</li>
                  <li>• إدارة الوقود والمصروفات</li>
                  <li>• تتبع GPS للأسطول</li>
                  <li>• نظام حجز السيارات Online</li>
                  <li>• إدارة السائقين والمرافقين</li>
                </ul>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20 text-center">
                <span className="text-sm">النتيجة: نظام شامل لكل احتياجات تأجير السيارات</span>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Expansion */}
        <div className="relative">
          <div className="flex justify-center mb-4">
            <div className="flex items-center gap-2">
              <ArrowLeft className="w-8 h-8 text-blue-600" />
              <ArrowRight className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="text-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <ArrowRight className="w-10 h-10" />
              </div>
              <h3 className="text-2xl mb-2">التوسع الأفقي</h3>
              <p className="text-sm text-white/80">Horizontal Expansion</p>
            </div>
            
            <div className="space-y-3">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <h4 className="mb-2">🎯 إضافة قطاعات جديدة</h4>
                <ul className="text-sm text-white/90 mr-4 space-y-1">
                  <li>• تأجير معدات ثقيلة</li>
                  <li>• تأجير عقارات تجارية</li>
                  <li>• تمويل أصول أخرى (آلات، أجهزة)</li>
                  <li>• نظام إدارة مشاريع</li>
                  <li>• CRM لإدارة العملاء</li>
                  <li>• نظام الموارد البشرية</li>
                </ul>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20 text-center">
                <span className="text-sm">النتيجة: منصة ERP شاملة لكل جوانب الشركة</span>
              </div>
            </div>
          </div>
        </div>

        {/* Integration Expansion */}
        <div className="relative">
          <div className="flex justify-center mb-4">
            <Layers className="w-12 h-12 text-green-600 animate-pulse" />
          </div>
          <div className="bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="text-center mb-6">
              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Layers className="w-10 h-10" />
              </div>
              <h3 className="text-2xl mb-2">التوسع بالتكامل</h3>
              <p className="text-sm text-white/80">Integration Expansion</p>
            </div>
            
            <div className="space-y-3">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <h4 className="mb-2">🎯 ربط مع أنظمة خارجية</h4>
                <ul className="text-sm text-white/90 mr-4 space-y-1">
                  <li>• بوابات دفع إلكترونية</li>
                  <li>• أنظمة محاسبة (QuickBooks, Xero)</li>
                  <li>• منصات التسويق والإعلان</li>
                  <li>• نظام البنوك (Bank APIs)</li>
                  <li>• إشعارات SMS و WhatsApp</li>
                  <li>• أنظمة حكومية (مرور، تأمين)</li>
                </ul>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-3 rounded-xl border border-white/20 text-center">
                <span className="text-sm">النتيجة: نظام متصل بكل الخدمات الخارجية</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="mt-8 bg-white rounded-2xl p-6 shadow-xl">
        <h4 className="text-slate-800 text-xl mb-4 text-center">خارطة طريق التوسع المقترحة</h4>
        <div className="flex items-center justify-between">
          <div className="flex-1 text-center">
            <div className="bg-blue-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
              الآن
            </div>
            <div className="text-sm text-slate-700">MVP الأساسي</div>
            <div className="text-xs text-slate-500">٣-٤ أشهر تطوير</div>
          </div>
          <div className="h-1 flex-1 bg-gradient-to-r from-blue-600 to-purple-600"></div>
          <div className="flex-1 text-center">
            <div className="bg-purple-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
              المرحلة ٢
            </div>
            <div className="text-sm text-slate-700">توسع رأسي</div>
            <div className="text-xs text-slate-500">٢-٣ أشهر إضافية</div>
          </div>
          <div className="h-1 flex-1 bg-gradient-to-r from-purple-600 to-green-600"></div>
          <div className="flex-1 text-center">
            <div className="bg-green-600 text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
              المرحلة ٣
            </div>
            <div className="text-sm text-slate-700">تكامل + أفقي</div>
            <div className="text-xs text-slate-500">حسب الحاجة</div>
          </div>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="mt-6 bg-gradient-to-r from-emerald-600 to-cyan-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-4">
          <TrendingUp className="w-12 h-12 flex-shrink-0" />
          <div>
            <h3 className="text-2xl mb-2">لماذا هذا التصميم الذكي؟</h3>
            <p className="text-white/90 text-lg">
              البدء بـ MVP يضمن: تكلفة أولية معقولة، إثبات القيمة سريعاً، تجنب التعقيد الزائد، 
              ثم التوسع التدريجي حسب احتياجات العمل الفعلية - هذا هو النهج الصحيح لبناء ERP ناجح
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



