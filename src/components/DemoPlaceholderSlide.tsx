import { Play, ExternalLink, Sparkles, Code } from 'lucide-react';

export default function DemoPlaceholderSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-900 via-purple-900 to-indigo-900 p-16 text-white">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-3 rounded-xl">
            <Play className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-5xl">عروض توضيحية ومشاريع سابقة</h2>
        </div>
        <p className="text-slate-300 text-xl mr-20">
          أمثلة حية لمشاريع مشابهة تم تنفيذها بنجاح
        </p>
      </div>

      {/* Demo Cards Grid */}
      <div className="grid grid-cols-2 gap-8 mb-8">
        {/* Demo 1 - POS System */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border-2 border-purple-500/30 hover:border-purple-500 transition-all">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-purple-500 p-3 rounded-xl flex-shrink-0">
              <Code className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl mb-2">مشروع ١: نظام إدارة عقود</h3>
              <p className="text-slate-300">عرض توضيحي لنظام مشابه</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl mb-4 overflow-hidden border border-slate-700 relative">
            <img
              src="/src/assets/pos-demo-preview.png"
              alt="POS Demo Preview"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="bg-slate-800/50 rounded-lg p-4 mb-4 border border-slate-700">
            <p className="text-sm text-slate-300 mb-2">🔐 بيانات الدخول:</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-slate-400">المستخدم:</span>
                <span className="text-white font-mono ml-2">admin</span>
              </div>
              <div>
                <span className="text-slate-400">كلمة المرور:</span>
                <span className="text-white font-mono ml-2">Tt6543211</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-slate-300">إدارة عقود متقدمة</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-slate-300">تقارير مالية شاملة</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-slate-300">نظام صلاحيات محكم</span>
            </div>
          </div>

          <a
            href="https://pos.mediaandsoft.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
          >
            <ExternalLink className="w-5 h-5" />
            <span>مشاهدة العرض التوضيحي</span>
          </a>
        </div>

        {/* Demo 2 Placeholder */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border-2 border-blue-500/30 hover:border-blue-500 transition-all">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-blue-500 p-3 rounded-xl flex-shrink-0">
              <Code className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl mb-2">مشروع ٢: نظام إدارة أصول</h3>
              <p className="text-slate-300">عرض لنظام تتبع الأصول</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 mb-6 min-h-48 flex items-center justify-center border border-slate-700">
            <div className="text-center">
              <Play className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <p className="text-slate-400">سيتم إضافة رابط العرض التوضيحي</p>
              <p className="text-sm text-slate-500 mt-2">[Demo Link Placeholder]</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-slate-300">تتبع حالة الأصول</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-slate-300">ربط الأصول بالعقود</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span className="text-slate-300">تقارير ROI</span>
            </div>
          </div>

          <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
            <ExternalLink className="w-5 h-5" />
            <span>مشاهدة العرض التوضيحي</span>
          </button>
        </div>

        {/* Demo 3 Placeholder */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border-2 border-green-500/30 hover:border-green-500 transition-all">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-green-500 p-3 rounded-xl flex-shrink-0">
              <Code className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl mb-2">مشروع ٣: نظام مدفوعات</h3>
              <p className="text-slate-300">عرض لنظام جداول السداد</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 mb-6 min-h-48 flex items-center justify-center border border-slate-700">
            <div className="text-center">
              <Play className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <p className="text-slate-400">سيتم إضافة رابط العرض التوضيحي</p>
              <p className="text-sm text-slate-500 mt-2">[Demo Link Placeholder]</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-slate-300">جداول سداد تلقائية</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-slate-300">تتبع المدفوعات</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-slate-300">تنبيهات الأقساط</span>
            </div>
          </div>

          <button className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
            <ExternalLink className="w-5 h-5" />
            <span>مشاهدة العرض التوضيحي</span>
          </button>
        </div>

        {/* Demo 4 Placeholder */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border-2 border-orange-500/30 hover:border-orange-500 transition-all">
          <div className="flex items-start gap-4 mb-6">
            <div className="bg-orange-500 p-3 rounded-xl flex-shrink-0">
              <Code className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl mb-2">مشروع ٤: لوحات معلومات</h3>
              <p className="text-slate-300">عرض لتقارير تفاعلية</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 mb-6 min-h-48 flex items-center justify-center border border-slate-700">
            <div className="text-center">
              <Play className="w-16 h-16 text-orange-400 mx-auto mb-4" />
              <p className="text-slate-400">سيتم إضافة رابط العرض التوضيحي</p>
              <p className="text-sm text-slate-500 mt-2">[Demo Link Placeholder]</p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span className="text-slate-300">رسوم بيانية تفاعلية</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span className="text-slate-300">تقارير فورية</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
              <span className="text-slate-300">فلاتر متقدمة</span>
            </div>
          </div>

          <button className="mt-6 w-full bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition-colors">
            <ExternalLink className="w-5 h-5" />
            <span>مشاهدة العرض التوضيحي</span>
          </button>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6">
        <div className="flex items-center gap-4">
          <Sparkles className="w-10 h-10 flex-shrink-0" />
          <div>
            <h3 className="text-2xl mb-2">العروض التوضيحية تثبت الخبرة</h3>
            <p className="text-white/90 text-lg">
              المشاريع السابقة تؤكد القدرة على تنفيذ أنظمة مماثلة بنجاح،
              وتوفر رؤية واقعية لما يمكن تحقيقه في هذا المشروع
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



