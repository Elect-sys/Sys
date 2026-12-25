/* =====================================================================
   ELECTRICAL SYSTEMS — MULTI-PAGE & ANIMATED LIGHTNING ENGINE (AR / EN)
   1. Animated High-Voltage Canvas Lightning Strikes in Dark Background
   2. Top-of-Home Services Table + Dedicated Sub-Pages (Zero Duplicate Links)
      Pages: home | pricing | about | experience | certificates | skills
   3. Transparent Electrical Systems watermark on all gallery/service images
   4. dir="rtl" ↔ dir="ltr", localStorage, ?lang=ar|en, ?page=..., ATS Print
   ===================================================================== */

(() => {
  'use strict';

  /* -------------------------------------------------------------------
     1. TRANSLATION DICTIONARY
     ------------------------------------------------------------------- */
  const I18N = {
    ar: {
      pageTitle: 'Electrical Systems | الخدمات الكهربائية والأنظمة الذكية — أحمد مهران غرابيل',
      'brand.role': 'بإشراف: أحمد مهران غرابيل · مشرف كهرباء أول',
      'nav.home': 'الخدمات',
      'nav.pricing': 'الأسعار',
      'nav.about': 'البروفايل والاعتماد',
      'nav.experience': 'الخبرات',
      'nav.certificates': 'الشهادات',
      'nav.skills': 'المهارات والمؤهل',
      'nav.cta': 'واتساب مباشر',

      'common.backHome': '← العودة إلى الصفحة الرئيسية (جدول الخدمات)',

      'hero.badge': 'معتمد — وزارة الطاقة السعودية',
      'hero.slogan': 'نُضيء عالمك<br /><span class="en-term" style="font-size:0.54em;color:#f37321;">Powering Your World</span>',
      'hero.leadSupervisorLine': 'تحت إشراف: أحمد مهران جبريل غرابيل — مشرف كهرباء أول',
      'hero.name': 'أحمد مهران جبريل غرابيل',
      'hero.title': 'مشرف كهرباء أول / مراقب كهرباء (Senior Electrical Supervisor)',
      'hero.leadTagline': 'Expert electrical engineering and precision installations',
      'hero.servicesSummary': 'خدمات هندسية متكاملة في تركيب وبرمجة الأنظمة الذكية (KNX, DALI, BMS)، لوحات القوى والكنترول، الإنارة المعمارية، التأريض والصواعق، وشبكات IT/ELV بأسعار واضحة.',
      'hero.btnPricing': 'الدخول لصفحة الأسعار (100–150 ج.م/ساعة)',
      'hero.btnCv': 'تحميل السيرة الذاتية (PDF)',
      'hero.btnPrint': 'طباعة السيرة الذاتية / حفظ ATS PDF',
      'hero.btnPrintShort': 'حفظ ATS PDF',
      'hero.btnCvEn': 'السيرة الإنجليزية (EN PDF)',

      'homeTable.kicker': 'جدول الخدمات بالصور',
      'homeTable.title': 'جدول الأعمال والخدمات الكهربائية',
      'homeTable.subtitle': 'معرض الخدمات والأجهزة مباشرة في الصفحة الرئيسية — اضغط على أي خدمة للدخول إلى صفحة الأسعار التفصيلية أو لمعاينة الجهاز.',
      'homeTable.openPricingPage': 'فتح صفحة الأسعار الكاملة ←',
      'homeTable.colPricingLink': 'صفحة الأسعار',
      'homeTable.viewPriceBtn': 'عرض السعر ←',

      'directory.kicker': 'صفحات البروفايل والبنود المتخصصة',
      'directory.subtitle': 'تصفّح كل بند في صفحته المستقلة: صفحة الأسعار التفصيلية، ملف المشرف والاعتماد الرسمي، سجل الخبرات (12 مشروعاً)، معرض الشهادات والدورات، والمهارات والمؤهل الدراسي.',

      'services.title': 'حلول هندسية لكل دائرة كهربائية',
      'services.subtitle': 'الأعمال الهندسية المصوّرة مع تسعير الساعة المباشر وإمكانية الحجز الفوري عبر واتساب.',

      'pricing.kicker': 'جدول الأسعار بالساعة',
      'pricing.title': 'الخدمات المصوّرة والتسعير الكامل',
      'pricing.legend150': 'الأنظمة الذكية واللوحات والفحص: <strong>150 ج.م / ساعة</strong>',
      'pricing.legend100': 'تركيب الإنارة والتأسيس والصيانة: <strong>100 ج.م / ساعة</strong>',
      'pricing.colPhoto': 'صورة الجهاز / الخدمة',
      'pricing.colWork': 'الخدمة والأعمال المنفّذة',
      'pricing.colCat': 'التصنيف',
      'pricing.colRate': 'التسعير',
      'pricing.colAction': 'الطلب',
      'pricing.footnote': 'ملاحظة: الأسعار المعروضة لأعمال الإشراف الفني والتنفيذ بالساعة داخل نطاق العمل؛ وتتوفر تسعيرات مقطوعة (مقايسة / متر / نقطة) للمشاريع المتكاملة والفلل والمباني التجارية.',
      'pricing.requestQuote': 'اطلب مقايسة لمشروعك',
      'pricing.bookBtn': 'احجز الخدمة',
      'pricing.catAll': 'الكل',
      'pricing.catSmart': 'أنظمة ذكية (KNX/DALI/BMS)',
      'pricing.catPanels': 'لوحات القوى والكنترول',
      'pricing.catLighting': 'إنارة وتأسيس',
      'pricing.catEarthing': 'تأريض وصواعق',
      'pricing.catNetwork': 'شبكات IT وELV',
      'pricing.catTesting': 'فحص واختبار QA/QC',

      'about.kicker': 'نبذة عني والاعتمادات',
      'about.summary': '<strong>مشرف كهرباء ومقاولات بخبرة ميدانية تتجاوز 15 عاماً</strong> في الإشراف المباشر وتنفيذ الأعمال الكهربائية للمشاريع السكنية والتجارية والحكومية والبنية التحتية في مصر والمملكة العربية السعودية ودولة الكويت. متخصص في التركيب والتشغيل والصيانة وأنظمة التحكم الذكية (<span class="en-term">KNX, DALI, BMS</span>) وشبكات تكنولوجيا المعلومات (<span class="en-term">IT Networks</span>)، مع خبرة عملية في حصر الكميات والمواد، قراءة المخططات التنفيذية (<span class="en-term">Shop Drawings</span>)، إدارة فرق العمل ومقاولي الباطن، وتطبيق معايير الجودة والسلامة (<span class="en-term">QA/QC</span>).',
      'about.coverLetter': 'خطاب التقديم (Cover Letter PDF)',

      'personal.locationLabel': 'الموقع الحالي',
      'personal.locationValue': 'مصر / المملكة العربية السعودية (خبرة عمل في مصر والسعودية والكويت)',
      'personal.nationalityLabel': 'الجنسية وتاريخ الميلاد',
      'personal.nationalityValue': 'مصري · 20 يناير 1988',
      'personal.maritalLabel': 'الحالة الاجتماعية',
      'personal.maritalValue': 'متزوج',
      'personal.phonesLabel': 'الهاتف / واتساب',
      'personal.emailsLabel': 'البريد الإلكتروني',

      'approval.tag': 'اعتماد رسمي موثق',
      'approval.title': 'اعتماد مشرف كهرباء — وزارة الطاقة السعودية والمجموعة الاستشارية',
      'approval.desc': 'تاريخ الاعتماد: 10 يناير 2023؛ وتقييم اعتماد فريق مقاول لعقد MEAC-23-045 بالمنطقة الشرقية (مشروع تجهيز وتأثيث مبنى وزارة الطاقة بالظهران — شركة وجا): التقييم العام جيد جداً / مناسب.',

      'actions.previewDoc': 'معاينة المستند الرسمي',
      'actions.previewHardware': 'معاينة الجهاز',
      'actions.previewDiploma': 'معاينة شهادة الدبلوم',
      'actions.openPdf': 'عرض PDF الأصلي',
      'actions.viewCert': 'معاينة الشهادة',
      'actions.viewLinkedDoc': 'عرض شهادة الخبرة',
      'actions.badgeOnly': 'دورة مسجلة (بدون صورة شهادة مستقلة)',

      'exp.title': 'الخبرات العملية والمشاريع',
      'exp.subtitle': 'سجل ميداني موثّق يمتد عبر مصر والمملكة العربية السعودية ودولة الكويت، مع ربط كل خبرة بشهادة الخبرة أو الاعتماد المستخرج لها متى توفّر.',
      'exp.filterAll': 'الكل',
      'exp.filterEG': 'مصر',
      'exp.filterKSA': 'السعودية',
      'exp.filterKW': 'الكويت',
      'exp.projectPrefix': 'المشروع / المهام: ',

      'certs.kicker': 'معرض تفاعلي للمستندات الأصلية',
      'certs.title': 'الشهادات والدورات والاعتمادات',
      'certs.subtitle': 'معاينة مكبّرة (Lightbox) لكل شهادة وخطاب خبرة واعتماد رسمي، مع إمكانية البحث والفلترة وفتح ملف PDF الأصلي مباشرة.',
      'certs.searchLabel': 'ابحث في الشهادات',
      'certs.searchPlaceholder': 'ابحث باسم الشهادة أو الجهة أو السنة...',
      'certs.empty': 'لا توجد نتائج مطابقة للبحث أو التصنيف المختار.',
      'certs.catAll': 'الكل',
      'certs.catTechnical': 'شهادات تعليمية وتقنية',
      'certs.catTraining': 'دورات تدريبية',
      'certs.catExperience': 'شهادات خبرة من شركات',
      'certs.catApprovals': 'اعتمادات رسمية',

      'skills.kicker': 'معيار التنفيذ الهندسي',
      'skills.title': 'المهارات والكفاءات التقنية',
      'skills.subtitle': 'مزيج عملي يجمع بين الإشراف الميداني على شبكات القوى والتيار الخفيف، وأتمتة المباني الذكية، والأدوات الرقمية الحديثة لإدارة المشاريع والجودة.',
      'pillars.p1Title': 'اعتماد رسمي ومعايير QA/QC',
      'pillars.p1Sub': 'معتمد من وزارة الطاقة السعودية والمجموعة الاستشارية',
      'pillars.p2Title': 'الأنظمة الذكية وأتمتة المباني',
      'pillars.p2Sub': 'KNX · DALI · BMS · PLC · IT Networks',
      'pillars.p3Title': 'إدارة المواقع ومقاولي الباطن',
      'pillars.p3Sub': 'حصر الكميات · المخططات التنفيذية · تسليم الاستشاري',

      'edu.kicker': 'التأهيل الأكاديمي واللغات',
      'edu.title': 'المؤهل الدراسي واللغات',
      'edu.label': 'المؤهل الدراسي الأساسي',
      'edu.degree': 'دبلوم المدارس الثانوية الفنية الصناعية (نظام 3 سنوات) — تخصص صيانة وإصلاح المعدات الكهربائية',
      'edu.school': 'مدرسة فوه الثانوية الصناعية، مصر · سنة التخرج: 2007',

      'langs.label': 'الكفاءات اللغوية',
      'langs.arName': 'العربية',
      'langs.arLevel': 'اللغة الأم (ممتاز)',
      'langs.arNote': 'إجادة كاملة في المخاطبات الرسمية، التقارير الفنية، وإدارة فرق العمل.',
      'langs.enName': 'الإنجليزية',
      'langs.enLevel': 'متوسط إلى جيد جداً (B2)',
      'langs.enNote': 'متوسط إلى جيد جداً في المصطلحات الفنية وقراءة المخططات (شهادات B2 في الإنجليزية للأعمال).',

      'footer.locationLabel': 'الموقع:',
      'footer.contactsLabel': 'التواصل المباشر:',
      'footer.deployGuide': 'دليل النشر وربط الدومين (GitHub Pages / DNS)',
      'footer.copyright': '© 2026 Electrical Systems — أحمد مهران جبريل غرابيل — جميع الحقوق محفوظة.',

      'lightbox.prev': 'السابق',
      'lightbox.next': 'التالي',
      'deploy.title': 'دليل النشر وربط الدومين (GitHub Pages & DNS)',
      'deploy.html': `
        <h4>1) رفع الموقع مجاناً على GitHub Pages</h4>
        <ol>
          <li>أنشئ مستودعاً عاماً (Public Repository) على GitHub.</li>
          <li>ارفع جميع ملفات المشروع (<code>index.html</code>, <code>style.css</code>, <code>script.js</code>, <code>README.md</code>, <code>CNAME</code>, ومجلد <code>assets/</code>).</li>
          <li>من إعدادات المستودع: <strong>Settings → Pages → Build and deployment</strong> اختر <code>Deploy from a branch</code> ثم الفرع <code>main</code> والمجلد <code>/ (root)</code> واضغط <strong>Save</strong>.</li>
        </ol>
        <h4>2) ربط دومين electrical-systems.org من Hostinger إلى GitHub Pages</h4>
        <pre>Type: A     | Name: @   | Value: 185.199.108.153
Type: A     | Name: @   | Value: 185.199.109.153
Type: A     | Name: @   | Value: 185.199.110.153
Type: A     | Name: @   | Value: 185.199.111.153
Type: CNAME | Name: www | Value: &lt;username&gt;.github.io</pre>
        <p>ملف <code>CNAME</code> مضبوط بالفعل على <code>electrical-systems.org</code>. بعد انتشار DNS فعّل <strong>Enforce HTTPS</strong> في Settings → Pages.</p>
        <h4>3) تجربة دومين محلي على جهازك (hosts)</h4>
        <pre>127.0.0.1   electrical-systems.local</pre>
      `
    },
    en: {
      pageTitle: 'Electrical Systems | Smart Automation & Electrical Services — Ahmed Mahran',
      'brand.role': 'Led by: Ahmed Mahran Gharabil · Senior Electrical Supervisor',
      'nav.home': 'Services',
      'nav.pricing': 'Pricing',
      'nav.about': 'Profile & Approval',
      'nav.experience': 'Experience',
      'nav.certificates': 'Certificates',
      'nav.skills': 'Skills & Education',
      'nav.cta': 'WhatsApp Direct',

      'common.backHome': '← Back to Home (Services Table)',

      'hero.badge': 'Approved — Saudi Ministry of Energy',
      'hero.slogan': 'Powering<br />Your World',
      'hero.leadSupervisorLine': 'Led by: Ahmed Mahran Gebril Gharabil — Senior Electrical Supervisor',
      'hero.name': 'Ahmed Mahran Gebril Gharabil',
      'hero.title': 'Senior Electrical Supervisor / Electrical Inspector',
      'hero.leadTagline': 'Expert electrical engineering and precision installations',
      'hero.servicesSummary': 'End-to-end engineering services for KNX, DALI & BMS smart automation, MDB/PLC/VFD control panels, architectural lighting, earthing & lightning protection, and IT/ELV networks with transparent rates.',
      'hero.btnPricing': 'Open Pricing Page (100–150 EGP/hr)',
      'hero.btnCv': 'Download CV (PDF)',
      'hero.btnPrint': 'Print CV / Save ATS PDF',
      'hero.btnPrintShort': 'Save ATS PDF',
      'hero.btnCvEn': 'Arabic CV (AR PDF)',

      'homeTable.kicker': 'Illustrated Services Directory',
      'homeTable.title': 'Electrical Works & Services Table',
      'homeTable.subtitle': 'Hardware & service schedule right on the home page — click any row to inspect equipment or jump straight to the Pricing page.',
      'homeTable.openPricingPage': 'Open Full Pricing Page →',
      'homeTable.colPricingLink': 'Pricing Page',
      'homeTable.viewPriceBtn': 'View Price →',

      'directory.kicker': 'Dedicated Profile & Credentials Pages',
      'directory.subtitle': 'Explore each item in its dedicated view: full hourly pricing schedule, Supervisor Profile & official approval, 12 Work Experiences, Certificates Gallery, and Technical Skills & Diploma.',

      'services.title': 'Solutions for Every Circuit',
      'services.subtitle': 'Illustrated engineering works with transparent hourly rates and direct WhatsApp booking.',

      'pricing.kicker': 'Services & Hourly Rates Schedule',
      'pricing.title': 'Illustrated Services & Full Pricing',
      'pricing.legend150': 'Smart Systems, Panels & QA/QC: <strong>150 EGP / hr</strong>',
      'pricing.legend100': 'Lighting, First-Fix & Maintenance: <strong>100 EGP / hr</strong>',
      'pricing.colPhoto': 'Equipment / Service Photo',
      'pricing.colWork': 'Scope & Included Works',
      'pricing.colCat': 'Category',
      'pricing.colRate': 'Rate',
      'pricing.colAction': 'Book',
      'pricing.footnote': 'Note: Listed hourly rates cover specialist technical supervision and execution; lump-sum / per-point BOQ quotes are available for full villas, commercial buildings, and turnkey packages.',
      'pricing.requestQuote': 'Request Project Quote',
      'pricing.bookBtn': 'Book Service',
      'pricing.catAll': 'All',
      'pricing.catSmart': 'Smart Systems (KNX/DALI/BMS)',
      'pricing.catPanels': 'Power & Control Panels',
      'pricing.catLighting': 'Lighting & Wiring',
      'pricing.catEarthing': 'Earthing & Lightning',
      'pricing.catNetwork': 'IT & ELV Networks',
      'pricing.catTesting': 'QA/QC Testing & Commissioning',

      'about.kicker': 'About & Official Approvals',
      'about.summary': '<strong>Electrical & Contracting Supervisor with 15+ years of hands-on field experience</strong> supervising and executing electrical installations across residential, commercial, governmental, and infrastructure projects in Egypt, Saudi Arabia, and Kuwait. Specialized in installation, testing, commissioning, maintenance, smart building automation (<span class="en-term">KNX, DALI, BMS</span>), and <span class="en-term">IT Networks</span>, with practical expertise in BOQ & material take-offs, <span class="en-term">Shop Drawings</span>, subcontractor & crew leadership, and strict <span class="en-term">QA/QC</span> & safety compliance.',
      'about.coverLetter': 'Cover Letter (PDF)',

      'personal.locationLabel': 'Location',
      'personal.locationValue': 'Egypt / Saudi Arabia (Work history in Egypt, KSA & Kuwait)',
      'personal.nationalityLabel': 'Nationality & DOB',
      'personal.nationalityValue': 'Egyptian · January 20, 1988',
      'personal.maritalLabel': 'Marital Status',
      'personal.maritalValue': 'Married',
      'personal.phonesLabel': 'Phone / WhatsApp',
      'personal.emailsLabel': 'Email',

      'approval.tag': 'Verified Official Approval',
      'approval.title': 'Electrical Supervisor Approval — Saudi Ministry of Energy & Consultancy Group',
      'approval.desc': 'Approval Date: January 10, 2023; Contractor Team Qualification for Contract MEAC-23-045 in the Eastern Province (Ministry of Energy HQ Fit-Out Project, Dhahran — WAJA Company): Overall Rating Very Good / Suitable.',

      'actions.previewDoc': 'Preview Official Document',
      'actions.previewHardware': 'Preview Hardware',
      'actions.previewDiploma': 'Preview Diploma Scan',
      'actions.openPdf': 'Open Original PDF',
      'actions.viewCert': 'Preview Certificate',
      'actions.viewLinkedDoc': 'View Experience Letter',
      'actions.badgeOnly': 'Recorded Training (No standalone image file)',

      'exp.title': 'Work Experience & Projects',
      'exp.subtitle': 'Documented field career spanning Egypt, Saudi Arabia, and Kuwait, linking each role directly to its verified experience certificate or official approval where available.',
      'exp.filterAll': 'All',
      'exp.filterEG': 'Egypt',
      'exp.filterKSA': 'Saudi Arabia',
      'exp.filterKW': 'Kuwait',
      'exp.projectPrefix': 'Project / Scope: ',

      'certs.kicker': 'Interactive Archive of Original Documents',
      'certs.title': 'Certificates, Courses & Approvals',
      'certs.subtitle': 'Full-resolution lightbox preview for every certificate, experience letter, diploma, and official approval — with search, category filters, and original PDF access.',
      'certs.searchLabel': 'Search certificates',
      'certs.searchPlaceholder': 'Search by title, issuer, or year...',
      'certs.empty': 'No documents match your current search or filter.',
      'certs.catAll': 'All',
      'certs.catTechnical': 'Academic & Technical',
      'certs.catTraining': 'Training Courses',
      'certs.catExperience': 'Experience Letters',
      'certs.catApprovals': 'Official Approvals',

      'skills.kicker': 'Engineering Execution Standard',
      'skills.title': 'Technical Skills & Competencies',
      'skills.subtitle': 'A practical blend of on-site supervision for power & ELV systems, smart building automation, and modern digital tools for project management and QA/QC.',
      'pillars.p1Title': 'Official Approval & QA/QC Standards',
      'pillars.p1Sub': 'Approved by Saudi Ministry of Energy & Consultancy Group',
      'pillars.p2Title': 'Smart Systems & Building Automation',
      'pillars.p2Sub': 'KNX · DALI · BMS · PLC · IT Networks',
      'pillars.p3Title': 'Site Leadership & Subcontractors',
      'pillars.p3Sub': 'BOQ · Shop Drawings · Consultant Handover',

      'edu.kicker': 'Academic Qualification & Languages',
      'edu.title': 'Education & Languages',
      'edu.label': 'Primary Qualification',
      'edu.degree': 'Industrial Secondary Technical School Diploma (3-Year System) — Maintenance & Repair of Electrical Equipment',
      'edu.school': 'Fowa Industrial Secondary School, Egypt · Graduation Year: 2007',

      'langs.label': 'Language Proficiency',
      'langs.arName': 'Arabic',
      'langs.arLevel': 'Native (Excellent)',
      'langs.arNote': 'Full proficiency in official correspondence, technical reporting, and crew leadership.',
      'langs.enName': 'English',
      'langs.enLevel': 'Intermediate to Very Good (B2)',
      'langs.enNote': 'Strong command of technical terminology and drawings (B2 Business English certificates).',

      'footer.locationLabel': 'Location:',
      'footer.contactsLabel': 'Direct Contact:',
      'footer.deployGuide': 'Deployment & Custom Domain Guide (GitHub Pages / DNS)',
      'footer.copyright': '© 2026 Electrical Systems — Ahmed Mahran Gebril Gharabil — All Rights Reserved.',

      'lightbox.prev': 'Previous',
      'lightbox.next': 'Next',
      'deploy.title': 'Deployment & Custom Domain Guide (GitHub Pages & DNS)',
      'deploy.html': `
        <h4>1) Deploy Free on GitHub Pages</h4>
        <ol>
          <li>Create a public repository on GitHub.</li>
          <li>Upload all project files (<code>index.html</code>, <code>style.css</code>, <code>script.js</code>, <code>README.md</code>, <code>CNAME</code>, and <code>assets/</code>).</li>
          <li>Go to <strong>Settings → Pages → Build and deployment</strong>, choose <code>Deploy from a branch</code>, branch <code>main</code>, folder <code>/ (root)</code>, and save.</li>
        </ol>
        <h4>2) Connect electrical-systems.org from Hostinger to GitHub Pages</h4>
        <pre>Type: A     | Name: @   | Value: 185.199.108.153
Type: A     | Name: @   | Value: 185.199.109.153
Type: A     | Name: @   | Value: 185.199.110.153
Type: A     | Name: @   | Value: 185.199.111.153
Type: CNAME | Name: www | Value: &lt;username&gt;.github.io</pre>
        <p><code>CNAME</code> is already set to <code>electrical-systems.org</code>. Enable <strong>Enforce HTTPS</strong> after DNS verification.</p>
        <h4>3) Local Domain Testing (hosts file)</h4>
        <pre>127.0.0.1   electrical-systems.local</pre>
      `
    }
  };

  /* -------------------------------------------------------------------
     2. SERVICES & PRICING CATALOG
     ------------------------------------------------------------------- */
  const SERVICES = [
    {
      id: 'srv-knx-dali',
      cat: 'smart',
      img: 'assets/services/srv_knx_dali.jpg',
      rate: { ar: '150 ج.م / ساعة', en: '150 EGP / hr' },
      rateNote: { ar: 'أو مقايسة مشروع كاملة', en: 'Or turnkey BOQ quote' },
      title: {
        ar: 'أعمال الأنظمة الذكية (KNX · DALI · BMS)',
        en: 'Smart Building Automation (KNX · DALI · BMS)'
      },
      scope: {
        ar: 'تأسيس، تركيب، وربط وحدات التحكم الذكية (Actuators, DALI Gateways, Smart Touch Keypads) ومفاتيح المشاهد، برمجة الإضاءة والتكييف والستائر، والربط مع أنظمة إدارة المباني BMS.',
        en: 'Installation, wiring, and commissioning of DIN-rail KNX actuators, DALI lighting gateways, smart touch keypads, scene controllers, HVAC/shading integration, and BMS links.'
      }
    },
    {
      id: 'srv-panels',
      cat: 'panels',
      img: 'assets/services/srv_control_panels.jpg',
      rate: { ar: '150 ج.م / ساعة', en: '150 EGP / hr' },
      rateNote: { ar: 'إشراف وتنفيذ فني متخصص', en: 'Specialist panel execution' },
      title: {
        ar: 'لوحات القوى والتحكم (MDB · SMDB · PLC · VFD)',
        en: 'Power & Control Panels (MDB · SMDB · PLC · VFD)'
      },
      scope: {
        ar: 'تجميع وتوصيل لوحات التوزيع الرئيسية والفرعية، لوحات التحكم الصناعية، محركات التردد المتغير (VFDs)، وحساسات PLC (4-20 mA)، مع تنسيق الكابلات والبارات النحاسية والاختبار قبل التشغيل.',
        en: 'Assembly, termination, and commissioning of MDB/SMDB power boards, industrial control cabinets, VFD drives, PLC & 4-20 mA loops, busbars, and dressed harnesses.'
      }
    },
    {
      id: 'srv-lighting',
      cat: 'lighting',
      img: 'assets/services/srv_lighting.jpg',
      rate: { ar: '100 ج.م / ساعة', en: '100 EGP / hr' },
      rateNote: { ar: 'تركيب وتأسيس وصيانة', en: 'Installation & maintenance' },
      title: {
        ar: 'الإنارة المعمارية والتأسيس والتشطيبات الكهربائية',
        en: 'Architectural Lighting, First-Fix & Finishing'
      },
      scope: {
        ar: 'تركيب بروفايلات الليد الغاطسة (Linear LED)، التراك لايت، السبوتات المعمارية، وحدات الإنارة الحديثة، سحب الأسلاك وتأسيس المواسير والعلب، وأعمال الصيانة الدورية للفلل والمحلات.',
        en: 'Precision installation of recessed linear LED profiles, magnetic/track spotlights, architectural luminaires, conduit/wiring rough-in, and residential/commercial maintenance.'
      }
    },
    {
      id: 'srv-earthing',
      cat: 'earthing',
      img: 'assets/services/srv_earthing.jpg',
      rate: { ar: '150 ج.م / ساعة', en: '150 EGP / hr' },
      rateNote: { ar: 'وفق المواصفات القياسية', en: 'Standard-compliant' },
      title: {
        ar: 'أنظمة التأريض والحماية من الصواعق (Earthing & SPD)',
        en: 'Earthing & Lightning Protection Systems'
      },
      scope: {
        ar: 'تركيب أوتاد التأريض النحاسية، بارات التساوي الأرضي، الكابلات المجدولة، ومانعات الصواعق وموانع الاندفاع المفاجئ (SPD)، وفحص مقاومة الأرضي وفق كود بحرة والمواصفات المعتمدة.',
        en: 'Installation of copper earthing busbars, grounding rods/clamps, braided copper straps, air terminals, surge protection devices (SPD), and earth resistance verification.'
      }
    },
    {
      id: 'srv-it-elv',
      cat: 'network',
      img: 'assets/services/srv_it_elv.jpg',
      rate: { ar: '150 ج.م / ساعة', en: '150 EGP / hr' },
      rateNote: { ar: 'شبكات وتيار خفيف', en: 'Structured IT & ELV' },
      title: {
        ar: 'شبكات المعلومات والتيار الخفيف (IT Networks & ELV)',
        en: 'IT Networks & ELV Structured Cabling'
      },
      scope: {
        ar: 'تمديد وتجهيز كابلات Cat6A والألياف البصرية (Fiber Optics)، تجميع راكات الشبكات وPatch Panels، سويتشات PoE، وأنظمة كاميرات المراقبة والتحكم بالدخول وإنذار الحريق.',
        en: 'Cat6A copper and fiber-optic cabling, network rack dressing, patch panel termination, PoE switches, CCTV, access control, and ELV infrastructure integration.'
      }
    },
    {
      id: 'srv-qa-qc',
      cat: 'testing',
      img: 'assets/services/srv_qa_qc.jpg',
      rate: { ar: '150 ج.م / ساعة', en: '150 EGP / hr' },
      rateNote: { ar: 'فحص وتسليم استشاري', en: 'QA/QC & handover' },
      title: {
        ar: 'الفحص الهندسي واختبارات التشغيل (QA/QC & Testing)',
        en: 'Electrical Inspection, Testing & QA/QC Handover'
      },
      scope: {
        ar: 'اختبارات العزل (Megger) والاستمرارية والأحمال، مراجعة المخططات التنفيذية (Shop Drawings) وحصر الكميات والمواد (BOQ)، وتجهيز ملفات التسليم للاستشاري.',
        en: 'Insulation resistance (Megger), continuity & load testing, shop drawing verification, BOQ & material take-offs, and consultant handover documentation.'
      }
    }
  ];

  const DIRECTORY_PAGES = [
    {
      page: 'pricing',
      code: '01/',
      title: { ar: 'صفحة الأسعار والتعاقد', en: 'Pricing & Rates Page' },
      sub: { ar: '100 – 150 ج.م / ساعة + عرض البطاقات المصوّرة وحجز واتساب', en: '100 – 150 EGP/hr + Illustrated Cards & Direct Booking' }
    },
    {
      page: 'about',
      code: '02/',
      title: { ar: 'البروفايل والاعتماد الرسمي', en: 'Supervisor Profile & Approval' },
      sub: { ar: 'أحمد مهران غرابيل + اعتماد وزارة الطاقة السعودية (MEAC-23-045)', en: 'Ahmed Mahran Gharabil + Saudi Ministry of Energy Approval' }
    },
    {
      page: 'experience',
      code: '03/',
      title: { ar: 'صفحة الخبرات والمشاريع', en: 'Work Experience & Projects' },
      sub: { ar: '12 شركة ومشروعاً في مصر والسعودية والكويت مع الفلترة', en: '12 Major Roles across Egypt, KSA & Kuwait with Filters' }
    },
    {
      page: 'certificates',
      code: '04/',
      title: { ar: 'صفحة الشهادات والدورات', en: 'Certificates & Courses Gallery' },
      sub: { ar: 'معرض Lightbox تفاعلي + بحث + PDF أصلي لكل شهادة', en: 'Interactive Lightbox + Live Search + Original PDFs' }
    },
    {
      page: 'skills',
      code: '05/',
      title: { ar: 'صفحة المهارات والمؤهل', en: 'Skills, Diploma & Languages' },
      sub: { ar: 'الكفاءات التقنية + دبلوم 2007 + العربية والإنجليزية (B2)', en: 'Technical Stack + 2007 Diploma + Arabic & English (B2)' }
    }
  ];

  /* -------------------------------------------------------------------
     3. WORK EXPERIENCE DATA (12 Roles — Clean, No Termination/Offer Docs)
     ------------------------------------------------------------------- */
  const EXPERIENCES = [
    {
      country: 'EG',
      period: { ar: '15 أبريل 2026 – حتى الآن', en: 'April 15, 2026 – Present' },
      role: { ar: 'مشرف كهرباء موقع', en: 'Site Electrical Supervisor' },
      company: {
        ar: 'شركة السلام للمقاولات العامة والتوريدات العمومية (مصر)',
        en: 'El Salam for Contracting & General Supplying (Egypt)'
      },
      project: {
        ar: 'قرية بلايا الساحل الشمالي (Playa). الإشراف المباشر على التركيبات الكهربائية، مطابقة المخططات التنفيذية والجدول الزمني، وتطبيق معايير الجودة والسلامة والتنسيق مع الاستشاريين.',
        en: 'Playa Village, North Coast. Direct supervision of electrical installations, verifying shop drawings against schedule, enforcing QA/QC & HSE standards, and coordinating with consultants.'
      },
      docs: []
    },
    {
      country: 'EG',
      period: { ar: '20 ديسمبر 2025 – أبريل 2026', en: 'Dec 20, 2025 – April 2026' },
      role: { ar: 'مقاول تنفيذ أعمال كهربائية', en: 'Electrical Works Subcontractor / Executor' },
      company: {
        ar: 'الشركة الدولية للإنشاءات (مصر)',
        en: 'International Construction Company (Egypt)'
      },
      project: {
        ar: 'إنشاء الفيلات بالأركان العسكرية – العاصمة الإدارية الجديدة. إدارة وتنفيذ شبكات القوى والإنارة، الإشراف على العمالة والمستخلصات، وتسليم الأعمال للاستشاري.',
        en: 'Military Staff Villas Construction — New Administrative Capital. Managing power & lighting networks, crew supervision, payment certificates, and consultant handover.'
      },
      docs: []
    },
    {
      country: 'KSA',
      period: { ar: '20 يوليو 2025 – ديسمبر 2025', en: 'July 20, 2025 – Dec 2025' },
      role: { ar: 'مشرف كهرباء', en: 'Electrical Supervisor' },
      company: {
        ar: 'شركة المناعي (مقاول باطن لـ CRCC-SAMA – السعودية)',
        en: 'Al-Mannai Company (Subcontractor for CRCC-SAMA – KSA)'
      },
      project: {
        ar: 'استاد جدة والقرى المحيطة (Jeddah Stadium & Surrounding Villages). متابعة حزم الأعمال الكهربائية وفق المخططات، توجيه مقاولي الباطن، وضمان معايير التأريض والحماية من الصواعق.',
        en: 'Jeddah Stadium & Surrounding Villages. Overseeing electrical packages per drawings, guiding subcontractors, and ensuring earthing & lightning protection compliance.'
      },
      docs: ['cert-bahra']
    },
    {
      country: 'KSA',
      period: { ar: '10 يناير 2024 – 15 يوليو 2025', en: 'Jan 10, 2024 – July 15, 2025' },
      role: { ar: 'مشرف كهرباء', en: 'Electrical Supervisor' },
      company: {
        ar: 'شركة وجا (WAJA Company – الظهران، السعودية)',
        en: 'WAJA Company (Dhahran, Saudi Arabia)'
      },
      project: {
        ar: 'مبنى وزارة الطاقة (معتمد من وزارة الطاقة والمجموعة الاستشارية). إدارة التركيبات والاختبار والتشغيل وبروتوكولات QA/QC.',
        en: 'Ministry of Energy HQ Building (Approved by Ministry of Energy & Consultancy Group). Managing installations, testing, commissioning, and QA/QC protocols.'
      },
      docs: ['exp-waja', 'approval-moe']
    },
    {
      country: 'KSA',
      period: { ar: '1 مايو 2022 – 30 يونيو 2023', en: 'May 1, 2022 – June 30, 2023' },
      role: { ar: 'مشرف كهرباء', en: 'Electrical Supervisor' },
      company: {
        ar: 'شركة مقامات للأعمال الفنية (MAQAMAT ART – الرياض، السعودية)',
        en: 'MAQAMAT ART (Riyadh, Saudi Arabia)'
      },
      project: {
        ar: 'الإشراف على التركيبات الكهربائية وأنظمة التيار الخفيف (ELV) في مواقع مختلفة.',
        en: 'Supervising electrical installations and ELV (Extra Low Voltage) systems across multiple project sites.'
      },
      docs: ['exp-maqamat']
    },
    {
      country: 'KSA',
      period: { ar: '2021 – 2022', en: '2021 – 2022' },
      role: { ar: 'كهربائي / مشرف موقع', en: 'Electrician / Site Supervisor' },
      company: {
        ar: 'شركة الواكد (جدة، السعودية)',
        en: 'Al-Waked Company (Jeddah, Saudi Arabia)'
      },
      project: {
        ar: 'الإشراف على التمديدات واللوحات والتشطيبات الكهربائية لمشروع عمارة الأمل بالنزهة.',
        en: 'Supervising wiring, distribution boards, and electrical finishing for Al-Amal Building project in Al-Nuzhah.'
      },
      docs: []
    },
    {
      country: 'KSA',
      period: { ar: '2019 – 2020', en: '2019 – 2020' },
      role: { ar: 'فني كهرباء مواقع', en: 'Site Electrical Technician' },
      company: {
        ar: 'مؤسسة أحمد علي مدخلي للمقاولات العامة (جازان، السعودية)',
        en: 'Ahmed Ali Madkhali Est. for General Contracting (Jazan, KSA)'
      },
      project: {
        ar: 'تنفيذ التأسيسات والتمديدات والتشطيبات الكهربائية للمباني.',
        en: 'Executing first-fix rough-in, cabling, and final electrical finishing for buildings.'
      },
      docs: []
    },
    {
      country: 'EG',
      period: { ar: '2017 – 2018', en: '2017 – 2018' },
      role: { ar: 'فني كهرباء – محطة تبريد', en: 'Electrical Technician – District Cooling Plant' },
      company: {
        ar: 'شركة الخرافي ناشيونال (بورت غالب، مرسى علم، مصر)',
        en: 'Kharafi National (Port Ghalib, Marsa Alam, Egypt)'
      },
      project: {
        ar: 'تشغيل وصيانة الأنظمة الكهربائية لمحطة التبريد المركزية (وسجل سابق في مراحل محطة التبريد).',
        en: 'Operating and maintaining electrical systems at the central cooling plant (including earlier plant stages).'
      },
      docs: []
    },
    {
      country: 'KW',
      period: { ar: '5 أغسطس 2016 – 5 يوليو 2017', en: 'Aug 5, 2016 – July 5, 2017' },
      role: { ar: 'إشراف وتنفيذ أعمال كهربائية', en: 'Electrical Supervision & Execution' },
      company: {
        ar: 'مؤسسة فهد المسيليم للمقاولات العامة للمباني (الفروانية، الكويت)',
        en: 'Fahad Al-Musailem General Contracting Est. (Farwaniya, Kuwait)'
      },
      project: {
        ar: 'إدارة وتنفيذ التركيبات الكهربائية للمشاريع المؤسسية والسكنية.',
        en: 'Managing and executing electrical installations for institutional and residential buildings.'
      },
      docs: ['exp-musailim']
    },
    {
      country: 'EG',
      period: { ar: '2016 – 2017', en: '2016 – 2017' },
      role: { ar: 'مشرف / كهربائي', en: 'Supervisor / Electrician' },
      company: {
        ar: 'شركة المهندسون المتحدون وشركة MOVIN التابعة لـ SODIC (الشيخ زايد، مصر)',
        en: 'United Engineers & MOVIN (SODIC Subsidiary, Sheikh Zayed, Egypt)'
      },
      project: {
        ar: 'تنفيذ والإشراف على شبكات الجهد المنخفض والإنارة بكمبوند بيفرلي هيلز.',
        en: 'Executing and supervising low-voltage power and lighting networks at Beverly Hills Compound.'
      },
      docs: []
    },
    {
      country: 'EG',
      period: { ar: '2009 – 2013 (5 سنوات خبرة)', en: '2009 – 2013 (5 Years)' },
      role: { ar: 'مشرف / فني كهرباء', en: 'Electrical Supervisor / Technician' },
      company: {
        ar: 'شركة بيتكو (PETCO) للمقاولات العمومية (مصر)',
        en: 'PETCO for Contracting (Egypt)'
      },
      project: {
        ar: '5 سنوات خبرة بمواقع متعددة (وأعمال لاحقة؛ شهادة خبرة: 15 يناير 2023). المشاريع: المركز الثقافي بدمنهور، وتجديد وتطوير الشبكات بمستشفى دمنهور العام.',
        en: '5 years across multiple sites (Certificate issued Jan 15, 2023). Projects: Damanhour Cultural Center, and network upgrade & renovation at Damanhour General Hospital.'
      },
      docs: ['exp-petco']
    },
    {
      country: 'EG',
      period: { ar: '2012 – 2022 (10 سنوات خبرة)', en: '2012 – 2022 (10 Years)' },
      role: { ar: 'مشرف / فني كهرباء ومقاول باطن', en: 'Electrical Supervisor / Technician & Subcontractor' },
      company: {
        ar: 'شركة أندمار (ANDMAR) ومشاريع كبرى (مصر)',
        en: 'ANDMAR Contracting & Trading & Major Projects (Egypt)'
      },
      project: {
        ar: '10 سنوات خبرة بمواقع متعددة (شهادة خبرة: 15 أكتوبر 2022). المشاريع: حسن علام (كمبوند هايد بارك – التجمع الخامس)، أبناء مصر (كمبوند بالم هيلز – 6 أكتوبر)، الشركة الدولية (مولات غرب الشروق)، شركة الشروق (فندق القوات المسلحة بالعلمين الجديدة)، مشروع إسكان البنك الأهلي (R7 بالعاصمة الإدارية الجديدة)، بالإضافة إلى أعمال سابقة في سفاجا والغردقة.',
        en: '10 years across multiple sites (Certificate issued Oct 15, 2022). Projects: Hassan Allam (Hyde Park Compound – Fifth Settlement), Abnaa Misr (Palm Hills – 6th of October), International Co. (West Shorouk Malls), El-Shorouk (Armed Forces Hotel – New Alamein), National Bank Housing Project (R7 – New Capital), plus earlier works in Safaga & Hurghada.'
      },
      docs: ['exp-andmar']
    }
  ];

  /* -------------------------------------------------------------------
     4. DOCUMENTS, CERTIFICATES & EXPERIENCE LETTERS
     ------------------------------------------------------------------- */
  const DOCUMENTS = [
    {
      id: 'approval-moe',
      cat: 'approvals',
      title: {
        ar: 'اعتماد مشرف كهرباء — وزارة الطاقة السعودية والمجموعة الاستشارية',
        en: 'Electrical Supervisor Approval — Saudi Ministry of Energy & Consultancy Group'
      },
      issuer: {
        ar: 'وزارة الطاقة · المجموعة الاستشارية · شركة وجا (MEAC-23-045)',
        en: 'Ministry of Energy · Consultancy Group · WAJA (MEAC-23-045)'
      },
      date: { ar: 'يناير 2023 (تقييم: جيد جداً / مناسب)', en: 'Jan 2023 (Rating: Very Good / Suitable)' },
      img: 'assets/approvals/ministry_of_energy_approval.jpg',
      pdf: 'assets/pdfs/ministry_of_energy_approval.pdf'
    },
    {
      id: 'diploma-2007',
      cat: 'technical',
      title: {
        ar: 'دبلوم المدارس الثانوية الفنية الصناعية (نظام 3 سنوات) — صيانة وإصلاح المعدات الكهربائية',
        en: 'Industrial Secondary Technical School Diploma (3-Year) — Electrical Equipment Maintenance'
      },
      issuer: {
        ar: 'وزارة التربية والتعليم — مدرسة فوه الثانوية الصناعية، مصر',
        en: 'Ministry of Education — Fowa Industrial Secondary School, Egypt'
      },
      date: { ar: '2007', en: '2007' },
      img: 'assets/diploma/industrial_diploma_2007.jpg',
      pdf: 'assets/pdfs/industrial_diploma_2007.pdf'
    },
    {
      id: 'cert-bahra',
      cat: 'technical',
      title: {
        ar: 'Installation of Earthing and Lightning Protection System – Jeddah Stadium',
        en: 'Installation of Earthing and Lightning Protection System – Jeddah Stadium'
      },
      issuer: { ar: 'كابلات بحرة — Bahra Cables', en: 'Bahra Cables Training Center' },
      date: { ar: 'سبتمبر 2025 (No. 0319HRT-2025)', en: 'Sept 2025 (No. 0319HRT-2025)' },
      img: 'assets/certificates/cert_bahra_cables.jpg',
      pdf: 'assets/pdfs/bahra_cables.pdf'
    },
    {
      id: 'cert-alison',
      cat: 'technical',
      title: {
        ar: 'Diploma on Electrical Studies — Score: 86',
        en: 'Diploma on Electrical Studies — Score: 86'
      },
      issuer: { ar: 'Alison / CPD Certified', en: 'Alison / CPD Certified' },
      date: { ar: 'يوليو 2025', en: 'July 2025' },
      img: 'assets/certificates/cert_alison_diploma.jpg',
      pdf: 'assets/pdfs/alison_diploma.pdf'
    },
    {
      id: 'cert-ivory-knx',
      cat: 'technical',
      title: { ar: 'KNX System Design', en: 'KNX System Design' },
      issuer: { ar: 'Ivoryegg Training', en: 'Ivoryegg Training' },
      date: { ar: 'يوليو 2025', en: 'July 2025' },
      img: 'assets/certificates/cert_ivory_egg_knx.jpg',
      pdf: 'assets/pdfs/knx_ivory_egg.pdf'
    },
    {
      id: 'cert-knx-zone',
      cat: 'technical',
      title: { ar: 'Online KNX Preparatory Course with Exam', en: 'Online KNX Preparatory Course with Exam' },
      issuer: { ar: 'KNX Zone', en: 'KNX Zone Certified Training Center' },
      date: { ar: 'يونيو 2025', en: 'June 2025' },
      img: 'assets/certificates/cert_knx_zone.jpg',
      pdf: null
    },
    {
      id: 'cert-li-panel',
      cat: 'technical',
      title: {
        ar: 'Electrical Systems: Panel Boards, Frequency Drives, Transformers',
        en: 'Electrical Systems: Panel Boards, Frequency Drives, Transformers'
      },
      issuer: { ar: 'LinkedIn Learning / PMI', en: 'LinkedIn Learning / PMI' },
      date: { ar: 'يوليو 2025', en: 'July 2025' },
      img: 'assets/certificates/cert_linkedin_panel_boards.jpg',
      pdf: 'assets/pdfs/linkedin_panel_boards.pdf'
    },
    {
      id: 'cert-li-plc',
      cat: 'technical',
      title: {
        ar: 'Input Sensors with PLC: 4-20 mA Current Loop',
        en: 'Input Sensors with PLC: 4-20 mA Current Loop'
      },
      issuer: { ar: 'LinkedIn Learning', en: 'LinkedIn Learning' },
      date: { ar: 'يوليو 2025', en: 'July 2025' },
      img: 'assets/certificates/cert_linkedin_plc_sensors.jpg',
      pdf: 'assets/pdfs/linkedin_plc_sensors.pdf'
    },
    {
      id: 'cert-li-fm',
      cat: 'training',
      title: {
        ar: 'Facilities Management: Returning to the Workplace',
        en: 'Facilities Management: Returning to the Workplace'
      },
      issuer: { ar: 'LinkedIn Learning / PMI', en: 'LinkedIn Learning / PMI' },
      date: { ar: 'يوليو 2025', en: 'July 2025' },
      img: 'assets/certificates/cert_linkedin_facilities.jpg',
      pdf: 'assets/pdfs/linkedin_facilities.pdf'
    },
    {
      id: 'cert-li-testing',
      cat: 'training',
      title: {
        ar: 'Software Testing Foundations: Transitioning from Manual to Automation',
        en: 'Software Testing Foundations: Transitioning from Manual to Automation'
      },
      issuer: { ar: 'LinkedIn Learning', en: 'LinkedIn Learning' },
      date: { ar: 'يوليو 2025', en: 'July 2025' },
      img: 'assets/certificates/cert_linkedin_software_testing.jpg',
      pdf: 'assets/pdfs/linkedin_software_testing.pdf'
    },
    {
      id: 'cert-ch-pmp',
      cat: 'training',
      title: {
        ar: 'Introduction to Project Management Professional with AI',
        en: 'Introduction to Project Management Professional with AI'
      },
      issuer: { ar: 'Creativity House', en: 'Creativity House Training Center' },
      date: { ar: 'يوليو 2025', en: 'July 2025' },
      img: 'assets/certificates/cert_creativity_house_pmp_ai.jpg',
      pdf: 'assets/pdfs/creativity_house_pmp_ai.pdf'
    },
    {
      id: 'cert-google-dev',
      cat: 'technical',
      title: {
        ar: 'الانضمام إلى برنامج المطورين من Google – Google Developers Program',
        en: 'Google Developers Program Membership Badge'
      },
      issuer: { ar: 'Google Developers', en: 'Google Developers' },
      date: { ar: 'يوليو 2025', en: 'July 2025' },
      img: 'assets/certificates/cert_google_developer.jpg',
      pdf: null
    },
    {
      id: 'cert-stj-autocad',
      cat: 'technical',
      title: {
        ar: 'دورة أوتوكاد كهرباء مع أكاديمية أركيزون – AutoCAD Electrical',
        en: 'AutoCAD Electrical Course — Arcizon Academy'
      },
      issuer: { ar: 'STJEGYPT', en: 'STJEGYPT' },
      date: { ar: 'يونيو 2025', en: 'June 2025' },
      img: 'assets/certificates/cert_stjegypt_autocad.jpg',
      pdf: null
    },
    {
      id: 'cert-stj-pm',
      cat: 'training',
      title: {
        ar: 'دورة إدارة المشروعات – Project Management Course',
        en: 'Project Management Course'
      },
      issuer: { ar: 'STJEGYPT', en: 'STJEGYPT' },
      date: { ar: 'يونيو 2025', en: 'June 2025' },
      img: 'assets/certificates/cert_stjegypt_pm.jpg',
      pdf: null
    },
    {
      id: 'cert-stj-wiring',
      cat: 'technical',
      title: {
        ar: 'دورة التمديدات الكهربائية للمباني',
        en: 'Electrical Wiring Installations for Buildings'
      },
      issuer: { ar: 'STJEGYPT', en: 'STJEGYPT' },
      date: { ar: 'يونيو 2025', en: 'June 2025' },
      img: 'assets/certificates/cert_stjegypt_wiring.jpg',
      pdf: null
    },
    {
      id: 'cert-stj-basics',
      cat: 'technical',
      title: {
        ar: 'كورس أسس الهندسة الكهربائية',
        en: 'Fundamentals of Electrical Engineering'
      },
      issuer: { ar: 'STJEGYPT', en: 'STJEGYPT' },
      date: { ar: 'يونيو 2025', en: 'June 2025' },
      img: 'assets/certificates/cert_stjegypt_electrical_basics.jpg',
      pdf: null
    },
    {
      id: 'cert-stj-excel',
      cat: 'training',
      title: { ar: 'كورس إكسيل للمبتدئين', en: 'Microsoft Excel for Beginners' },
      issuer: { ar: 'STJEGYPT', en: 'STJEGYPT' },
      date: { ar: 'يونيو 2025', en: 'June 2025' },
      img: 'assets/certificates/cert_stjegypt_excel.jpg',
      pdf: null
    },
    {
      id: 'cert-stj-eng-b2',
      cat: 'training',
      title: {
        ar: 'تعلم الإنجليزية للأعمال – مستوى B2 وما فوق',
        en: 'Business English — Level B2 & Above'
      },
      issuer: { ar: 'STJEGYPT', en: 'STJEGYPT' },
      date: { ar: 'يونيو 2025', en: 'June 2025' },
      img: 'assets/certificates/cert_stjegypt_english_b2.jpg',
      pdf: null
    },
    {
      id: 'cert-stj-eng-read',
      cat: 'training',
      title: {
        ar: 'ممارسة القراءة باللغة الإنجليزية الأمريكية للمبتدئين',
        en: 'American English Reading Practice for Beginners'
      },
      issuer: { ar: 'STJEGYPT', en: 'STJEGYPT' },
      date: { ar: 'يونيو 2025', en: 'June 2025' },
      img: 'assets/certificates/cert_stjegypt_english_reading.jpg',
      pdf: null
    },
    {
      id: 'cert-qyadati',
      cat: 'approvals',
      title: {
        ar: 'شهادة إتمام برنامج قيادتي – المركبات الخفيفة',
        en: 'Qyadati Program Certificate – Light Vehicles'
      },
      issuer: {
        ar: 'لجنة السلامة المرورية بالمنطقة الشرقية، السعودية',
        en: 'Eastern Province Traffic Safety Council, KSA'
      },
      date: { ar: 'صفر 1447هـ (CERID#Q-123743_1)', en: 'Safar 1447H (CERID#Q-123743_1)' },
      img: 'assets/certificates/cert_qyadati_traffic.jpg',
      pdf: null
    },
    {
      id: 'cert-python-excel',
      cat: 'training',
      title: {
        ar: 'تدريب أساسيات Python والبرمجة كائنية التوجه (OOP) و PivotCharts باستخدام Copilot في Excel',
        en: 'Python Fundamentals, OOP & PivotCharts with Copilot in Excel'
      },
      issuer: { ar: 'تدريب تقني ذاتي / تطبيقي', en: 'Applied Technical Training' },
      date: { ar: '2025', en: '2025' },
      img: null,
      badgeCode: 'PY · OOP · BI',
      pdf: null
    },
    {
      id: 'cert-li-comms',
      cat: 'technical',
      title: {
        ar: 'Electrical Systems: Communications and Data (Copper Cabling & Fiber Optics)',
        en: 'Electrical Systems: Communications and Data (Copper Cabling & Fiber Optics)'
      },
      issuer: { ar: 'LinkedIn Learning / PMI (1.25 PDUs)', en: 'LinkedIn Learning / PMI (1.25 PDUs)' },
      date: { ar: 'يوليو 2025', en: 'July 2025' },
      img: 'assets/certificates/cert_linkedin_comms_data.jpg',
      pdf: 'assets/pdfs/linkedin_comms_data.pdf'
    },
    {
      id: 'cert-edraak-ai-ar',
      cat: 'training',
      title: {
        ar: 'مقدمة إلى الذكاء الاصطناعي — منصة إدراك (النسخة العربية)',
        en: 'Introduction to Artificial Intelligence — Edraak (Arabic Certificate)'
      },
      issuer: { ar: 'إدراك (Edraak)', en: 'Edraak Platform' },
      date: { ar: 'مارس 2026', en: 'March 2026' },
      img: 'assets/certificates/cert_edraak_ai_ar.jpg',
      pdf: 'assets/pdfs/edraak_ai_ar.pdf'
    },
    {
      id: 'cert-edraak-ai-en',
      cat: 'training',
      title: {
        ar: 'Introduction in Artificial Intelligence — Edraak (النسخة الإنجليزية)',
        en: 'Introduction in Artificial Intelligence — Edraak (English Certificate)'
      },
      issuer: { ar: 'إدراك (Edraak)', en: 'Edraak Platform' },
      date: { ar: 'مارس 2026', en: 'March 2026' },
      img: 'assets/certificates/cert_edraak_ai_en.jpg',
      pdf: 'assets/pdfs/edraak_ai_en.pdf'
    },
    {
      id: 'cert-alison-transcript',
      cat: 'technical',
      title: {
        ar: 'Alison Academic Transcript — تفاصيل دبلوم الدراسات الكهربائية (Score: 86)',
        en: 'Alison Academic Transcript — Certificate Details (Score: 86)'
      },
      issuer: { ar: 'Alison Academic Transcript', en: 'Alison Academic Transcript' },
      date: { ar: 'يوليو 2025', en: 'July 2025' },
      img: 'assets/certificates/cert_alison_transcript_details.jpg',
      pdf: 'assets/pdfs/alison_transcript.pdf'
    },
    {
      id: 'cert-alison-modules',
      cat: 'technical',
      title: {
        ar: 'Alison Academic Transcript — قائمة الوحدات الدراسية (13 Modules)',
        en: 'Alison Academic Transcript — Modules Studied (13 Modules)'
      },
      issuer: { ar: 'Alison Academic Transcript', en: 'Alison Academic Transcript' },
      date: { ar: 'يوليو 2025', en: 'July 2025' },
      img: 'assets/certificates/cert_alison_transcript_modules.jpg',
      pdf: 'assets/pdfs/alison_transcript.pdf'
    },
    {
      id: 'exp-waja',
      cat: 'experience',
      title: {
        ar: 'شهادة خبرة — شركة وجا (WAJA Company – الظهران، السعودية)',
        en: 'Certificate of Experience — WAJA Company (Dhahran, KSA)'
      },
      issuer: { ar: 'إدارة الموارد البشرية — شركة وجا', en: 'HR Department — WAJA Company' },
      date: { ar: '10 يناير 2024 – 15 يوليو 2025', en: 'Jan 10, 2024 – July 15, 2025' },
      img: 'assets/experience/waja_experience.jpg',
      pdf: 'assets/pdfs/waja_experience.pdf'
    },
    {
      id: 'exp-maqamat',
      cat: 'experience',
      title: {
        ar: 'شهادة خبرة — شركة مقامات للأعمال الفنية (MAQAMAT ART – الرياض)',
        en: 'Experience Certificate — MAQAMAT ART (Riyadh, KSA)'
      },
      issuer: { ar: 'شركة مقامات للأعمال الفنية', en: 'MAQAMAT ART' },
      date: { ar: '1 مايو 2022 – 30 يونيو 2023', en: 'May 1, 2022 – June 30, 2023' },
      img: 'assets/experience/maqamat_experience.jpg',
      pdf: null
    },
    {
      id: 'exp-musailim',
      cat: 'experience',
      title: {
        ar: 'شهادة خبرة — مؤسسة فهد المسيليم للمقاولات العامة للمباني (الكويت)',
        en: 'Experience Certificate — Fahad Al-Musailem Contracting Est. (Kuwait)'
      },
      issuer: { ar: 'مؤسسة فهد المسيليم (الفروانية، الكويت)', en: 'Fahad Al-Musailem Est. (Kuwait)' },
      date: { ar: '5 أغسطس 2016 – 5 يوليو 2017', en: 'Aug 5, 2016 – July 5, 2017' },
      img: 'assets/experience/musailim_kuwait_experience.jpg',
      pdf: 'assets/pdfs/musailim_kuwait_experience.pdf'
    },
    {
      id: 'exp-petco',
      cat: 'experience',
      title: {
        ar: 'شهادة خبرة (5 سنوات) — شركة بيتكو للمقاولات العمومية (PETCO)',
        en: 'Experience Certificate (5 Years) — PETCO for Contracting (Egypt)'
      },
      issuer: { ar: 'شركة بيتكو للمقاولات العمومية', en: 'PETCO for Contracting' },
      date: { ar: '15 يناير 2023', en: 'January 15, 2023' },
      img: 'assets/experience/petco_experience.jpg',
      pdf: 'assets/pdfs/petco_experience.pdf'
    },
    {
      id: 'exp-andmar',
      cat: 'experience',
      title: {
        ar: 'شهادة خبرة (10 سنوات) — شركة أندمار للمقاولات والتوريدات (ANDMAR)',
        en: 'Experience Certificate (10 Years) — ANDMAR Contracting & Trading (Egypt)'
      },
      issuer: { ar: 'شركة أندمار للمقاولات والتوريدات', en: 'ANDMAR Contracting & Trading' },
      date: { ar: '15 أكتوبر 2022', en: 'October 15, 2022' },
      img: 'assets/experience/andmar_experience.jpg',
      pdf: 'assets/pdfs/andmar_experience.pdf'
    }
  ];

  /* -------------------------------------------------------------------
     5. TECHNICAL SKILLS DATA
     ------------------------------------------------------------------- */
  const SKILLS_GROUPS = [
    {
      code: '01/',
      title: { ar: 'الأنظمة الذكية والتحكم', en: 'Smart Systems & Control' },
      items: {
        ar: ['KNX', 'DALI', 'BMS', 'لوحات PLC', 'حساسات 4-20 mA', 'شبكات تكنولوجيا المعلومات (IT Networks)', 'Copper & Fiber Optics'],
        en: ['KNX', 'DALI', 'BMS', 'PLC Panels', '4-20 mA Current Loop Sensors', 'IT Networks', 'Copper & Fiber Optics']
      }
    },
    {
      code: '02/',
      title: { ar: 'المعدات الكهربائية', en: 'Electrical Equipment' },
      items: {
        ar: ['لوحات التوزيع والقوى (MDB / SMDB)', 'لوحات التحكم', 'محركات التردد (VFDs)', 'المحولات', 'أنظمة التأريض', 'الحماية من الصواعق'],
        en: ['Power Distribution Boards (MDB / SMDB)', 'Control Panels', 'Variable Frequency Drives (VFDs)', 'Transformers', 'Earthing Systems', 'Lightning Protection']
      }
    },
    {
      code: '03/',
      title: { ar: 'التنفيذ والإدارة', en: 'Execution & Management' },
      items: {
        ar: ['الإشراف الميداني', 'حصر الكميات والمواد (BOQ)', 'قراءة المخططات التنفيذية (Shop Drawings)', 'ضبط الجودة والسلامة (QA/QC)', 'إعداد التقارير', 'قيادة الفرق ومقاولي الباطن', 'AutoCAD كهرباء', 'Excel و PivotCharts', 'أساسيات Python'],
        en: ['Site Supervision', 'BOQ & Material Take-Off', 'Shop Drawings Reading', 'QA/QC & Safety Compliance', 'Technical Reporting', 'Crew & Subcontractor Leadership', 'AutoCAD Electrical', 'Excel & PivotCharts', 'Python Fundamentals']
      }
    }
  ];

  /* -------------------------------------------------------------------
     6. STATE & HELPERS
     ------------------------------------------------------------------- */
  const VALID_PAGES = ['home', 'pricing', 'about', 'experience', 'certificates', 'skills'];

  const state = {
    lang: 'ar',
    page: 'home',
    pricingFilter: 'all',
    expFilter: 'ALL',
    certFilter: 'all',
    certQuery: '',
    visibleGalleryItems: [],
    lightboxIndex: 0
  };

  function detectInitialState() {
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const qLang = urlParams.get('lang');
      if (qLang === 'ar' || qLang === 'en') {
        localStorage.setItem('portfolio_lang', qLang);
        state.lang = qLang;
      } else {
        const saved = localStorage.getItem('portfolio_lang');
        if (saved === 'ar' || saved === 'en') state.lang = saved;
      }

      const qPage = urlParams.get('page');
      if (VALID_PAGES.includes(qPage)) {
        state.page = qPage;
      }
    } catch (_) {
      // ignore storage errors
    }
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.ar[key] || key;
  }

  function getServiceCatLabel(cat) {
    const map = {
      all: t('pricing.catAll'),
      smart: t('pricing.catSmart'),
      panels: t('pricing.catPanels'),
      lighting: t('pricing.catLighting'),
      earthing: t('pricing.catEarthing'),
      network: t('pricing.catNetwork'),
      testing: t('pricing.catTesting')
    };
    return map[cat] || cat;
  }

  function getCategoryLabel(cat) {
    const map = {
      all: t('certs.catAll'),
      technical: t('certs.catTechnical'),
      training: t('certs.catTraining'),
      experience: t('certs.catExperience'),
      approvals: t('certs.catApprovals')
    };
    return map[cat] || cat;
  }

  function getCountryLabel(code) {
    if (code === 'EG') return t('exp.filterEG');
    if (code === 'KSA') return t('exp.filterKSA');
    if (code === 'KW') return t('exp.filterKW');
    return t('exp.filterAll');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function wmHtml(subtle = false) {
    return `<div class="wm-overlay${subtle ? ' wm-overlay--subtle' : ''}"><img src="assets/profile/es_logo.png" alt="" /><span>ELECTRICAL SYSTEMS</span></div>`;
  }

  function whatsappBookUrl(serviceTitle) {
    const msg = state.lang === 'ar'
      ? `السلام عليكم، أرغب في الاستفسار/حجز خدمة: ${serviceTitle}`
      : `Hello, I would like to inquire/book service: ${serviceTitle}`;
    return `https://wa.me/201080074617?text=${encodeURIComponent(msg)}`;
  }

  /* -------------------------------------------------------------------
     7. ANIMATED BACKGROUND LIGHTNING STRIKES (Canvas 2D)
     ------------------------------------------------------------------- */
  function initLightningCanvas() {
    const canvas = document.getElementById('lightningCanvas');
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const bolts = [];
    let flashAlpha = 0;

    function buildBolt(x1, y1, x2, y2, displace, depth) {
      const pts = [{ x: x1, y: y1 }, { x: x2, y: y2 }];
      let stepDisplace = displace;
      const iterations = depth > 0 ? 4 : 6;
      for (let i = 0; i < iterations; i++) {
        for (let j = pts.length - 1; j > 0; j--) {
          const a = pts[j - 1];
          const b = pts[j];
          const mx = (a.x + b.x) * 0.5 + (Math.random() - 0.5) * stepDisplace;
          const my = (a.y + b.y) * 0.5 + (Math.random() - 0.5) * stepDisplace * 0.38;
          pts.splice(j, 0, { x: mx, y: my });
        }
        stepDisplace *= 0.54;
      }
      return pts;
    }

    function spawnStrike() {
      const startX = w * (0.1 + Math.random() * 0.8);
      const endX = startX + (Math.random() - 0.5) * (w * 0.28);
      const endY = h * (0.45 + Math.random() * 0.45);
      const segments = [buildBolt(startX, 0, endX, endY, Math.min(180, w * 0.16), 0)];

      // Add 2-3 realistic side forks
      const forkCount = 2 + Math.floor(Math.random() * 2);
      const main = segments[0];
      for (let f = 0; f < forkCount; f++) {
        const origin = main[Math.floor(main.length * (0.22 + Math.random() * 0.48))];
        const fx = origin.x + (Math.random() - 0.5) * 220;
        const fy = origin.y + 80 + Math.random() * 180;
        segments.push(buildBolt(origin.x, origin.y, fx, fy, 75, 1));
      }

      bolts.push({ segments, alpha: 1.0, flicker: 1 });
      flashAlpha = 0.09;
    }

    let nextStrikeIn = 900;
    let lastTime = performance.now();

    function frame(now) {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      ctx.clearRect(0, 0, w, h);

      nextStrikeIn -= dt;
      if (nextStrikeIn <= 0) {
        spawnStrike();
        if (Math.random() < 0.32) {
          setTimeout(() => { if (!document.hidden) spawnStrike(); }, 110);
        }
        nextStrikeIn = 1800 + Math.random() * 2600;
      }

      if (flashAlpha > 0.002) {
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.25, 20, w * 0.5, h * 0.25, Math.max(w, h) * 0.75);
        grad.addColorStop(0, `rgba(243, 115, 33, ${flashAlpha})`);
        grad.addColorStop(1, 'rgba(14, 13, 11, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        flashAlpha *= 0.88;
      }

      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        const flicker = Math.random() > 0.25 ? 1 : 0.45;
        const a = b.alpha * flicker;

        b.segments.forEach((pts, sIdx) => {
          const isMain = sIdx === 0;
          // Outer electric orange plasma glow
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
          ctx.strokeStyle = `rgba(243, 115, 33, ${a * (isMain ? 0.52 : 0.32)})`;
          ctx.lineWidth = isMain ? 7 : 4;
          ctx.shadowColor = '#f37321';
          ctx.shadowBlur = isMain ? 22 : 12;
          ctx.stroke();

          // Hot amber-white core arc
          ctx.beginPath();
          ctx.moveTo(pts[0].x, pts[0].y);
          for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
          ctx.strokeStyle = `rgba(255, 244, 214, ${a * (isMain ? 0.92 : 0.65)})`;
          ctx.lineWidth = isMain ? 1.8 : 1.0;
          ctx.shadowColor = '#f9ab43';
          ctx.shadowBlur = 8;
          ctx.stroke();
        });

        ctx.shadowBlur = 0;
        b.alpha -= dt * 0.0021;
        if (b.alpha <= 0.02) bolts.splice(i, 1);
      }

      requestAnimationFrame(frame);
    }

    // Immediate opening strike so user sees it right away
    setTimeout(() => { if (!document.hidden) spawnStrike(); }, 250);
    requestAnimationFrame(frame);
  }

  /* -------------------------------------------------------------------
     8. MULTI-PAGE ROUTER (home | pricing | about | experience | certificates | skills)
     ------------------------------------------------------------------- */
  function openPage(pageName, extraCat) {
    if (!VALID_PAGES.includes(pageName)) return;
    state.page = pageName;
    if (pageName === 'pricing' && extraCat) {
      state.pricingFilter = extraCat;
      renderPricingFilters();
      renderPricingTable();
    }

    document.querySelectorAll('[data-page]').forEach((panel) => {
      panel.hidden = panel.getAttribute('data-page') !== pageName;
    });

    document.querySelectorAll('[data-open-page]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-open-page') === pageName);
    });

    try {
      const url = new URL(window.location.href);
      url.searchParams.set('page', pageName);
      window.history.replaceState({}, '', url.toString());
    } catch (_) {
      // ignore on file://
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* -------------------------------------------------------------------
     9. RENDER FUNCTIONS
     ------------------------------------------------------------------- */
  function applyStaticTranslations() {
    const lang = state.lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[lang][key] !== undefined) el.textContent = I18N[lang][key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (I18N[lang][key] !== undefined) el.innerHTML = I18N[lang][key];
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (I18N[lang][key] !== undefined) el.setAttribute('placeholder', I18N[lang][key]);
    });

    document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang-switch') === lang ? 'true' : 'false');
    });

    const cvHref = lang === 'en' ? 'assets/cv-en.pdf' : 'assets/cv.pdf';
    const altCvHref = lang === 'en' ? 'assets/cv.pdf' : 'assets/cv-en.pdf';
    const cvBtn = document.getElementById('cvDownloadBtn');
    const altCvLink = document.getElementById('altCvLink');
    if (cvBtn) cvBtn.setAttribute('href', cvHref);
    if (altCvLink) altCvLink.setAttribute('href', altCvHref);

    const arrowChar = lang === 'ar' ? '←' : '→';
    document.querySelectorAll('.pillar-bar .sq-arrow-badge').forEach((el) => {
      el.textContent = arrowChar;
    });

    const deployBody = document.getElementById('deployBody');
    if (deployBody) deployBody.innerHTML = t('deploy.html');
  }

  function renderHomeServicesTable() {
    const tbody = document.getElementById('homeServicesTableBody');
    if (!tbody) return;
    const lang = state.lang;
    tbody.innerHTML = SERVICES.map((srv) => `
      <tr>
        <td class="pt-photo-cell">
          <div class="pt-thumb" data-open-service="${escapeHtml(srv.id)}" role="button" tabindex="0" aria-label="${escapeHtml(srv.title[lang])}">
            <img src="${escapeHtml(srv.img)}" alt="${escapeHtml(srv.title[lang])}" loading="lazy" />
          </div>
        </td>
        <td>
          <div class="pt-service-title">${escapeHtml(srv.title[lang])}</div>
          <div class="pt-service-scope">${escapeHtml(srv.scope[lang])}</div>
        </td>
        <td>
          <span class="pt-cat-tag">${escapeHtml(getServiceCatLabel(srv.cat))}</span>
        </td>
        <td>
          <button type="button" class="btn btn-orange" data-open-page="pricing" data-pricing-cat="${escapeHtml(srv.cat)}" style="min-height: 40px; padding: 0 14px; font-size: 0.82rem;">
            <span>${escapeHtml(t('homeTable.viewPriceBtn'))}</span>
            <span class="sq-marker sq-marker--dark" aria-hidden="true"></span>
          </button>
        </td>
      </tr>`).join('');
  }

  function renderDirectoryHub() {
    const grid = document.getElementById('directoryGrid');
    if (!grid) return;
    const lang = state.lang;
    const arrow = lang === 'ar' ? '↙' : '↗';
    grid.innerHTML = DIRECTORY_PAGES.map((item) => `
      <button type="button" class="hub-btn" data-open-page="${escapeHtml(item.page)}">
        <div class="hub-btn-top">
          <span class="hub-btn-num">${item.code}</span>
          <span class="sq-arrow-badge" aria-hidden="true">${arrow}</span>
        </div>
        <div>
          <div class="hub-btn-title">${escapeHtml(item.title[lang])}</div>
          <div class="hub-btn-sub">${escapeHtml(item.sub[lang])}</div>
        </div>
      </button>`).join('');
  }

  function renderServicesShowcase() {
    const grid = document.getElementById('servicesCardsGrid');
    if (!grid) return;
    const lang = state.lang;
    grid.innerHTML = SERVICES.map((srv, idx) => {
      const num = String(idx + 1).padStart(3, '0') + '/';
      return `
      <article class="srv-card">
        <div class="srv-card-top">
          <div class="srv-img-box" data-open-service="${escapeHtml(srv.id)}" role="button" tabindex="0" aria-label="${escapeHtml(srv.title[lang])}">
            <img src="${escapeHtml(srv.img)}" alt="${escapeHtml(srv.title[lang])}" loading="lazy" />
          </div>
          <div class="srv-top-right">
            <button type="button" class="sq-arrow-badge" data-open-service="${escapeHtml(srv.id)}" aria-label="Inspect service hardware">↗</button>
            <span class="srv-idx">${num}</span>
          </div>
        </div>
        <span class="srv-rate-badge">
          <span class="sq-marker sq-marker--orange" aria-hidden="true"></span>
          <span>${escapeHtml(srv.rate[lang])}</span>
        </span>
        <h3 class="srv-title">${escapeHtml(srv.title[lang])}</h3>
        <p class="srv-desc">${escapeHtml(srv.scope[lang])}</p>
        <div class="srv-actions">
          <a href="${whatsappBookUrl(srv.title[lang])}" target="_blank" rel="noopener" class="exp-doc-btn">
            <span>${escapeHtml(t('pricing.bookBtn'))}</span>
            <span class="sq-marker sq-marker--orange" aria-hidden="true"></span>
          </a>
          <button type="button" class="exp-doc-btn exp-doc-btn--ghost" data-open-service="${escapeHtml(srv.id)}">
            <span>${escapeHtml(t('actions.previewHardware'))}</span>
          </button>
        </div>
      </article>`;
    }).join('');
  }

  function renderPricingFilters() {
    const bar = document.getElementById('pricingFilterBar');
    if (!bar) return;
    const cats = ['all', 'smart', 'panels', 'lighting', 'earthing', 'network', 'testing'];
    bar.innerHTML = cats
      .map((cat) => {
        const count = cat === 'all' ? SERVICES.length : SERVICES.filter((s) => s.cat === cat).length;
        return `
        <button type="button" class="filter-btn ${state.pricingFilter === cat ? 'active' : ''}" data-pricing-filter="${cat}" role="tab" aria-selected="${state.pricingFilter === cat}">
          <span>${escapeHtml(getServiceCatLabel(cat))}</span>
          <span class="filter-count">${count}</span>
        </button>`;
      })
      .join('');
  }

  function renderPricingTable() {
    const tbody = document.getElementById('pricingTableBody');
    if (!tbody) return;
    const lang = state.lang;
    const list = state.pricingFilter === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.cat === state.pricingFilter);

    tbody.innerHTML = list.map((srv) => `
      <tr>
        <td class="pt-photo-cell">
          <div class="pt-thumb" data-open-service="${escapeHtml(srv.id)}" role="button" tabindex="0" aria-label="${escapeHtml(srv.title[lang])}">
            <img src="${escapeHtml(srv.img)}" alt="${escapeHtml(srv.title[lang])}" loading="lazy" />
          </div>
        </td>
        <td>
          <div class="pt-service-title">${escapeHtml(srv.title[lang])}</div>
          <div class="pt-service-scope">${escapeHtml(srv.scope[lang])}</div>
        </td>
        <td>
          <span class="pt-cat-tag">${escapeHtml(getServiceCatLabel(srv.cat))}</span>
        </td>
        <td>
          <div class="pt-price-box">
            <span class="pt-price-main">${escapeHtml(srv.rate[lang])}</span>
            <span class="pt-price-sub">${escapeHtml(srv.rateNote[lang])}</span>
          </div>
        </td>
        <td>
          <a href="${whatsappBookUrl(srv.title[lang])}" target="_blank" rel="noopener" class="btn btn-orange" style="min-height: 40px; padding: 0 14px; font-size: 0.82rem;">
            <span>${escapeHtml(t('pricing.bookBtn'))}</span>
            <span class="sq-marker sq-marker--dark" aria-hidden="true"></span>
          </a>
        </td>
      </tr>`).join('');
  }

  function renderExperienceFilters() {
    const bar = document.getElementById('expFilterBar');
    if (!bar) return;
    const filters = [
      { id: 'ALL', label: t('exp.filterAll'), count: EXPERIENCES.length },
      { id: 'EG', label: t('exp.filterEG'), count: EXPERIENCES.filter((e) => e.country === 'EG').length },
      { id: 'KSA', label: t('exp.filterKSA'), count: EXPERIENCES.filter((e) => e.country === 'KSA').length },
      { id: 'KW', label: t('exp.filterKW'), count: EXPERIENCES.filter((e) => e.country === 'KW').length }
    ];

    bar.innerHTML = filters
      .map(
        (f) => `
      <button type="button" class="filter-btn ${state.expFilter === f.id ? 'active' : ''}" data-exp-filter="${f.id}" role="tab" aria-selected="${state.expFilter === f.id}">
        <span>${escapeHtml(f.label)}</span>
        <span class="filter-count">${f.count}</span>
      </button>`
      )
      .join('');
  }

  function renderExperiences() {
    const grid = document.getElementById('experienceGrid');
    if (!grid) return;
    const lang = state.lang;
    const filtered = state.expFilter === 'ALL'
      ? EXPERIENCES
      : EXPERIENCES.filter((e) => e.country === state.expFilter);

    grid.innerHTML = filtered
      .map((exp, idx) => {
        const num = String(idx + 1).padStart(2, '0') + '/';
        const docButtons = (exp.docs || [])
          .map((docId) => {
            const doc = DOCUMENTS.find((d) => d.id === docId);
            if (!doc) return '';
            const label = doc.cat === 'approvals' ? t('actions.previewDoc') : t('actions.viewLinkedDoc');
            return `<button type="button" class="exp-doc-btn" data-open-doc="${escapeHtml(doc.id)}">
              <span>${escapeHtml(label)}</span>
              <span class="sq-marker sq-marker--orange" aria-hidden="true"></span>
            </button>${
              doc.pdf
                ? `<a href="${escapeHtml(doc.pdf)}" target="_blank" rel="noopener" class="exp-doc-btn exp-doc-btn--ghost">PDF ↗</a>`
                : ''
            }`;
          })
          .join('');

        return `
        <article class="exp-card">
          <div class="exp-card-top">
            <div class="exp-index-group">
              <span class="exp-index">${num}</span>
              <span class="exp-country-tag">${escapeHtml(getCountryLabel(exp.country))}</span>
            </div>
            <span class="exp-period">${escapeHtml(exp.period[lang])}</span>
          </div>
          <div>
            <h3 class="exp-role">${escapeHtml(exp.role[lang])}</h3>
            <div class="exp-company">${escapeHtml(exp.company[lang])}</div>
          </div>
          <p class="exp-project"><strong>${escapeHtml(t('exp.projectPrefix'))}</strong>${escapeHtml(exp.project[lang])}</p>
          ${docButtons ? `<div class="exp-doc-row">${docButtons}</div>` : ''}
        </article>`;
      })
      .join('');
  }

  function renderCertFilters() {
    const bar = document.getElementById('certFilterBar');
    if (!bar) return;
    const cats = ['all', 'technical', 'training', 'experience', 'approvals'];
    bar.innerHTML = cats
      .map((cat) => {
        const count = cat === 'all' ? DOCUMENTS.length : DOCUMENTS.filter((d) => d.cat === cat).length;
        return `
        <button type="button" class="filter-btn ${state.certFilter === cat ? 'active' : ''}" data-cert-filter="${cat}" role="tab" aria-selected="${state.certFilter === cat}">
          <span>${escapeHtml(getCategoryLabel(cat))}</span>
          <span class="filter-count">${count}</span>
        </button>`;
      })
      .join('');
  }

  function renderCerts() {
    const grid = document.getElementById('certsGrid');
    if (!grid) return;
    const lang = state.lang;
    const q = state.certQuery.trim().toLowerCase();

    const filtered = DOCUMENTS.filter((doc) => {
      const catOk = state.certFilter === 'all' || doc.cat === state.certFilter;
      if (!catOk) return false;
      if (!q) return true;
      const haystack = `${doc.title.ar} ${doc.title.en} ${doc.issuer.ar} ${doc.issuer.en} ${doc.date.ar} ${doc.date.en}`.toLowerCase();
      return haystack.includes(q);
    });

    state.visibleGalleryItems = filtered.filter((d) => Boolean(d.img));

    if (!filtered.length) {
      grid.innerHTML = `<div class="certs-empty">${escapeHtml(t('certs.empty'))}</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((doc, idx) => {
        const num = String(idx + 1).padStart(2, '0') + '/';
        const mediaHtml = doc.img
          ? `<div class="cert-preview wm-host" data-open-doc="${escapeHtml(doc.id)}" role="button" tabindex="0" aria-label="${escapeHtml(doc.title[lang])}">
              <img src="${escapeHtml(doc.img)}" alt="${escapeHtml(doc.title[lang])}" loading="lazy" />
              ${wmHtml(true)}
              <span class="cert-corner-arrow" aria-hidden="true">↗</span>
              <span class="cert-cat-pill">${escapeHtml(getCategoryLabel(doc.cat))}</span>
            </div>`
          : `<div class="cert-preview cert-preview--badge">
              <div class="badge-code">${escapeHtml(doc.badgeCode || 'CERT')}</div>
              <div class="badge-note">${escapeHtml(t('actions.badgeOnly'))}</div>
              <span class="cert-cat-pill">${escapeHtml(getCategoryLabel(doc.cat))}</span>
            </div>`;

        return `
        <article class="cert-card">
          ${mediaHtml}
          <div class="cert-body">
            <div class="cert-meta-line">
              <span class="cert-num">${num}</span>
              <span>${escapeHtml(doc.date[lang])}</span>
            </div>
            <h3 class="cert-title">${escapeHtml(doc.title[lang])}</h3>
            <div class="cert-issuer">${escapeHtml(doc.issuer[lang])}</div>
            <div class="cert-actions">
              ${
                doc.img
                  ? `<button type="button" class="cert-btn" data-open-doc="${escapeHtml(doc.id)}">${escapeHtml(t('actions.viewCert'))}</button>`
                  : ''
              }
              ${
                doc.pdf
                  ? `<a href="${escapeHtml(doc.pdf)}" target="_blank" rel="noopener" class="cert-btn cert-btn--pdf">${escapeHtml(t('actions.openPdf'))}</a>`
                  : ''
              }
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  function renderSkills() {
    const wrap = document.getElementById('skillsCards');
    if (!wrap) return;
    const lang = state.lang;
    wrap.innerHTML = SKILLS_GROUPS.map(
      (group) => `
      <div class="skill-group">
        <div class="skill-group-head">
          <h3 class="skill-group-title">${escapeHtml(group.title[lang])}</h3>
          <span class="exp-index" style="color: var(--accent-orange);">${group.code}</span>
        </div>
        <div class="skill-tags">
          ${group.items[lang].map((item) => `<span class="skill-tag">${escapeHtml(item)}</span>`).join('')}
        </div>
      </div>`
    ).join('');
  }

  /* -------------------------------------------------------------------
     10. ATS PRINT SHEET (Single-Column, Active Language AR/EN)
     ------------------------------------------------------------------- */
  function renderAtsPrintSheet() {
    const sheet = document.getElementById('atsPrintSheet');
    if (!sheet) return;
    const lang = state.lang;
    const isAr = lang === 'ar';

    const expHtml = EXPERIENCES.map(
      (exp) => `
      <div class="ats-item">
        <div class="ats-item-head">
          <span>${escapeHtml(exp.role[lang])} — ${escapeHtml(exp.company[lang])}</span>
          <span>${escapeHtml(exp.period[lang])}</span>
        </div>
        <div class="ats-item-desc">${escapeHtml(exp.project[lang])}</div>
      </div>`
    ).join('');

    const certList = DOCUMENTS.filter((d) => d.cat === 'technical' || d.cat === 'training' || d.id === 'cert-qyadati')
      .map((d) => `<li><strong>${escapeHtml(d.title[lang])}</strong> — ${escapeHtml(d.issuer[lang])} (${escapeHtml(d.date[lang])})</li>`)
      .join('');

    const skillLines = SKILLS_GROUPS.map(
      (g) => `<li><strong>${escapeHtml(g.title[lang])}:</strong> ${escapeHtml(g.items[lang].join(isAr ? '، ' : ', '))}</li>`
    ).join('');

    sheet.innerHTML = `
      <div class="ats-name">${escapeHtml(t('hero.name'))}</div>
      <div class="ats-title">${escapeHtml(t('hero.title'))}</div>
      <div class="ats-contact">
        ${escapeHtml(t('personal.locationValue'))} |
        Tel/WhatsApp: <span class="tel-ltr">01080074617</span> / <span class="tel-ltr">00966575451198</span> |
        Email: ahmed.mahran@electrical-systems.org / Ahmad.m.ghrabil@gmail.com / elect.systms@gmail.com / elec.systems@gmail.com / ahmad.m.gh@outlook.sa |
        Web: electrical-systems.org |
        ${escapeHtml(t('personal.nationalityValue'))} (${escapeHtml(t('personal.maritalValue'))})
      </div>

      <div class="ats-section">
        <div class="ats-section-title">${isAr ? 'الملخص المهني' : 'Professional Summary'}</div>
        <div class="ats-item-desc">${t('about.summary').replace(/<[^>]+>/g, '')}</div>
      </div>

      <div class="ats-section">
        <div class="ats-section-title">${isAr ? 'الاعتمادات الرسمية' : 'Official Approvals'}</div>
        <div class="ats-item-desc"><strong>${escapeHtml(t('approval.title'))}:</strong> ${escapeHtml(t('approval.desc'))}</div>
      </div>

      <div class="ats-section">
        <div class="ats-section-title">${isAr ? 'الخبرات العملية والمشاريع' : 'Work Experience & Projects'}</div>
        ${expHtml}
      </div>

      <div class="ats-section">
        <div class="ats-section-title">${isAr ? 'المؤهل الدراسي' : 'Education'}</div>
        <div class="ats-item-desc"><strong>${escapeHtml(t('edu.degree'))}</strong> — ${escapeHtml(t('edu.school'))}</div>
      </div>

      <div class="ats-section">
        <div class="ats-section-title">${isAr ? 'الشهادات والدورات التدريبية المعتمدة' : 'Certifications & Training Courses'}</div>
        <ul class="ats-list">${certList}</ul>
      </div>

      <div class="ats-section">
        <div class="ats-section-title">${isAr ? 'المهارات والكفاءات التقنية' : 'Technical Skills'}</div>
        <ul class="ats-list">${skillLines}</ul>
      </div>

      <div class="ats-section">
        <div class="ats-section-title">${isAr ? 'اللغات' : 'Languages'}</div>
        <ul class="ats-list">
          <li><strong>${escapeHtml(t('langs.arName'))}:</strong> ${escapeHtml(t('langs.arLevel'))}</li>
          <li><strong>${escapeHtml(t('langs.enName'))}:</strong> ${escapeHtml(t('langs.enLevel'))} — ${escapeHtml(t('langs.enNote'))}</li>
        </ul>
      </div>
    `;
  }

  /* -------------------------------------------------------------------
     11. LIGHTBOX DIALOG (Documents + Service Hardware)
     ------------------------------------------------------------------- */
  const lightboxDialog = document.getElementById('lightboxDialog');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCounter = document.getElementById('lightboxCounter');
  const lightboxPdfBtn = document.getElementById('lightboxPdfBtn');

  let lightboxMode = 'docs';

  function getActiveLightboxPool() {
    if (lightboxMode === 'services') return SERVICES;
    if (state.visibleGalleryItems && state.visibleGalleryItems.length) {
      return state.visibleGalleryItems;
    }
    return DOCUMENTS.filter((d) => Boolean(d.img));
  }

  function showLightboxDoc(docId) {
    lightboxMode = 'docs';
    const allWithImg = DOCUMENTS.filter((d) => Boolean(d.img));
    let pool = getActiveLightboxPool();
    let idx = pool.findIndex((d) => d.id === docId);
    if (idx === -1) {
      pool = allWithImg;
      idx = pool.findIndex((d) => d.id === docId);
      state.visibleGalleryItems = pool;
    }
    if (idx === -1) return;
    state.lightboxIndex = idx;
    updateLightboxUI();
    if (lightboxDialog && typeof lightboxDialog.showModal === 'function' && !lightboxDialog.open) {
      lightboxDialog.showModal();
    }
  }

  function showLightboxService(srvId) {
    lightboxMode = 'services';
    const idx = SERVICES.findIndex((s) => s.id === srvId);
    if (idx === -1) return;
    state.lightboxIndex = idx;
    updateLightboxUI();
    if (lightboxDialog && typeof lightboxDialog.showModal === 'function' && !lightboxDialog.open) {
      lightboxDialog.showModal();
    }
  }

  function updateLightboxUI() {
    const pool = getActiveLightboxPool();
    const item = pool[state.lightboxIndex];
    if (!item) return;
    const lang = state.lang;
    lightboxTitle.textContent = item.title[lang];
    if (lightboxMode === 'services') {
      lightboxMeta.textContent = `${getServiceCatLabel(item.cat)} · ${item.rate[lang]}`;
      lightboxImg.src = item.img;
      lightboxImg.alt = item.title[lang];
      lightboxPdfBtn.href = whatsappBookUrl(item.title[lang]);
      lightboxPdfBtn.querySelector('span').textContent = t('pricing.bookBtn');
      lightboxPdfBtn.style.display = 'inline-flex';
    } else {
      lightboxMeta.textContent = `${item.issuer[lang]} · ${item.date[lang]}`;
      lightboxImg.src = item.img;
      lightboxImg.alt = item.title[lang];
      lightboxPdfBtn.querySelector('span').textContent = t('actions.openPdf');
      if (item.pdf) {
        lightboxPdfBtn.href = item.pdf;
        lightboxPdfBtn.style.display = 'inline-flex';
      } else {
        lightboxPdfBtn.style.display = 'none';
      }
    }
    lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${pool.length}`;
  }

  function stepLightbox(delta) {
    const pool = getActiveLightboxPool();
    if (!pool.length) return;
    state.lightboxIndex = (state.lightboxIndex + delta + pool.length) % pool.length;
    updateLightboxUI();
  }

  /* -------------------------------------------------------------------
     12. RENDER ALL & LANGUAGE SWITCHER
     ------------------------------------------------------------------- */
  function renderAll() {
    applyStaticTranslations();
    renderHomeServicesTable();
    renderDirectoryHub();
    renderServicesShowcase();
    renderPricingFilters();
    renderPricingTable();
    renderExperienceFilters();
    renderExperiences();
    renderCertFilters();
    renderCerts();
    renderSkills();
    renderAtsPrintSheet();
    if (lightboxDialog && lightboxDialog.open) {
      updateLightboxUI();
    }
  }

  function setLanguage(lang) {
    if (lang !== 'ar' && lang !== 'en') return;
    state.lang = lang;
    try {
      localStorage.setItem('portfolio_lang', lang);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', lang);
      window.history.replaceState({}, '', url.toString());
    } catch (_) {
      // ignore on file://
    }
    renderAll();
  }

  /* -------------------------------------------------------------------
     13. EVENT BINDINGS
     ------------------------------------------------------------------- */
  function bindEvents() {
    document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.getAttribute('data-lang-switch')));
    });

    const mobileDrawer = document.getElementById('mobileDrawer');
    const menuToggle = document.getElementById('menuToggle');
    function closeMobileDrawer() {
      mobileDrawer?.classList.remove('open');
      menuToggle?.setAttribute('aria-expanded', 'false');
      mobileDrawer?.setAttribute('aria-hidden', 'true');
    }

    document.addEventListener('click', (e) => {
      const pageBtn = e.target.closest('[data-open-page]');
      if (pageBtn) {
        e.preventDefault();
        closeMobileDrawer();
        openPage(pageBtn.getAttribute('data-open-page'), pageBtn.getAttribute('data-pricing-cat'));
        return;
      }

      const pricingBtn = e.target.closest('[data-pricing-filter]');
      if (pricingBtn) {
        state.pricingFilter = pricingBtn.getAttribute('data-pricing-filter');
        renderPricingFilters();
        renderPricingTable();
        return;
      }

      const expBtn = e.target.closest('[data-exp-filter]');
      if (expBtn) {
        state.expFilter = expBtn.getAttribute('data-exp-filter');
        renderExperienceFilters();
        renderExperiences();
        return;
      }

      const certBtn = e.target.closest('[data-cert-filter]');
      if (certBtn) {
        state.certFilter = certBtn.getAttribute('data-cert-filter');
        renderCertFilters();
        renderCerts();
        return;
      }

      const openSrv = e.target.closest('[data-open-service]');
      if (openSrv) {
        showLightboxService(openSrv.getAttribute('data-open-service'));
        return;
      }

      const openDoc = e.target.closest('[data-open-doc]');
      if (openDoc) {
        showLightboxDoc(openDoc.getAttribute('data-open-doc'));
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.matches('[data-open-doc]')) {
          e.preventDefault();
          showLightboxDoc(e.target.getAttribute('data-open-doc'));
        } else if (e.target.matches('[data-open-service]')) {
          e.preventDefault();
          showLightboxService(e.target.getAttribute('data-open-service'));
        }
      }
      if (lightboxDialog && lightboxDialog.open) {
        if (e.key === 'ArrowRight') stepLightbox(state.lang === 'ar' ? -1 : 1);
        if (e.key === 'ArrowLeft') stepLightbox(state.lang === 'ar' ? 1 : -1);
      }
    });

    document.getElementById('certSearchInput')?.addEventListener('input', (e) => {
      state.certQuery = e.target.value;
      renderCerts();
    });

    document.getElementById('lightboxClose')?.addEventListener('click', () => lightboxDialog?.close());
    document.getElementById('lightboxPrev')?.addEventListener('click', () => stepLightbox(-1));
    document.getElementById('lightboxNext')?.addEventListener('click', () => stepLightbox(1));
    lightboxDialog?.addEventListener('click', (e) => {
      if (e.target === lightboxDialog) lightboxDialog.close();
    });

    const deployDialog = document.getElementById('deployDialog');
    document.getElementById('openDeployGuideBtn')?.addEventListener('click', () => {
      if (deployDialog && typeof deployDialog.showModal === 'function') deployDialog.showModal();
    });
    document.getElementById('deployClose')?.addEventListener('click', () => deployDialog?.close());
    deployDialog?.addEventListener('click', (e) => {
      if (e.target === deployDialog) deployDialog.close();
    });

    const handlePrint = () => {
      renderAtsPrintSheet();
      window.print();
    };
    document.getElementById('printAtsBtn')?.addEventListener('click', handlePrint);
    document.getElementById('printAtsBtnHero')?.addEventListener('click', handlePrint);
    document.getElementById('footerPrintBtn')?.addEventListener('click', handlePrint);

    const header = document.getElementById('siteHeader');
    window.addEventListener('scroll', () => {
      header?.classList.toggle('scrolled', window.scrollY > 30);
    }, { passive: true });

    menuToggle?.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    });
  }

  // Boot
  detectInitialState();
  renderAll();
  openPage(state.page);
  initLightningCanvas();
  bindEvents();
})();
