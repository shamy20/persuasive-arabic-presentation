import { Building2, MapPin, Car, Users, TrendingUp, Briefcase } from 'lucide-react';

export default function BusinessScopeSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-100 p-8 pb-32 overflow-y-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-2 h-12 bg-gradient-to-b from-blue-600 to-indigo-600 rounded-full"></div>
          <h2 className="text-slate-800 text-5xl">نطاق العمل الحالي</h2>
        </div>
        <p className="text-slate-600 text-xl mr-6">
          حجم وطبيعة الأعمال التي يخدمها النظام
        </p>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* Left Column - Key Metrics */}
        <div className="space-y-6">
          {/* Branches Card */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border-r-4 border-blue-600 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-100 p-3 rounded-xl">
                    <Building2 className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-slate-800 text-2xl">البنية التنظيمية</h3>
                </div>
                <div className="space-y-3 mr-14">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <span className="text-slate-700 text-xl">مكتب رئيسي واحد</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Building2 className="w-5 h-5 text-green-600" />
                    <span className="text-slate-700 text-xl">فرعين نشطين</span>
                  </div>
                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl mt-4">
                    <p className="text-slate-600">
                      نظام موحد يربط جميع الفروع بالمقر الرئيسي في الوقت الفعلي
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Fleet Size Card */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border-r-4 border-green-600 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-green-100 p-3 rounded-xl">
                    <Car className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-slate-800 text-2xl">حجم الأسطول</h3>
                </div>
                <div className="mr-14">
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="text-5xl text-green-600">١٥٠</span>
                    <span className="text-slate-700 text-xl">سيارة</span>
                  </div>
                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl">
                    <p className="text-slate-600">
                      كل سيارة مرتبطة بعقد واحد أو أكثر، مع تتبع كامل لحالتها ومواصفاتها وتاريخها
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Business Model */}
        <div className="space-y-6">
          {/* Business Model Card */}
          <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-8 shadow-xl text-white h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                <Briefcase className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl">نموذج العمل الأساسي</h3>
            </div>

            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <h4 className="text-xl">التأجير التمويلي (Financial Leasing)</h4>
                </div>
                <p className="text-white/90 mr-6">
                  عقود بأقساط شهرية ثابتة تنتهي بنقل ملكية السيارة للعميل
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  <h4 className="text-xl">تأجير السيارات (Car Rental)</h4>
                </div>
                <p className="text-white/90 mr-6">
                  تأجير قصير ومتوسط المدى بعقود مرنة وسيارات قابلة لإعادة التأجير
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                  <h4 className="text-xl">إدارة العقود والأساطيل</h4>
                </div>
                <p className="text-white/90 mr-6">
                  متابعة دقيقة لحالة كل سيارة، ارتباطها بالعقود، الصيانة، والجداول المالية
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Banner - Users */}
      <div className="bg-white rounded-2xl p-6 shadow-lg flex items-center justify-between border-t-4 border-indigo-600">
        <div className="flex items-center gap-4">
          <div className="bg-indigo-100 p-4 rounded-xl">
            <Users className="w-10 h-10 text-indigo-600" />
          </div>
          <div>
            <h4 className="text-slate-800 text-xl mb-1">المستخدمون الأساسيون</h4>
            <p className="text-slate-600">فريق المالية + فريق العمليات + الإدارة العليا</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-3 rounded-xl">
          <TrendingUp className="w-6 h-6 text-green-600" />
          <span className="text-slate-700">نظام داخلي قابل للتوسع مستقبلاً</span>
        </div>
      </div>
    </div>
  );
}



