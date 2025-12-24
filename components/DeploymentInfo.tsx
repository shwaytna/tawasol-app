
import React from 'react';
import { 
  RocketLaunchIcon, 
  ArrowUpTrayIcon,
  LinkIcon,
  KeyIcon,
  CheckBadgeIcon,
  CloudIcon
} from '@heroicons/react/24/outline';

const DeploymentInfo: React.FC = () => {
  return (
    <div className="h-full overflow-y-auto p-6 bg-gray-50 text-gray-800 space-y-6 pb-20">
      <div className="flex items-center gap-3 border-b pb-4">
        <RocketLaunchIcon className="w-8 h-8 text-purple-600" />
        <h2 className="text-2xl font-bold text-purple-700">دليل النشر الأسهل (طريقة GitHub)</h2>
      </div>
      
      <p className="text-sm text-gray-600 bg-white p-4 rounded-xl shadow-sm border border-purple-100">
        بما أن Vercel يفضل التعامل مع GitHub، سنستخدم "طريقة الرفع اليدوي" إلى GitHub أولاً، وهي سهلة جداً ولا تحتاج لكتابة أوامر برمجية.
      </p>

      <div className="space-y-4">
        {/* Step 1 */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-purple-100">
          <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-2">
            <LinkIcon className="w-5 h-5 text-purple-500" />
            1. أنشئ مستودع (Repository)
          </h3>
          <p className="text-xs text-gray-600 mb-2">
            في حسابك بـ GitHub، اضغط على زر <strong>New</strong> لإنشاء مشروع جديد. سمه مثلاً <code>tawasol-app</code> واجعله <strong>Public</strong>.
          </p>
        </div>

        {/* Step 2 */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-purple-100">
          <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-2">
            <ArrowUpTrayIcon className="w-5 h-5 text-purple-500" />
            2. ارفع الملفات يدوياً
          </h3>
          <p className="text-xs text-gray-600 mb-2">
            بعد إنشاء المشروع، ستجد جملة <strong>"uploading an existing file"</strong>، اضغط عليها.
          </p>
          <div className="bg-purple-50 p-3 rounded-lg border border-dashed border-purple-300 text-center">
            <p className="text-[11px] text-purple-800 font-bold">اسحب كل ملفات تطبيقك وأفلتها هنا (بما في ذلك package.json)</p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-purple-100">
          <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-2">
            <CloudIcon className="w-5 h-5 text-purple-500" />
            3. الربط بـ Vercel
          </h3>
          <p className="text-xs text-gray-600">
            الآن ارجع لصفحة Vercel التي كنت فيها. ستجد اسم مشروعك <code>tawasol-app</code> قد ظهر تلقائياً. اضغط على زر <strong>Import</strong> بجانبه.
          </p>
        </div>

        {/* Step 4 */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-purple-100">
          <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-2">
            <KeyIcon className="w-5 h-5 text-purple-500" />
            4. أضف الـ API_KEY
          </h3>
          <p className="text-xs text-gray-600 mb-2">
            قبل الضغط على Deploy، افتح قسم <strong>Environment Variables</strong>:
          </p>
          <div className="bg-gray-800 text-white p-2 rounded text-[10px] font-mono">
            Key: API_KEY
            <br />Value: [مفتاح Gemini الخاص بك]
          </div>
        </div>
      </div>

      <div className="bg-green-50 p-4 rounded-xl border border-green-200 flex items-start gap-3">
        <CheckBadgeIcon className="w-6 h-6 text-green-600 shrink-0" />
        <div>
          <h4 className="font-bold text-green-800 text-sm">مبروك!</h4>
          <p className="text-[11px] text-green-700">
            بعد الضغط على Deploy، سيعطيك Vercel الرابط. وأي تعديل ترفعه لـ GitHub مستقبلاً سيقوم Vercel بتحديث التطبيق تلقائياً!
          </p>
        </div>
      </div>

      <div className="text-center pb-4">
        <p className="text-[10px] text-gray-400">
          ملاحظة: إذا كنت لا تزال تفضل الرفع المباشر بدون GitHub، جرب موقع <a href="https://app.netlify.com/drop" target="_blank" className="text-purple-600 underline">Netlify Drop</a> فهو يوفر صندوقاً كبيراً للسحب والإفلات.
        </p>
      </div>
    </div>
  );
};

export default DeploymentInfo;
