/**
 * Translations for Alwan Logistics
 * Supports both Arabic (ar) and English (en)
 */

export type Language = 'ar' | 'en';

export const translations = {
  ar: {
    // Navigation
    nav: {
      home: 'الرئيسية',
      about: 'من نحن',
      services: 'خدماتنا',
      partners: 'شركاؤنا',
      join: 'انضم إلينا',
      contact: 'اتصل بنا',
    },

    // Hero Section
    hero: {
      title: 'ألوان للوجيستك',
      subtitle: 'نحرك الرياض، لنسابق الزمن',
      description:
        'الشريك اللوجستي الأول لأكبر منصات توصيل الطعام في المملكة. نوفر الأسطول، التكنولوجيا، والاحترافية لتصل وجباتكم ساخنة وبسرعة قياسية. مع أكثر من 500 مندوب نشط وآلاف الطلبات اليومية، نحن محرك الوجيستيات الذي يسابق الزمن.',
      cta1: 'انضم إلينا',
      cta2: 'تواصل معنا',
    },

    // About Section
    about: {
      title: 'من نحن',
      subtitle: 'قصة النجاح والابتكار',
      vision: 'الرؤية',
      visionText:
        'نحن نؤمن بأن اللوجيستيات الحديثة هي العمود الفقري للاقتصاد الرقمي السعودي.',
      mission: 'المهمة',
      missionText:
        'توفير خدمات توصيل استثنائية تدعم رؤية المملكة 2030 مع توظيف الكوادر السعودية المتميزة.',
      values: 'قيمنا الأساسية',
      speed: 'السرعة',
      speedDesc: 'توصيل فوري في أقل من 30 دقيقة',
      reliability: 'الموثوقية',
      reliabilityDesc: 'التزام مطلق بمعايير الخدمة العالية',
      quality: 'الجودة',
      qualityDesc: 'تفاصيل صغيرة تحدث فرقاً كبيراً',
      partnership: 'الشراكة',
      partnershipDesc: 'تحالفات استراتيجية مبنية على الثقة',
    },

    // Services Section
    services: {
      title: 'خدماتنا',
      subtitle: 'حلول لوجستية متكاملة',
      fastDelivery: 'التوصيل السريع',
      fastDeliveryDesc: 'توصيل فوري وموثوق لجميع الطلبات',
      technology: 'منصة تكنولوجية',
      technologyDesc: 'نظام ذكي لتتبع الطلبات في الوقت الفعلي',
      support: 'دعم 24/7',
      supportDesc: 'فريق دعم متاح على مدار الساعة',
      fleet: 'أسطول حديث',
      fleetDesc: 'مركبات مجهزة بأحدث التقنيات',
    },

    // Partners Section
    partners: {
      title: 'شركاء النجاح',
      subtitle: 'نتعاون مع أكبر منصات توصيل الطعام',
      trust: 'ثقة مستحقة',
      deliveries: 'عملية توصيل ناجحة شهرياً',
      onTime: 'معدل الالتزام بالمواعيد',
      rating: 'متوسط تقييم العملاء',
    },

    // Join Section
    join: {
      title: 'انضم إلى فريقنا',
      subtitle: 'كن جزءاً من أسرع فريق توصيل في الرياض',
      form: {
        fullName: 'الاسم الكامل',
        fullNamePlaceholder: 'أدخل اسمك الكامل',
        phone: 'رقم الجوال',
        phonePlaceholder: '05xxxxxxxxx',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'your@email.com',
        experience: 'خبرتك في التوصيل',
        selectExperience: 'اختر مستوى الخبرة',
        beginner: 'مبتدئ',
        intermediate: 'متوسط',
        experienced: 'ذو خبرة',
        submit: 'انضم الآن',
        processing: 'جاري المعالجة...',
        terms: 'بالنقر على "انضم الآن" أنت توافق على',
        termsLink: 'شروط الخدمة',
      },
      success: {
        title: 'شكراً لك!',
        message: 'تم استقبال طلبك بنجاح. سنتواصل معك قريباً لمناقشة التفاصيل.',
        submitAnother: 'ملء نموذج آخر',
      },
      benefits: {
        income: 'دخل جيد',
        incomeDesc: 'رواتب تنافسية وحوافز أداء',
        insurance: 'تأمين شامل',
        insuranceDesc: 'تأمين صحي وحماية ضد الحوادث',
        app: 'تطبيق ذكي',
        appDesc: 'تطبيق متقدم لإدارة الطلبات',
      },
    },

    // Contact Section
    contact: {
      title: 'اتصل بنا',
      subtitle: 'نحن هنا للإجابة على جميع أسئلتك',
      phone: 'الهاتف',
      email: 'البريد الإلكتروني',
      address: 'المقر الرئيسي',
      addressLocation: 'الرياض، المملكة العربية السعودية',
      addressStreet: 'حي النخيل، شارع الملك فهد',
    },

    // Footer
    footer: {
      brand: 'ألوان',
      description: 'الشريك اللوجستي الأول لمنصات توصيل الطعام',
      quickLinks: 'روابط سريعة',
      services: 'الخدمات',
      legal: 'القانوني',
      terms: 'شروط الخدمة',
      privacy: 'سياسة الخصوصية',
      usage: 'سياسة الاستخدام',
      copyright: 'جميع الحقوق محفوظة',
      whatsapp: 'تواصل عبر WhatsApp',
    },

    // 404 Page
    notFound: {
      title: 'الصفحة غير موجودة',
      description: 'عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.',
      home: 'العودة إلى الرئيسية',
      contact: 'اتصل بنا',
    },

    // Error Boundary
    error: {
      title: 'حدث خطأ ما',
      description: 'نعتذر عن المشكلة. يرجى تحديث الصفحة أو محاولة لاحقاً.',
      reload: 'تحديث الصفحة',
    },
  },

  en: {
    // Navigation
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      partners: 'Partners',
      join: 'Join Us',
      contact: 'Contact',
    },

    // Hero Section
    hero: {
      title: 'Alwan Logistics',
      subtitle: 'Moving Riyadh, Racing Against Time',
      description:
        'The leading logistics partner for the largest food delivery platforms in the Kingdom. We provide fleet, technology, and professionalism to deliver your meals hot and at record speed. With over 500 active riders and thousands of daily orders, we are the logistics engine that races against time.',
      cta1: 'Join Us',
      cta2: 'Contact Us',
    },

    // About Section
    about: {
      title: 'About Us',
      subtitle: 'A Story of Success and Innovation',
      vision: 'Vision',
      visionText:
        'We believe that modern logistics is the backbone of Saudi Arabia\'s digital economy.',
      mission: 'Mission',
      missionText:
        'Providing exceptional delivery services that support Saudi Vision 2030 while employing outstanding Saudi talent.',
      values: 'Core Values',
      speed: 'Speed',
      speedDesc: 'Instant delivery in less than 30 minutes',
      reliability: 'Reliability',
      reliabilityDesc: 'Absolute commitment to high service standards',
      quality: 'Quality',
      qualityDesc: 'Small details that make a big difference',
      partnership: 'Partnership',
      partnershipDesc: 'Strategic alliances built on trust',
    },

    // Services Section
    services: {
      title: 'Our Services',
      subtitle: 'Integrated Logistics Solutions',
      fastDelivery: 'Fast Delivery',
      fastDeliveryDesc: 'Instant and reliable delivery for all orders',
      technology: 'Technology Platform',
      technologyDesc: 'Smart system for real-time order tracking',
      support: '24/7 Support',
      supportDesc: 'Support team available around the clock',
      fleet: 'Modern Fleet',
      fleetDesc: 'Vehicles equipped with latest technologies',
    },

    // Partners Section
    partners: {
      title: 'Success Partners',
      subtitle: 'We collaborate with the largest food delivery platforms',
      trust: 'Deserved Trust',
      deliveries: 'successful deliveries per month',
      onTime: 'on-time commitment rate',
      rating: 'average customer rating',
    },

    // Join Section
    join: {
      title: 'Join Our Team',
      subtitle: 'Be part of Riyadh\'s fastest delivery team',
      form: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'Enter your full name',
        phone: 'Phone Number',
        phonePlaceholder: '05xxxxxxxxx',
        email: 'Email Address',
        emailPlaceholder: 'your@email.com',
        experience: 'Delivery Experience',
        selectExperience: 'Select experience level',
        beginner: 'Beginner',
        intermediate: 'Intermediate',
        experienced: 'Experienced',
        submit: 'Join Now',
        processing: 'Processing...',
        terms: 'By clicking "Join Now" you agree to our',
        termsLink: 'Terms of Service',
      },
      success: {
        title: 'Thank You!',
        message:
          'Your request has been received successfully. We will contact you soon to discuss the details.',
        submitAnother: 'Submit Another Form',
      },
      benefits: {
        income: 'Good Income',
        incomeDesc: 'Competitive salaries and performance bonuses',
        insurance: 'Comprehensive Insurance',
        insuranceDesc: 'Health insurance and accident protection',
        app: 'Smart App',
        appDesc: 'Advanced app for order management',
      },
    },

    // Contact Section
    contact: {
      title: 'Contact Us',
      subtitle: 'We\'re here to answer all your questions',
      phone: 'Phone',
      email: 'Email',
      address: 'Headquarters',
      addressLocation: 'Riyadh, Saudi Arabia',
      addressStreet: 'Al-Nakheel District, King Fahd Street',
    },

    // Footer
    footer: {
      brand: 'Alwan',
      description: 'The leading logistics partner for food delivery platforms',
      quickLinks: 'Quick Links',
      services: 'Services',
      legal: 'Legal',
      terms: 'Terms of Service',
      privacy: 'Privacy Policy',
      usage: 'Usage Policy',
      copyright: 'All rights reserved',
      whatsapp: 'Contact via WhatsApp',
    },

    // 404 Page
    notFound: {
      title: 'Page Not Found',
      description:
        'Sorry, the page you are looking for does not exist or has been moved.',
      home: 'Back to Home',
      contact: 'Contact Us',
    },

    // Error Boundary
    error: {
      title: 'Something Went Wrong',
      description:
        'We apologize for the issue. Please refresh the page or try again later.',
      reload: 'Reload Page',
    },
  },
};

export function getTranslation(language: Language, key: string): string {
  const keys = key.split('.');
  let value: any = translations[language];

  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      // Fallback to English if key not found
      value = translations.en;
      for (const fallbackK of keys) {
        if (value && typeof value === 'object' && fallbackK in value) {
          value = value[fallbackK];
        } else {
          return key; // Return key if not found
        }
      }
      return value;
    }
  }

  return value;
}
