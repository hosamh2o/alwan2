import { useTranslation } from '@/hooks/useTranslation';

/**
 * Privacy Policy Page
 * Design: Modern Energy - Legal document with clean typography
 * - Multi-language support
 * - Structured sections
 * - Professional layout
 */

export default function Privacy() {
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
            {t('footer.privacy')}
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
              1. مقدمة | Introduction
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              تحترم شركة ألوان للوجيستك (Alwan Logistics) خصوصيتك وتلتزم بحماية بيانات المستخدمين. توضح هذه السياسة كيفية جمع واستخدام وحماية معلوماتك الشخصية.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Alwan Logistics respects your privacy and is committed to protecting your personal data. This policy explains how we collect, use, and protect your personal information.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              2. البيانات التي نجمعها | Data We Collect
            </h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold text-orange-500 mb-2">البيانات الشخصية | Personal Information</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-2">
                  <li>الاسم الكامل | Full Name</li>
                  <li>رقم الهاتف | Phone Number</li>
                  <li>البريد الإلكتروني | Email Address</li>
                  <li>العنوان | Address</li>
                  <li>معلومات الحساب البنكي (عند الحاجة) | Bank Account Information (if applicable)</li>
                </ul>
              </div>
              <div>
                <h3 className="text-lg font-bold text-purple-500 mb-2">بيانات الاستخدام | Usage Data</h3>
                <ul className="list-disc list-inside text-gray-300 space-y-2">
                  <li>سجل الطلبات | Order History</li>
                  <li>معلومات الجهاز | Device Information</li>
                  <li>عنوان IP | IP Address</li>
                  <li>بيانات الموقع الجغرافي | Location Data</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              3. استخدام البيانات | Data Usage
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              نستخدم بيانات المستخدمين للأغراض التالية:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
              <li>توفير وتحسين الخدمات | Providing and improving services</li>
              <li>معالجة الطلبات والدفع | Processing orders and payments</li>
              <li>التواصل معك بشأن الخدمات | Communicating about services</li>
              <li>الامتثال للمتطلبات القانونية | Complying with legal requirements</li>
              <li>منع الاحتيال والأنشطة غير القانونية | Preventing fraud and illegal activities</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              4. حماية البيانات | Data Protection
            </h2>
            <p className="text-gray-300 leading-relaxed">
              نستخدم تقنيات التشفير والحماية المتقدمة لحماية بيانات المستخدمين. جميع المعاملات محمية بـ SSL/TLS encryption. نحتفظ بالبيانات الشخصية فقط للمدة اللازمة لتقديم الخدمات.
            </p>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              5. حقوقك | Your Rights
            </h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              لديك الحق في:
            </p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>الوصول إلى بيانات الشخصية | Access your personal data</li>
              <li>تصحيح البيانات غير الدقيقة | Correct inaccurate data</li>
              <li>حذف البيانات | Delete your data</li>
              <li>الاعتراض على معالجة البيانات | Object to data processing</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-poppins font-bold text-white mb-4">
              6. التواصل | Contact Us
            </h2>
            <p className="text-gray-300 leading-relaxed">
              إذا كان لديك أي أسئلة حول سياسة الخصوصية، يرجى التواصل معنا على:
            </p>
            <div className="mt-4 space-y-2 text-gray-300">
              <p>البريد الإلكتروني: info@alwanlogistics.com</p>
              <p>الهاتف: 0562912620</p>
              <p>العنوان: الرياض، المملكة العربية السعودية</p>
            </div>
          </section>

          {/* Footer Note */}
          <div className="border-t border-white/10 pt-8 mt-8">
            <p className="text-gray-400 text-sm">
              تحتفظ ألوان للوجيستك بالحق في تحديث هذه السياسة في أي وقت. سيتم إخطار المستخدمين بأي تغييرات جوهرية عبر البريد الإلكتروني أو الموقع.
            </p>
            <p className="text-gray-400 text-sm mt-4">
              Alwan Logistics reserves the right to update this policy at any time. Users will be notified of any material changes via email or the website.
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
