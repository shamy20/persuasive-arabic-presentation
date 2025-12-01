import { Code, Cloud, Database, Shield, Zap, Layers, Globe, Server } from 'lucide-react';

export default function SystemArchitectureSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 p-16 text-white">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 p-3 rounded-xl">
            <Server className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-5xl">البنية التقنية للنظام</h2>
        </div>
        <p className="text-slate-300 text-xl mr-20">
          تقنيات حديثة، موثوقة، وقابلة للتوسع
        </p>
      </div>

      {/* Main Architecture Diagram */}
      <div className="grid grid-cols-3 gap-8 mb-8">
        {/* Frontend Layer */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border-2 border-blue-500/30 hover:border-blue-500 transition-all">
          <div className="text-center mb-6">
            <div className="bg-blue-500 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Globe className="w-10 h-10" />
            </div>
            <h3 className="text-2xl mb-2">Frontend Layer</h3>
            <p className="text-slate-400 text-sm">طبقة الواجهة الأمامية</p>
          </div>

          <div className="space-y-3">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Code className="w-5 h-5 text-blue-400" />
                <span>HTML5 + CSS3</span>
              </div>
              <p className="text-sm text-slate-400">واجهة حديثة ومتجاوبة</p>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Code className="w-5 h-5 text-blue-400" />
                <span>JavaScript / Vue.js</span>
              </div>
              <p className="text-sm text-slate-400">تفاعل سلس وسريع</p>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Globe className="w-5 h-5 text-blue-400" />
                <span>RTL Support</span>
              </div>
              <p className="text-sm text-slate-400">دعم كامل للعربية والإنجليزية</p>
            </div>
          </div>
        </div>

        {/* Backend Layer - Laravel */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border-2 border-red-500/30 hover:border-red-500 transition-all">
          <div className="text-center mb-6">
            <div className="bg-red-500 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Code className="w-10 h-10" />
            </div>
            <h3 className="text-2xl mb-2">Backend - Laravel</h3>
            <p className="text-slate-400 text-sm">المحرك الأساسي للنظام</p>
          </div>

          <div className="space-y-3">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Layers className="w-5 h-5 text-red-400" />
                <span>Laravel Framework</span>
              </div>
              <p className="text-sm text-slate-400">إطار عمل PHP قوي ومستقر</p>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-red-400" />
                <span>RESTful API</span>
              </div>
              <p className="text-sm text-slate-400">واجهات برمجية جاهزة للتكامل</p>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-red-400" />
                <span>Authentication & Authorization</span>
              </div>
              <p className="text-sm text-slate-400">أمان متقدم للمصادقة والصلاحيات</p>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Code className="w-5 h-5 text-red-400" />
                <span>Business Logic</span>
              </div>
              <p className="text-sm text-slate-400">كل قواعد العمل والحسابات</p>
            </div>
          </div>
        </div>

        {/* Database Layer */}
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border-2 border-green-500/30 hover:border-green-500 transition-all">
          <div className="text-center mb-6">
            <div className="bg-green-500 p-4 rounded-full w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <Database className="w-10 h-10" />
            </div>
            <h3 className="text-2xl mb-2">Database Layer</h3>
            <p className="text-slate-400 text-sm">طبقة البيانات</p>
          </div>

          <div className="space-y-3">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Database className="w-5 h-5 text-green-400" />
                <span>MySQL / PostgreSQL</span>
              </div>
              <p className="text-sm text-slate-400">قاعدة بيانات علائقية قوية</p>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-5 h-5 text-green-400" />
                <span>Migrations & Seeding</span>
              </div>
              <p className="text-sm text-slate-400">إدارة هيكل البيانات بشكل احترافي</p>
            </div>

            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-green-400" />
                <span>Query Optimization</span>
              </div>
              <p className="text-sm text-slate-400">استعلامات سريعة ومحسنة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Cloud Infrastructure */}
      <div className="bg-gradient-to-br from-cyan-600 to-blue-700 rounded-2xl p-8 mb-8">
        <div className="flex items-center gap-4 mb-6">
          <Cloud className="w-12 h-12" />
          <div>
            <h3 className="text-2xl mb-1">Cloud Deployment - الاستضافة السحابية</h3>
            <p className="text-white/80">بنية تحتية مرنة وآمنة</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <div className="text-3xl mb-2">☁️</div>
            <div className="mb-1">AWS / Azure / GCP</div>
            <p className="text-xs text-white/80">خيارات متعددة للاستضافة</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <div className="text-3xl mb-2">🔄</div>
            <div className="mb-1">Auto Scaling</div>
            <p className="text-xs text-white/80">توسع تلقائي حسب الحمل</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <div className="text-3xl mb-2">💾</div>
            <div className="mb-1">Automated Backups</div>
            <p className="text-xs text-white/80">نسخ احتياطي يومي</p>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center border border-white/20">
            <div className="text-3xl mb-2">🌍</div>
            <div className="mb-1">CDN Support</div>
            <p className="text-xs text-white/80">سرعة عالية في كل مكان</p>
          </div>
        </div>
      </div>

      {/* Technical Advantages */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="w-8 h-8 text-blue-400" />
            <h4 className="text-xl">أمان عالي</h4>
          </div>
          <ul className="text-sm text-slate-300 space-y-2 mr-6">
            <li>• تشفير SSL/TLS</li>
            <li>• حماية من SQL Injection</li>
            <li>• CSRF Protection</li>
            <li>• نظام صلاحيات محكم</li>
          </ul>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <Zap className="w-8 h-8 text-yellow-400" />
            <h4 className="text-xl">أداء ممتاز</h4>
          </div>
          <ul className="text-sm text-slate-300 space-y-2 mr-6">
            <li>• Caching متقدم</li>
            <li>• تحميل صفحات سريع</li>
            <li>• استعلامات محسنة</li>
            <li>• CDN للملفات الثابتة</li>
          </ul>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <Layers className="w-8 h-8 text-purple-400" />
            <h4 className="text-xl">قابلية التوسع</h4>
          </div>
          <ul className="text-sm text-slate-300 space-y-2 mr-6">
            <li>• Modular Architecture</li>
            <li>• API First Design</li>
            <li>• Microservices Ready</li>
            <li>• Horizontal Scaling</li>
          </ul>
        </div>
      </div>
    </div>
  );
}



