// CV'ye özel kısa metinler. Ad, iletişim, tarihler, yetenekler ve sertifikalar sitenin diğer
// veri dosyalarından gelir; burada sadece 1 sayfaya sığması için kısaltılmış anlatımlar var.

export const cv = {
  summary: {
    tr: 'Antalya Bilim Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. Çevremde gördüğüm gerçek problemlere yazılımla çözüm üretiyorum: bir terzi dükkânı için QR kodlu sipariş takibi, bir pilates stüdyosu için rezervasyon sistemi. Stajlarımda kurumsal uygulamalar, süreç otomasyonu (RPA, SAP) ve kalite yönetimi yazılımları üzerine çalıştım.',
    en: 'Senior Computer Engineering student at Antalya Bilim University. I build software for real-life problems I see around me: QR-based order tracking for a tailoring shop and a booking system for a Pilates studio. During my internships I worked on enterprise applications, process automation (RPA, SAP) and quality management software.',
  },

  // Staj maddeleri, experience.js'teki şirket adıyla eşleşir
  experience: {
    'Talya Bilişim · Elektraweb': {
      tr: [
        'Elektra QM’in yeni DYS ekranını ve v2.elektraweb.com’un yeni ekranlarını test edip düzenlemeler ve iyileştirmeler yaptım.',
        'Elektra QM için kullanıcı kılavuzu ve Elektraweb için rakip ve pazar analizi raporu hazırladım.',
      ],
      en: [
        'Tested, fixed and improved Elektra QM’s new document management screen and the new v2.elektraweb.com screens.',
        'Wrote a user guide for Elektra QM and a competitor and market analysis report for Elektraweb.',
      ],
    },
    'ANKUTSAN A.Ş.': {
      tr: [
        'SAP Ürün Kartı parametrelerini JavaScript ile modüler ve dinamik bir forma dönüştürdüm.',
        'Paperwork BPM’de çok kademeli müşteri onay akışları modelledim.',
        'Üretim verilerini SAP ERP tüketim kayıtlarıyla eşleştirip hammadde sapma analizleri hazırladım.',
        'n8n filo takip entegrasyonunu canlı araç verileriyle uçtan uca test ettim.',
      ],
      en: [
        'Turned SAP product card parameters into a modular, dynamic form using JavaScript.',
        'Modeled multi-level customer approval workflows in Paperwork BPM.',
        'Matched production data with SAP ERP consumption records and prepared raw material deviation analyses.',
        'Tested an n8n fleet tracking integration end to end with live vehicle data.',
      ],
    },
    'AGT Ağaç Sanayi ve Ticaret A.Ş.': {
      tr: [
        'eBA doküman yönetim platformu için chatbot arayüzünü (eBAssist) HTML, CSS ve JavaScript ile sıfırdan geliştirdim; projeyi ekibe sunup geri bildirim aldım.',
      ],
      en: [
        'Built a chatbot interface (eBAssist) for the eBA document management platform from scratch with HTML, CSS and JavaScript, and presented it to the team.',
      ],
    },
  },

  // CV'de gösterilecek projeler (sırasıyla) ve tek satırlık anlatımları; id'ler projects.js ile eşleşir
  projects: [
    {
      id: 'mustan-tailoring',
      line: {
        tr: 'Hollanda’daki bir terzi dükkânı için üç dilli site ve sipariş takibi: makbuz kâğıdı yerine QR kodla takip ve tek tıkla WhatsApp bildirimi.',
        en: 'Three-language website and order tracking for a tailoring shop in the Netherlands: QR-code tracking instead of paper receipts and one-click WhatsApp notifications.',
      },
    },
    {
      id: 'dryclean-order-tracking',
      line: {
        tr: 'Antalya’da bir kuru temizlemeci için parça bazında sipariş takibi: her parçaya etiket numarası, müşteriye hesapsız QR linkle takip, değiştirilemez durum geçmişi.',
        en: 'Per-garment order tracking for a dry cleaner in Antalya: a tag number for every garment, account-free QR link tracking for customers, and an append-only status history.',
      },
    },
    {
      id: 'studio-booking',
      line: {
        tr: 'Pilates stüdyoları için mobil öncelikli rezervasyon ve telafi dersi sistemi; yönetici paneli, üyelik ve ödeme takibi, veritabanı düzeyinde çifte rezervasyon koruması, ~130 test.',
        en: 'Mobile-first booking and make-up class system for Pilates studios; admin panel, membership and payment tracking, database-level protection against double booking, ~130 tests.',
      },
    },
    {
      id: 'personal-finance-tracker',
      line: {
        tr: 'JWT girişli gelir-gider takibi, aylık özet.',
        en: 'Budget tracker with JWT login and charts.',
      },
    },
    {
      id: 'trashnet-waste-classification',
      line: {
        tr: 'Derin öğrenme grup projesi: hafif bir CNN ile üç önceden eğitilmiş modelin karşılaştırması (en iyi 0,90 macro-F1). Veri hattını ve ortak deney altyapısını kurdum.',
        en: 'Deep learning group project comparing a lightweight CNN with three pretrained models (best macro-F1: 0.90). I built the data pipeline and shared experiment setup.',
      },
    },
    {
      id: 'cartoon-me',
      line: {
        tr: 'Görüntü işleme dersi, 5 kişilik grup projesi: klasik yöntemlerle 10 efektli fotoğraf stüdyosu. Gece sahnesi ve tablo renk aktarımı gibi efektleri ve tahmin oyununu geliştirdim.',
        en: 'Image processing course project in a team of five: a photo studio with 10 effects built on classical methods. I developed effects such as night scenes and colour transfer, plus a game.',
      },
    },
    {
      id: 'recampus',
      line: {
        tr: 'Bitirme projesi, 4 kişilik ekibin lideri: üniversite e-postasıyla doğrulanan öğrenciler için ikinci el, takas ve ücretsiz verme pazar yeri. Analiz ve tasarım bitti, geliştirme 2. dönemde.',
        en: 'Capstone project, leading a team of four: a second-hand, swap and give-away marketplace for students verified by university email. Analysis and design are done; development starts next term.',
      },
    },
    {
      id: 'capstone-report-auditor',
      line: {
        tr: 'Bitirme ve tez raporlarını inceleyen açık kaynak skill.',
        en: 'Open-source skill that reviews capstone reports.',
      },
    },
  ],
}
