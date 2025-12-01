import { Building2, Car, TrendingUp, Sparkles } from 'lucide-react';

export default function CoverSlide() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
      
      {/* Floating Icons */}
      <div className="absolute top-20 left-20 opacity-20">
        <Car className="w-24 h-24 text-white" />
      </div>
      <div className="absolute bottom-20 right-32 opacity-20">
        <Building2 className="w-20 h-20 text-white" />
      </div>
      <div className="absolute top-40 right-40 opacity-20">
        <TrendingUp className="w-16 h-16 text-white" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-16 text-center">
        {/* Logo Placeholder */}
        <div className="mb-8 w-32 h-32 bg-white/10 backdrop-blur-sm rounded-3xl flex items-center justify-center border-2 border-white/20">
          <Car className="w-16 h-16 text-white" />
        </div>

        {/* Title */}
        <div className="space-y-4 mb-8">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-yellow-300" />
            <span className="text-yellow-300 tracking-wider">نظام إدارة متكامل</span>
            <Sparkles className="w-8 h-8 text-yellow-300" />
          </div>
          
          <h1 className="text-white text-6xl mb-4">
            منصة ERP للتأجير التمويلي
          </h1>
          <h2 className="text-white text-5xl mb-6">
            وإدارة الأساطيل
          </h2>
          
          <div className="h-1 w-64 bg-gradient-to-r from-transparent via-white to-transparent mx-auto mb-8"></div>
          
          <p className="text-white/90 text-2xl max-w-3xl mx-auto leading-relaxed">
            حل تقني متطور مبني على Laravel Framework لإدارة عمليات التأجير التمويلي، 
            تأجير السيارات، وإدارة العقود والأساطيل بشكل موحد وآمن
          </p>
        </div>

        {/* Key Features Pills */}
        <div className="flex flex-wrap gap-4 justify-center mt-8">
          <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
            <span className="text-white">☁️ Cloud Deployment</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
            <span className="text-white">🔗 API Ready</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
            <span className="text-white">🌐 عربي - English</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
            <span className="text-white">🔐 نظام صلاحيات متقدم</span>
          </div>
        </div>

        {/* Subtitle */}
        <div className="mt-12 text-white/80 text-xl">
          عرض تقديمي تجاري - المنتج الأساسي MVP
        </div>
      </div>
    </div>
  );
}



