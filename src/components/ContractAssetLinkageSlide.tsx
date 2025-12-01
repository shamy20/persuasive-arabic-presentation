import { Link2, Car, FileText, Database, CheckCircle, AlertCircle, History, ArrowRight } from 'lucide-react';

export default function ContractAssetLinkageSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-indigo-50 to-purple-50 p-8 pb-32 overflow-y-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-3 rounded-xl">
            <Link2 className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-slate-800 text-5xl">ربط العقود بالأصول (السيارات)</h2>
        </div>
        <p className="text-slate-700 text-xl mr-20">
          نموذج الربط الذكي الذي يضمن رؤية كاملة لحالة كل سيارة وعقد
        </p>
      </div>

      {/* Main Visual Flow */}
      <div className="grid grid-cols-3 gap-8 mb-8">
        {/* Car Asset Side */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-blue-500">
          <div className="text-center mb-6">
            <div className="bg-blue-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Car className="w-10 h-10 text-blue-600" />
            </div>
            <h3 className="text-slate-800 text-2xl mb-2">الأصل (السيارة)</h3>
            <div className="text-sm text-slate-500">Car Asset Record</div>
          </div>
          
          <div className="space-y-3">
            <div className="bg-slate-50 p-3 rounded-lg">
              <div className="text-slate-700 mb-1">معلومات السيارة</div>
              <ul className="text-sm text-slate-600 mr-4 space-y-1">
                <li>• الموديل والمواصفات</li>
                <li>• رقم اللوحة والهيكل</li>
                <li>• سنة الصنع</li>
                <li>• قيمة الشراء</li>
              </ul>
            </div>
            
            <div className="bg-blue-50 p-3 rounded-lg border-2 border-blue-200">
              <div className="text-blue-700 mb-1">الحالة الحالية</div>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-slate-700">متاحة / مؤجرة / مباعة</span>
              </div>
            </div>
            
            <div className="bg-slate-50 p-3 rounded-lg">
              <div className="text-slate-700 mb-1">سجل الصيانة</div>
              <div className="text-sm text-slate-600">تاريخ كامل للإصلاحات</div>
            </div>
          </div>
        </div>

        {/* Linkage Logic - Center */}
        <div className="flex flex-col items-center justify-center">
          <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-2xl p-8 text-white shadow-xl w-full">
            <div className="text-center mb-6">
              <Link2 className="w-12 h-12 mx-auto mb-3" />
              <h3 className="text-2xl mb-2">محرك الربط</h3>
              <div className="text-sm text-white/80">Linkage Engine</div>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-300" />
                  <span>علاقة ديناميكية</span>
                </div>
                <p className="text-sm text-white/80">
                  سيارة واحدة يمكن أن يكون لها عدة عقود عبر الزمن
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <Database className="w-5 h-5 text-blue-300" />
                  <span>تحديث تلقائي</span>
                </div>
                <p className="text-sm text-white/80">
                  حالة السيارة تتغير حسب حالة العقد النشط
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                <div className="flex items-center gap-2 mb-2">
                  <History className="w-5 h-5 text-yellow-300" />
                  <span>سجل كامل</span>
                </div>
                <p className="text-sm text-white/80">
                  كل ارتباط محفوظ بختم زمني ومستخدم
                </p>
              </div>
            </div>
          </div>
          
          {/* Arrows */}
          <div className="flex items-center gap-4 my-4">
            <ArrowRight className="w-6 h-6 text-purple-600" />
            <ArrowRight className="w-6 h-6 text-purple-600 rotate-180" />
          </div>
        </div>

        {/* Contract Side */}
        <div className="bg-white rounded-2xl p-8 shadow-xl border-t-4 border-green-500">
          <div className="text-center mb-6">
            <div className="bg-green-100 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <FileText className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-slate-800 text-2xl mb-2">العقد</h3>
            <div className="text-sm text-slate-500">Contract Record</div>
          </div>
          
          <div className="space-y-3">
            <div className="bg-slate-50 p-3 rounded-lg">
              <div className="text-slate-700 mb-1">معلومات العقد</div>
              <ul className="text-sm text-slate-600 mr-4 space-y-1">
                <li>• رقم العقد</li>
                <li>• نوع العقد (تمويلي/تأجير)</li>
                <li>• تاريخ البداية والنهاية</li>
                <li>• قيمة العقد</li>
              </ul>
            </div>
            
            <div className="bg-green-50 p-3 rounded-lg border-2 border-green-200">
              <div className="text-green-700 mb-1">مرتبط بسيارة</div>
              <div className="flex items-center gap-2 mt-2">
                <Car className="w-4 h-4 text-green-600" />
                <span className="text-sm text-slate-700">Car ID: XXX</span>
              </div>
            </div>
            
            <div className="bg-slate-50 p-3 rounded-lg">
              <div className="text-slate-700 mb-1">جدول السداد</div>
              <div className="text-sm text-slate-600">قائمة الأقساط والمدفوعات</div>
            </div>
          </div>
        </div>
      </div>

      {/* Use Cases Examples */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-green-100 p-2 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h4 className="text-slate-800 text-lg mb-1">سيناريو ١: سيارة في عقد نشط</h4>
              <p className="text-slate-600 text-sm">
                السيارة رقم A123 مرتبطة بعقد تمويلي نشط، حالتها "مؤجرة تمويلياً"، النظام يعرض تلقائياً: 
                العميل الحالي، الأقساط المتبقية، تاريخ انتهاء العقد
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg">
          <div className="flex items-start gap-3 mb-4">
            <div className="bg-blue-100 p-2 rounded-lg">
              <History className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h4 className="text-slate-800 text-lg mb-1">سيناريو ٢: سيارة لها سجل عقود</h4>
              <p className="text-slate-600 text-sm">
                السيارة رقم B456 كانت في عقد تأجير قصير، ثم عقد تمويلي انتهى بنقل الملكية، 
                النظام يحفظ كل التاريخ مع إمكانية الاستعلام الفوري
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Banner */}
      <div className="mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-xl">
        <div className="flex items-center gap-4">
          <AlertCircle className="w-10 h-10 flex-shrink-0" />
          <div>
            <h3 className="text-2xl mb-2">لماذا هذا الربط حاسم؟</h3>
            <p className="text-white/90 text-lg">
              بدون ربط دقيق، مستحيل معرفة: أي سيارة متاحة الآن؟ من المسؤول عنها؟ ما إجمالي الإيرادات المتوقعة منها؟ 
              متى تعود للأسطول المتاح؟ - هذا الربط يحول البيانات المبعثرة إلى رؤية تجارية واضحة
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



