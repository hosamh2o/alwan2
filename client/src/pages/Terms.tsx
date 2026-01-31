import { useTranslation } from '@/hooks/useTranslation';

/**
 * Terms of Service Page
 * Design: Modern Energy - Legal document with clean typography
 * - Multi-language support
 * - Structured sections
 * - Professional layout
 */

export default function Terms() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -z-10"></div>

      <div className="container max-w-4xl">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-4">
            {t('footer.terms')}
          </h1>
          <p className="text-gray-400">
            آخر تحديث: يناير 2026 | Last Updated: January 2026
          </p>
        </div>

        {/* Content */}
        <div className="glass-effect p-8 md:p-12 rounded-2xl space-y-8">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              1. قبول الشروط | Acceptance of Terms
            </h2>
            <p className="text-gray-300 leading-relaxed">
              بالدخول واستخدام موقع ألوان للوجيستك، فإنك توافق على الالتزام بجميع الشروط والأحكام الواردة في هذه الاتفاقية. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام الموقع.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              2. استخدام الخدمات | Use of Services
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              توافق على استخدام الخدمات فقط للأغراض القانونية وبطريقة لا تنتهك حقوق الآخرين. يُحظر:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>نشر محتوى غير قانوني أو مسيء | Publishing illegal or offensive content</li>
              <li>محاولة الوصول غير المصرح به | Unauthorized access attempts</li>
              <li>التعدي على الملكية الفكرية | Intellectual property infringement</li>
              <li>الأنشطة الاحتيالية | Fraudulent activities</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              3. حسابات المستخدمين | User Accounts
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              عند إنشاء حساب، توافق على:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>توفير معلومات دقيقة وكاملة | Providing accurate and complete information</li>
              <li>الحفاظ على سرية كلمة المرور | Maintaining password confidentiality</li>
              <li>تحمل مسؤولية جميع الأنشطة | Assuming responsibility for all activities</li>
              <li>إخطارنا بأي استخدام غير مصرح | Notifying us of unauthorized use</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              4. الخدمات والأسعار | Services and Pricing
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              نحتفظ بالحق في:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>تعديل الخدمات والأسعار | Modify services and pricing</li>
              <li>إيقاف الخدمات مؤقتاً أو نهائياً | Suspend or discontinue services</li>
              <li>تحديد الحد الأقصى للاستخدام | Set usage limits</li>
              <li>رفض الخدمة لأي سبب | Refuse service for any reason</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              5. المسؤولية والتعويضات | Liability and Indemnification
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              لا تتحمل ألوان للوجيستك مسؤولية عن:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>الأضرار غير المباشرة أو العرضية | Indirect or incidental damages</li>
              <li>فقدان البيانات أو الأرباح | Loss of data or profits</li>
              <li>انقطاع الخدمة | Service interruptions</li>
              <li>الأخطاء أو الحذف غير المقصود | Unintended errors or deletions</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              6. الملكية الفكرية | Intellectual Property
            </h2>
            <p className="text-gray-300 leading-relaxed">
              جميع المحتوى على الموقع، بما في ذلك النصوص والصور والشعارات والتصاميم، محمي بحقوق الملكية الفكرية. لا يُسمح بنسخ أو توزيع أو تعديل أي محتوى دون إذن صريح.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              7. التعديلات على الشروط | Modifications to Terms
            </h2>
            <p className="text-gray-300 leading-relaxed">
              نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطار المستخدمين بأي تغييرات جوهرية. الاستمرار في استخدام الخدمات يعني قبولك للشروط المعدلة.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              8. القانون الحاكم | Governing Law
            </h2>
            <p className="text-gray-300 leading-relaxed">
              تخضع هذه الشروط لقوانين المملكة العربية السعودية. أي نزاع سيتم حله وفقاً للقوانين السعودية والاختصاص القضائي للمحاكم السعودية.
            </p>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              9. التواصل | Contact Us
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              للأسئلة أو الاستفسارات حول هذه الشروط:
            </p>
            <div className="space-y-2 text-gray-300">
              <p>البريد الإلكتروني: info@alwanlogistics.com</p>
              <p>الهاتف: 0562912620</p>
              <p>العنوان: الرياض، المملكة العربية السعودية</p>
            </div>
          </section>

          {/* Footer Note */}
          <div className="border-t border-white/10 pt-8 mt-8">
            <p className="text-gray-400 text-sm">
              شكراً لاستخدامك خدمات ألوان للوجيستك. نحن ملتزمون بتوفير أفضل خدمة ممكنة.
            </p>
            <p className="text-gray-400 text-sm mt-4">
              Thank you for using Alwan Logistics services. We are committed to providing the best possible service.
            </p>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-12">
          <a href="/" className="btn-outline">
            العودة إلى الرئيسية | Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
