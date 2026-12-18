/**
 * Gola PDF Global Multi-Language Localization Engine (i18n)
 * Supports 8 major global languages:
 * - English (EN)
 * - Spanish (ES)
 * - French (FR)
 * - German (DE)
 * - Portuguese (PT)
 * - Arabic (AR) - with automated RTL layout flipping
 * - Hindi (HI)
 * - Chinese Simplified (ZH)
 */

const TRANSLATIONS = {
  en: {
    heroTitle: "Every tool you need to work with PDFs in one place",
    heroSubtitle: "Every tool you need to use PDFs, at your fingertips. All are 100% FREE and easy to use! Merge, split, compress, convert, rotate, unlock and watermark PDFs with just a few clicks.",
    allTools: "All Tools",
    aiTools: "AI & Smart Tools",
    mergePdf: "Merge PDF",
    mergePdfDesc: "Combine PDFs in the order you want with the easiest PDF merger available.",
    splitPdf: "Split PDF",
    splitPdfDesc: "Separate one page or a whole set for easy conversion into independent PDF files.",
    compressPdf: "Compress PDF",
    compressPdfDesc: "Reduce file size while optimizing for maximal PDF quality.",
    pdfToWord: "PDF to Word",
    pdfToWordDesc: "Easily convert your PDF files into easy to edit DOCX documents.",
    signPdf: "Sign PDF",
    signPdfDesc: "Sign documents with digital signatures, typed cursive script, or uploaded stamps.",
    ocrPdf: "OCR PDF",
    ocrPdfDesc: "Extract text from scanned PDF documents with optical character recognition.",
    watermarkPdf: "Watermark",
    watermarkPdfDesc: "Stamp an image or text over your PDF in seconds. Choose typography, opacity and position.",
    protectPdf: "Protect PDF",
    protectPdfDesc: "Encrypt your PDF with strong AES passwords to prevent unauthorized access.",
    unlockPdf: "Unlock PDF",
    unlockPdfDesc: "Remove PDF password security, giving you the freedom to use your PDFs as you want.",
    popularTools: "Popular Tools",
    convertToPdf: "Convert to PDF",
    convertFromPdf: "Convert from PDF",
    securityEdit: "Security & Edit",
    companyLegal: "Company & Legal",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    aboutUs: "About Us",
    contactSupport: "Contact & Support",
    cookies: "Cookies",
    searchPlaceholder: "Search any PDF tool...",
    selectFiles: "Select PDF file",
    selectFilesMulti: "Select PDF files",
    orDropFiles: "or drop PDFs here",
    downloadReady: "Your document is ready!",
    downloadBtn: "Download Processed Document",
    processAnother: "Process another file",
    backHome: "Back to All Tools",
    liveEngine: "Live Engine Active",
    zeroRetention: "Zero Data Retention",
    sslBadge: "256-Bit SSL"
  },

  es: {
    heroTitle: "Todas las herramientas que necesitas para tus PDFs en un solo lugar",
    heroSubtitle: "Todas las herramientas necesarias para trabajar con PDF a tu alcance. ¡100% GRATIS y fáciles de usar! Une, divide, comprime, convierte, gira y protege tus PDFs con solo unos clics.",
    allTools: "Todas las herramientas",
    aiTools: "IA y Herramientas Inteligentes",
    mergePdf: "Unir PDF",
    mergePdfDesc: "Combina PDFs en el orden que desees con la herramienta más rápida.",
    splitPdf: "Dividir PDF",
    splitPdfDesc: "Separa una página o un conjunto para convertirlas en archivos independientes.",
    compressPdf: "Comprimir PDF",
    compressPdfDesc: "Reduce el tamaño de tu archivo manteniendo la máxima calidad.",
    pdfToWord: "PDF a Word",
    pdfToWordDesc: "Convierte tus PDFs a documentos Word (DOCX) editables con alta fidelidad.",
    signPdf: "Firmar PDF",
    signPdfDesc: "Firma documentos digitalmente, dibuja tu firma o carga tu sello.",
    ocrPdf: "OCR PDF",
    ocrPdfDesc: "Extrae texto de documentos PDF escaneados con reconocimiento óptico.",
    watermarkPdf: "Marca de agua",
    watermarkPdfDesc: "Añade texto o imágenes sobre tu PDF en segundos.",
    protectPdf: "Proteger PDF",
    protectPdfDesc: "Cifra tu PDF con contraseña segura para evitar accesos no autorizados.",
    unlockPdf: "Desbloquear PDF",
    unlockPdfDesc: "Elimina la contraseña de seguridad de tus documentos PDF al instante.",
    popularTools: "Herramientas Populares",
    convertToPdf: "Convertir a PDF",
    convertFromPdf: "Convertir desde PDF",
    securityEdit: "Seguridad y Edición",
    companyLegal: "Compañía y Legal",
    privacyPolicy: "Política de Privacidad",
    termsOfService: "Términos de Servicio",
    aboutUs: "Sobre Nosotros",
    contactSupport: "Contacto y Soporte",
    cookies: "Cookies",
    searchPlaceholder: "Buscar herramientas...",
    selectFiles: "Seleccionar archivo PDF",
    selectFilesMulti: "Seleccionar archivos PDF",
    orDropFiles: "o arrastra tus PDFs aquí",
    downloadReady: "¡Tu documento está listo!",
    downloadBtn: "Descargar Documento Procesado",
    processAnother: "Procesar otro archivo",
    backHome: "Volver a Todas las Herramientas",
    liveEngine: "Motor en Vivo Activo",
    zeroRetention: "Cero Retención de Datos",
    sslBadge: "SSL de 256 Bits"
  },

  fr: {
    heroTitle: "Tous les outils PDF indispensables réunis au même endroit",
    heroSubtitle: "Tous les outils dont vous avez besoin pour gérer vos PDF. 100% GRATUIT et intuitif ! Fusionnez, divisez, compressez, convertissez et signez vos PDF en quelques clics.",
    allTools: "Tous les outils",
    aiTools: "IA & Outils Intelligents",
    mergePdf: "Fusionner PDF",
    mergePdfDesc: "Combinez plusieurs fichiers PDF dans l'ordre que vous voulez.",
    splitPdf: "Diviser PDF",
    splitPdfDesc: "Extrayez une ou plusieurs pages de votre document en toute simplicité.",
    compressPdf: "Compresser PDF",
    compressPdfDesc: "Diminuez le poids de votre fichier tout en préservant une qualité maximale.",
    pdfToWord: "PDF en Word",
    pdfToWordDesc: "Convertissez vos fichiers PDF en documents Word DOCX modifiables.",
    signPdf: "Signer PDF",
    signPdfDesc: "Signez vos documents numériquement, dessinez ou tapez votre signature.",
    ocrPdf: "OCR PDF",
    ocrPdfDesc: "Extrayez le texte de fichiers PDF scannés grâce à la reconnaissance optique.",
    watermarkPdf: "Filigrane",
    watermarkPdfDesc: "Apposez un texte ou un logo sur vos PDF en quelques secondes.",
    protectPdf: "Protéger PDF",
    protectPdfDesc: "Verrouillez vos documents avec un mot de passe fort AES.",
    unlockPdf: "Déverrouiller PDF",
    unlockPdfDesc: "Supprimez la protection par mot de passe de vos documents.",
    popularTools: "Outils Populaires",
    convertToPdf: "Convertir en PDF",
    convertFromPdf: "Convertir depuis PDF",
    securityEdit: "Sécurité & Édition",
    companyLegal: "Entreprise & Légal",
    privacyPolicy: "Politique de Confidentialité",
    termsOfService: "Conditions de Service",
    aboutUs: "À Propos",
    contactSupport: "Contact & Assistance",
    cookies: "Cookies",
    searchPlaceholder: "Rechercher un outil...",
    selectFiles: "Sélectionner un fichier PDF",
    selectFilesMulti: "Sélectionner des fichiers PDF",
    orDropFiles: "ou glissez vos PDF ici",
    downloadReady: "Votre document est prêt !",
    downloadBtn: "Télécharger le Document",
    processAnother: "Traiter un autre fichier",
    backHome: "Retour à tous les outils",
    liveEngine: "Moteur Actif",
    zeroRetention: "Zéro Rétention de Données",
    sslBadge: "SSL 256-Bit"
  },

  de: {
    heroTitle: "Alle PDF-Werkzeuge, die Sie brauchen, an einem Ort",
    heroSubtitle: "Jedes Werkzeug für Ihre PDF-Arbeit auf Knopfdruck. 100% KOSTENLOS und einfach zu bedienen! Zusammenfügen, teilen, komprimieren, konvertieren und schützen.",
    allTools: "Alle Werkzeuge",
    aiTools: "KI & Smarte Werkzeuge",
    mergePdf: "PDF zusammenfügen",
    mergePdfDesc: "Fügen Sie mehrere PDFs in gewünschter Reihenfolge zusammen.",
    splitPdf: "PDF teilen",
    splitPdfDesc: "Trennen Sie einzelne Seiten oder Seitenbereiche aus Ihrem Dokument heraus.",
    compressPdf: "PDF komprimieren",
    compressPdfDesc: "Reduzieren Sie die Dateigröße bei maximaler Bild- und Schriftqualität.",
    pdfToWord: "PDF in Word",
    pdfToWordDesc: "Wandeln Sie PDFs in bearbeitbare Microsoft Word DOCX-Dateien um.",
    signPdf: "PDF unterschreiben",
    signPdfDesc: "Dokumente digital signieren, handschriftlich zeichnen oder stempeln.",
    ocrPdf: "PDF OCR",
    ocrPdfDesc: "Texte aus gescannten PDF-Dokumenten präzise erkennen und extrahieren.",
    watermarkPdf: "Wasserzeichen",
    watermarkPdfDesc: "Fügen Sie Text- oder Bildwasserzeichen in Ihre PDFs ein.",
    protectPdf: "PDF schützen",
    protectPdfDesc: "Verschlüsseln Sie Ihre PDFs mit einem sicheren Kennwort.",
    unlockPdf: "PDF entsperren",
    unlockPdfDesc: "Entfernen Sie das Kennwort und den Schutz aus Ihren PDF-Dateien.",
    popularTools: "Beliebte Werkzeuge",
    convertToPdf: "In PDF umwandeln",
    convertFromPdf: "Aus PDF konvertieren",
    securityEdit: "Sicherheit & Bearbeiten",
    companyLegal: "Rechtliches & Über uns",
    privacyPolicy: "Datenschutzerklärung",
    termsOfService: "Nutzungsbedingungen",
    aboutUs: "Über Uns",
    contactSupport: "Kontakt & Support",
    cookies: "Cookies",
    searchPlaceholder: "PDF-Werkzeug suchen...",
    selectFiles: "PDF-Datei auswählen",
    selectFilesMulti: "PDF-Dateien auswählen",
    orDropFiles: "oder PDFs hier ablegen",
    downloadReady: "Ihr Dokument ist fertig!",
    downloadBtn: "Verarbeitetes Dokument herunterladen",
    processAnother: "Weitere Datei verarbeiten",
    backHome: "Zurück zur Übersicht",
    liveEngine: "Live-Engine Aktiv",
    zeroRetention: "Keine Datenspeicherung",
    sslBadge: "256-Bit SSL"
  },

  pt: {
    heroTitle: "Todas as ferramentas necessárias para trabalhar com PDF num só lugar",
    heroSubtitle: "Todas as ferramentas que você precisa para usar PDFs. 100% GRÁTIS e intuitivas! Junte, divida, comprima, converta, assine e proteja seus PDFs com poucos cliques.",
    allTools: "Todas as ferramentas",
    aiTools: "IA e Ferramentas Inteligentes",
    mergePdf: "Juntar PDF",
    mergePdfDesc: "Combine PDFs na ordem que você quiser de forma rápida e segura.",
    splitPdf: "Dividir PDF",
    splitPdfDesc: "Separe uma página ou um conjunto para fácil conversão.",
    compressPdf: "Comprimir PDF",
    compressPdfDesc: "Diminua o tamanho do seu documento mantendo a melhor qualidade.",
    pdfToWord: "PDF para Word",
    pdfToWordDesc: "Converta seus arquivos PDF em documentos editáveis DOCX.",
    signPdf: "Assinar PDF",
    signPdfDesc: "Assine documentos digitalmente, desenhe ou adicione seu selo.",
    ocrPdf: "OCR PDF",
    ocrPdfDesc: "Extraia texto de documentos escaneados com reconhecimento de caracteres.",
    watermarkPdf: "Marca d'água",
    watermarkPdfDesc: "Adicione carimbos de texto ou imagem nos seus PDFs.",
    protectPdf: "Proteger PDF",
    protectPdfDesc: "Proteja seu arquivo com senha criptografada AES.",
    unlockPdf: "Desbloquear PDF",
    unlockPdfDesc: "Remova a proteção por senha dos seus documentos PDF.",
    popularTools: "Ferramentas Populares",
    convertToPdf: "Converter para PDF",
    convertFromPdf: "Converter de PDF",
    securityEdit: "Segurança e Edição",
    companyLegal: "Empresa e Termos",
    privacyPolicy: "Política de Privacidade",
    termsOfService: "Termos de Serviço",
    aboutUs: "Sobre Nós",
    contactSupport: "Contato e Suporte",
    cookies: "Cookies",
    searchPlaceholder: "Pesquisar ferramentas...",
    selectFiles: "Selecionar arquivo PDF",
    selectFilesMulti: "Selecionar arquivos PDF",
    orDropFiles: "ou arraste os PDFs aqui",
    downloadReady: "Seu documento está pronto!",
    downloadBtn: "Baixar Documento Processado",
    processAnother: "Processar outro arquivo",
    backHome: "Voltar para Todas as Ferramentas",
    liveEngine: "Motor Ativo",
    zeroRetention: "Zero Retenção de Dados",
    sslBadge: "SSL de 256 Bits"
  },

  ar: {
    heroTitle: "جميع أدوات PDF التي تحتاجها في مكان واحد",
    heroSubtitle: "كل ما تحتاجه للتعامل مع ملفات PDF بين يديك. مجانية 100% وسهلة الاستخدام! دمج، تقسيم، ضغط، تحويل، توقيع وحماية ملفات PDF ببضع نقرات.",
    allTools: "جميع الأدوات",
    aiTools: "الذكاء الاصطناعي والأدوات الذكية",
    mergePdf: "دمج PDF",
    mergePdfDesc: "اجمع عدة ملفات PDF في ملف واحد بالترتيب الذي تريده.",
    splitPdf: "تقسيم PDF",
    splitPdfDesc: "افصل صفحة واحدة أو نطاق صفحات إلى مستندات مستقلة.",
    compressPdf: "ضغط PDF",
    compressPdfDesc: "قلل حجم ملف PDF مع الحفاظ على أعلى جودة ممكنة.",
    pdfToWord: "PDF إلى Word",
    pdfToWordDesc: "حوّل مستندات PDF إلى ملفات Word قابلة للتعديل بدقة عالية.",
    signPdf: "توقيع PDF",
    signPdfDesc: "وقّع مستنداتك إلكترونياً بالرسم أو الكتابة أو رفع الختم.",
    ocrPdf: "التعرف الضوئي OCR",
    ocrPdfDesc: "استخرج النصوص من المستندات الممسوحة ضوئياً بدقة متناهية.",
    watermarkPdf: "علامة مائية",
    watermarkPdfDesc: "أضف نصوصاً أو صوراً كعلامة مائية على صفحات PDF.",
    protectPdf: "حماية PDF",
    protectPdfDesc: "قم بتشفير ملف PDF بكلمة مرور قوية لمنع الوصول غير المصرح به.",
    unlockPdf: "فتح PDF",
    unlockPdfDesc: "أزل كلمة المرور والحماية من ملفات PDF بكل سهولة.",
    popularTools: "الأدوات الشائعة",
    convertToPdf: "التحويل إلى PDF",
    convertFromPdf: "التحويل من PDF",
    securityEdit: "الأمان والتعديل",
    companyLegal: "الشركة والقانونية",
    privacyPolicy: "سياسة الخصوصية",
    termsOfService: "شروط الخدمة",
    aboutUs: "من نحن",
    contactSupport: "الاتصال والدعم",
    cookies: "ملفات تعريف الارتباط",
    searchPlaceholder: "ابحث عن أي أداة PDF...",
    selectFiles: "اختر ملف PDF",
    selectFilesMulti: "اختر ملفات PDF",
    orDropFiles: "أو أسقط الملفات هنا",
    downloadReady: "مستندك جاهز الآن!",
    downloadBtn: "تحميل المستند المعالج",
    processAnother: "معالجة ملف آخر",
    backHome: "العودة لجميع الأدوات",
    liveEngine: "المحرك نشط",
    zeroRetention: "عدم الاحتفاظ بالبيانات نهائياً",
    sslBadge: "تشفير SSL 256 بت"
  },

  hi: {
    heroTitle: "PDF के लिए आवश्यक सभी टूल्स एक ही स्थान पर",
    heroSubtitle: "PDF के साथ काम करने के लिए हर टूल आपकी उंगलियों पर। 100% मुफ़्त और उपयोग में आसान! कुछ ही क्लिक में PDF को मर्ज, स्प्लिट, कंप्रेस, कन्वर्ट और साइन करें।",
    allTools: "सभी टूल्स",
    aiTools: "AI और स्मार्ट टूल्स",
    mergePdf: "PDF मर्ज करें",
    mergePdfDesc: "अपनी पसंद के क्रम में PDF फाइलों को आसानी से एक साथ जोड़ें।",
    splitPdf: "PDF विभाजित करें",
    splitPdfDesc: "एक पेज या पूरे सेट को अलग-अलग स्वतंत्र PDF में विभाजित करें।",
    compressPdf: "PDF कंप्रेस करें",
    compressPdfDesc: "अधिकतम गुणवत्ता बनाए रखते हुए PDF का फ़ाइल आकार घटाएं।",
    pdfToWord: "PDF से Word",
    pdfToWordDesc: "अपनी PDF फाइलों को आसानी से संपादन योग्य DOCX दस्तावेज़ में बदलें।",
    signPdf: "PDF साइन करें",
    signPdfDesc: "डिजिटल हस्ताक्षर, टाइप की गई लिखावट या स्टैम्प के साथ हस्ताक्षर करें।",
    ocrPdf: "OCR PDF",
    ocrPdfDesc: "स्कैन किए गए PDF दस्तावेज़ों से टेक्स्ट को आसानी से निकालें।",
    watermarkPdf: "वॉटरमार्क",
    watermarkPdfDesc: "सेकंडों में अपनी PDF पर टेक्स्ट या इमेज वॉटरमार्क लगाएं।",
    protectPdf: "PDF सुरक्षित करें",
    protectPdfDesc: "अनधिकृत पहुंच रोकने के लिए अपनी PDF को पासवर्ड से सुरक्षित करें।",
    unlockPdf: "PDF अनलॉक करें",
    unlockPdfDesc: "अपनी PDF से पासवर्ड सुरक्षा को तुरंत हटाएं।",
    popularTools: "लोकप्रिय टूल्स",
    convertToPdf: "PDF में बदलें",
    convertFromPdf: "PDF से बदलें",
    securityEdit: "सुरक्षा और संपादन",
    companyLegal: "कंपनी और कानूनी",
    privacyPolicy: "गोपनीयता नीति",
    termsOfService: "सेवा की शर्तें",
    aboutUs: "हमारे बारे में",
    contactSupport: "संपर्क और सहायता",
    cookies: "कुकीज़",
    searchPlaceholder: "PDF टूल खोजें...",
    selectFiles: "PDF फ़ाइल चुनें",
    selectFilesMulti: "PDF फ़ाइलें चुनें",
    orDropFiles: "या यहाँ PDF ड्रॉप करें",
    downloadReady: "आपका दस्तावेज़ तैयार है!",
    downloadBtn: "प्रोसेस्ड दस्तावेज़ डाउनलोड करें",
    processAnother: "अन्य फ़ाइल प्रोसेस करें",
    backHome: "सभी टूल्स पर वापस जाएं",
    liveEngine: "लाइव इंजन सक्रिय",
    zeroRetention: "शून्य डेटा अवधारण",
    sslBadge: "256-बिट SSL सुरक्षा"
  },

  zh: {
    heroTitle: "在一个平台上满足您所有的 PDF 需求",
    heroSubtitle: "处理 PDF 所需的一切工具触手可及。100% 免费且易于使用！只需点击几下即可合并、拆分、压缩、转换、旋转和加密 PDF。",
    allTools: "所有工具",
    aiTools: "AI 与智能工具",
    mergePdf: "合并 PDF",
    mergePdfDesc: "按照您期望的顺序轻松将多个 PDF 文件拼接成一个。",
    splitPdf: "拆分 PDF",
    splitPdfDesc: "分离单页或选定页面范围为独立的 PDF 文件。",
    compressPdf: "压缩 PDF",
    compressPdfDesc: "在保持最佳画质的同时大幅减少 PDF 文件体积。",
    pdfToWord: "PDF 转 Word",
    pdfToWordDesc: "将 PDF 文件高保真转换为易于编辑的 Word (DOCX) 文档。",
    signPdf: "签署 PDF",
    signPdfDesc: "使用电子手写签名、艺术字体或印章在线签署文件。",
    ocrPdf: "PDF OCR 文字识别",
    ocrPdfDesc: "利用先进 OCR 光学字符识别技术从扫描件中提取可编辑文本。",
    watermarkPdf: "添加水印",
    watermarkPdfDesc: "数秒内为 PDF 盖上图片或文字水印，自由设置透明度和位置。",
    protectPdf: "加密 PDF",
    protectPdfDesc: "使用强大的 AES 密码保护您的文档，防止未经授权的访问。",
    unlockPdf: "解除密码",
    unlockPdfDesc: "快速移除 PDF 密码和安全保护限制，随心使用文档。",
    popularTools: "常用热门工具",
    convertToPdf: "转换为 PDF",
    convertFromPdf: "从 PDF 转换",
    securityEdit: "安全与编辑",
    companyLegal: "关于与合规",
    privacyPolicy: "隐私政策",
    termsOfService: "服务条款",
    aboutUs: "关于我们",
    contactSupport: "联系与支持",
    cookies: "Cookie 设置",
    searchPlaceholder: "搜索任何 PDF 工具...",
    selectFiles: "选择 PDF 文件",
    selectFilesMulti: "选择多个 PDF 文件",
    orDropFiles: "或将 PDF 拖放到此处",
    downloadReady: "您的文档已准备就绪！",
    downloadBtn: "下载处理完成的文档",
    processAnother: "处理其他文件",
    backHome: "返回所有工具",
    liveEngine: "实时引擎就绪",
    zeroRetention: "零永久数据保留",
    sslBadge: "256-Bit SSL 加密"
  }
};

const LANGUAGE_LABELS = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  pt: "Português",
  ar: "العربية",
  hi: "हिन्दी",
  zh: "简体中文"
};

class I18nEngine {
  constructor() {
    this.currentLang = localStorage.getItem("gola_language") || "en";
  }

  init() {
    this.setLanguage(this.currentLang);
  }

  setLanguage(lang) {
    if (!TRANSLATIONS[lang]) lang = "en";
    this.currentLang = lang;
    localStorage.setItem("gola_language", lang);

    // Apply RTL for Arabic
    if (lang === "ar") {
      document.documentElement.setAttribute("dir", "rtl");
      document.documentElement.setAttribute("lang", "ar");
    } else {
      document.documentElement.setAttribute("dir", "ltr");
      document.documentElement.setAttribute("lang", lang);
    }

    const dict = TRANSLATIONS[lang];

    // Translate all [data-i18n] text
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.innerText = dict[key];
      }
    });

    // Translate all [data-i18n-placeholder] inputs
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.placeholder = dict[key];
      }
    });

    // Update active label in dropdown
    const currentLangLabel = document.getElementById("currentLanguageLabel");
    if (currentLangLabel) {
      currentLangLabel.innerText = LANGUAGE_LABELS[lang] || "English";
    }

    // Highlight active language in dropdown
    document.querySelectorAll(".lang-dropdown-item").forEach(item => {
      if (item.getAttribute("data-lang") === lang) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });
  }

  t(key) {
    const dict = TRANSLATIONS[this.currentLang] || TRANSLATIONS.en;
    return dict[key] || key;
  }
}

// Instantiate global i18n
window.i18n = new I18nEngine();
document.addEventListener("DOMContentLoaded", () => {
  window.i18n.init();
});
