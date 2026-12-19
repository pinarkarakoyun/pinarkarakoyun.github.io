// Projeler: her biri "Problem → Çözüm" kartı olarak gösterilir.
// title: düz metin ya da iki dilli { tr, en }.
// tags: filtre kategorileri: 'business' | 'web' | 'school' | 'internship'
// status: 'done' | 'prototype' | 'in-progress' | 'planning'
//   Rozet metni ve rengi bu anahtardan üretilir (Adım 8).
// context: projenin türü (staj, ekip, okul...). Gerekmiyorsa yazılmaz.
// progress: devam eden projelerde şimdiye kadar yapılanlar. Gerekmiyorsa yazılmaz.
// next: sıradaki hedef / yol haritası notu. Gerekmiyorsa yazılmaz.
// links.github: repo yoksa null.
// caseStudy: "Detayı oku" penceresindeki vaka çalışması (yaklaşım, teknik noktalar, sonuç,
//   farklı ne yapardım). pointsTitle: 'decisions' | 'challenges'. Gerekmiyorsa yazılmaz.
// image: kartın üstündeki ekran görüntüsü (public/projects altında, 960x600). Gerekmiyorsa yazılmaz.

export const projects = [
  {
    id: 'mustan-tailoring',
    title: 'Mustan Tailoring',
    status: 'prototype',
    tags: ['business', 'web'],
    context: { tr: 'Aile işletmesi · Hollanda', en: 'Family business · Netherlands' },
    problem: {
      tr: 'Dayımın terzi dükkânında siparişler iki parçalı makbuz kâğıtlarıyla takip ediliyordu. Müşteri kendi kâğıdını kaybedebiliyor, kâğıtlar karışıyor ve siparişlerde sorun çıkıyordu.',
      en: "At my uncle's tailoring shop, orders were tracked on two-part paper receipts. Customers lost their slips, receipts got mixed up and orders went wrong.",
    },
    solution: {
      tr: 'Dayım sadece müşterinin adını ve telefonunu girerek saniyeler içinde sipariş açıyor, müşteri ekrandaki QR kodu okutup siparişini takip ediyor. Detaylar sonradan doldurulabiliyor, sipariş hazır olunca da müşteriye tek tıkla WhatsApp mesajı gidiyor.',
      en: "My uncle opens an order in seconds with just the customer's name and phone number, and the customer scans a QR code to track it. Details can be filled in later, and when the order is ready, a WhatsApp message goes out with one click.",
    },
    // Sıradaki hedef: kartta "yol haritası" notu olarak gösterilir (isteğe bağlı alan)
    next: {
      tr: 'Tanıtım sitesiyle birlikte yakında yayında. Sonraki hedef: günlük, haftalık ve aylık sipariş istatistikleri.',
      en: 'Going live soon together with the shop website. Next goal: daily, weekly and monthly order statistics.',
    },
    image: {
      src: 'projects/mustan-tailoring.jpg',
      alt: {
        tr: 'İki ekran: Mustan Tailoring tanıtım sitesinin ana sayfası ve “teslime hazır” durumundaki bir siparişin müşteri takip sayfası',
        en: 'Two screens: the Mustan Tailoring home page and the customer tracking page of an order that is ready for pickup',
      },
    },
    caseStudy: {
      approach: {
        tr: 'Önce dükkânın kâğıt makbuzla işleyişini yazdım, sonra her şeyi dayımın hızına göre tasarladım: sipariş sadece ad ve telefonla açılıyor, detaylar sonra dolduruluyor.',
        en: "I first wrote down how the shop worked with paper receipts, then designed everything around my uncle's pace: an order opens with just a name and phone number, and details are filled in later.",
      },
      pointsTitle: 'decisions',
      points: {
        tr: [
          'Takip linki tahmin edilemeyen rastgele bir anahtarla açılıyor; telefon ve iç notlar müşteriye hiç görünmüyor.',
          'Her durum değişikliği zaman damgasıyla saklanıyor (zaman çizelgesi ve ileride istatistik için).',
        ],
        en: [
          'Tracking links use an unguessable random token; the phone number and internal notes are never shown to customers.',
          'Every status change is stored with a timestamp (for the timeline and future statistics).',
        ],
      },
      outcome: {
        tr: 'Demo verili bir prototip; tanıtım sitesiyle birlikte yayına hazırlanıyor.',
        en: 'A prototype with demo data, being prepared to go live together with the shop website.',
      },
      different: {
        tr: 'Siparişler şu an sunucu belleğinde tutuluyor. Kalıcı veritabanını baştan kurardım; Kuru Temizleme’de öyle yaptım.',
        en: 'Orders currently live in server memory. I would set up a persistent database from the start, which is what I did in the dry cleaning project.',
      },
    },
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'next-intl', 'QR'],
    links: { github: 'https://github.com/pinarkarakoyun/mustan-tailoring' },
  },
  {
    id: 'dryclean-order-tracking',
    title: { tr: 'Kuru Temizleme Sipariş Takip', en: 'Dry Cleaning Order Tracking' },
    status: 'prototype',
    tags: ['business', 'web'],
    context: { tr: 'Yerel işletme · Antalya', en: 'Local business · Antalya' },
    problem: {
      tr: 'Kuru temizlemede tek bir siparişte birden fazla parça oluyor ve her parça farklı zamanda hazır olabiliyor. Kâğıt fişle hangi parçanın hangi aşamada olduğunu takip etmek zor.',
      en: 'A single dry-cleaning order often has several garments, and each can be ready at a different time. With paper slips it is hard to know which garment is at which stage.',
    },
    solution: {
      tr: 'Her parçanın kendi etiket numarası (örn. 1048-1) ve durumu olan bir sipariş takip sistemi. Müşteri hesap açmadan, QR kodlu gizli bir linkle siparişini izliyor. Durum geçmişi veritabanında değiştirilemiyor (append-only), yanlış bir değişiklik birkaç saniye içinde geri alınabiliyor.',
      en: 'An order tracking system where every garment has its own tag number (e.g. 1048-1) and status. Customers follow their order through a secret QR link, without an account. The status history cannot be altered in the database (append-only), and a wrong change can be undone within seconds.',
    },
    progress: {
      tr: 'Yönetici paneli, müşteri ve ürün yönetimi ile hızlı fiyat butonları çalışıyor. Supabase üzerinde demo verisiyle çalışan bir prototip. Sırada parça fotoğrafı yükleme ve KVKK hazırlığı var.',
      en: 'The admin panel, customer and product management and quick price buttons work. A prototype on Supabase with demo data. Next: garment photo uploads and KVKK (data protection) preparation.',
    },
    tech: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
    links: { github: 'https://github.com/pinarkarakoyun/dryclean-order-tracking' },
  },
  {
    id: 'studio-booking',
    title: 'Studio Booking',
    status: 'in-progress',
    tags: ['business', 'web'],
    problem: {
      tr: 'Mahalle pilates stüdyolarında dersler WhatsApp ve tablolarla ayarlanıyor. Müşteri hangi derste yer olduğunu soruyor, hoca kontenjanı, iptalleri ve telafi derslerini elle takip ediyor.',
      en: 'Neighborhood Pilates studios run their classes through WhatsApp and spreadsheets. Members have to ask which class has room, and the owner tracks capacity, cancellations and make-up classes by hand.',
    },
    solution: {
      tr: 'Mobil öncelikli bir rezervasyon sistemi: her üyenin sabit bir grubu var, gelemediği dersi iptal edip telafi hakkı kazanıyor ve bu hakkı boş yeri olan başka bir derste kullanıyor. Stüdyo sahibi grupları, kontenjanı ve kuralları tek bir panelden yönetiyor.',
      en: 'A mobile-first booking system: every member has a fixed group, cancels a class they can’t attend to earn a make-up credit, and uses it in any other class with a free spot. The owner manages groups, capacity and rules from one admin panel.',
    },
    progress: {
      tr: 'Çalışan kısımlar: üye girişi, ders iptali ve telafi seçimi, yönetici paneli (bugünün dersleri, üyeler, gruplar, üyelik ve ödeme takibi, kurallar) ve tanıtım sayfası. Aynı son yere iki kişinin aynı anda yazılması veritabanı düzeyinde engelleniyor.',
      en: 'Working so far: member login, cancelling and booking make-up classes, an admin panel (today’s classes, members, groups, memberships and payments, rules) and a landing page. Two people can never take the same last spot: booking is locked at the database level.',
    },
    image: {
      src: 'projects/studio-booking.jpg',
      alt: { tr: 'İki telefon ekranı: üyenin sıradaki dersi ve yöneticinin bugünkü dersleri', en: "Two phone screens: a member's next class and the admin's classes for today" },
    },
    caseStudy: {
      approach: {
        tr: 'Kod yazmadan önce iş kurallarını netleştirdim. Doluluk saklanmıyor, her seferinde hesaplanıyor; kurallar koda gömülü değil, stüdyo sahibinin ayarı.',
        en: 'I pinned down the business rules before writing code. Occupancy is calculated rather than stored, and the rules are studio settings instead of hard-coded values.',
      },
      pointsTitle: 'challenges',
      points: {
        tr: [
          'Son boş yere aynı anda iki kişi yazamıyor: ders satırı veritabanında kilitleniyor. Bunu eşzamanlı isteklerle test ettim.',
          'Yaklaşık 130 test, ayrı bir test veritabanında çalışıyor.',
        ],
        en: [
          'Two people can never take the last spot at once: the class row is locked in the database. I tested this with concurrent requests.',
          'About 130 tests run against a separate test database.',
        ],
      },
      outcome: {
        tr: 'Üye ve yönetici akışları çalışıyor; sırada yayına alma ve gerçek bir stüdyoda pilot var.',
        en: 'Member and admin flows work; next are deployment and a pilot with a real studio.',
      },
      different: {
        tr: 'README’yi kodla birlikte güncel tutardım: proje ilerlemişken README hâlâ “geliştirme başlıyor” diyordu.',
        en: 'I would keep the README up to date with the code: it still said “development starting” while the project was well underway.',
      },
    },
    tech: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Docker'],
    links: { github: 'https://github.com/pinarkarakoyun/studio-booking' },
  },
  {
    id: 'personal-finance-tracker',
    title: 'Personal Finance Tracker',
    status: 'done',
    tags: ['web'],
    problem: {
      tr: 'Gelir ve giderleri not defterinde ya da kafada tutmak ay sonunda paranın nereye gittiğini görmeyi zorlaştırıyor.',
      en: 'Keeping income and expenses in a notebook, or just in your head, makes it hard to see where the money went by the end of the month.',
    },
    solution: {
      tr: 'Kullanıcı girişi olan bir web uygulaması: işlemler kategorilere ayrılıyor, filtrelenip aranabiliyor, aylık özet ve harcama grafiği gösteriliyor. Tarayıcıdan REST API’ye ve veritabanına kadar bütün zinciri kendim kurdum.',
      en: 'A web app with user accounts: transactions are grouped into categories, can be filtered and searched, and a monthly summary with a spending chart is shown. I built the whole chain myself, from the browser to the REST API and the database.',
    },
    image: {
      src: 'projects/personal-finance-tracker.jpg',
      alt: { tr: 'Aylık gelir, gider ve kalan tutarı ile harcama grafiğini gösteren panel', en: "Dashboard with monthly income, expenses, balance and a spending chart" },
    },
    tech: ['JavaScript', 'Node.js', 'Express', 'SQL Server', 'JWT', 'Chart.js', 'Docker'],
    links: { github: 'https://github.com/pinarkarakoyun/personal-finance-tracker' },
  },
  {
    id: 'trashnet-waste-classification',
    title: { tr: 'TrashNet Atık Sınıflandırma', en: 'TrashNet Waste Classification' },
    status: 'done',
    tags: ['school'],
    context: { tr: 'Grup projesi · Derin Öğrenme', en: 'Group project · Deep Learning' },
    problem: {
      tr: 'Geri dönüşümde atığı fotoğrafından doğru sınıfa ayırmak zor: cam ile plastik birbirine benziyor, “çöp” sınıfında ise sadece 137 örnek var. Küçük bir model bu işte büyük modellere ne kadar yaklaşabilir?',
      en: 'Sorting recyclables from a photo is hard: glass and plastic look alike, and the “trash” class has only 137 examples. How close can a small model get to the larger ones?',
    },
    solution: {
      tr: 'Sıfırdan eğitilen hafif bir CNN’i, önceden eğitilmiş üç modelle (MobileNetV2, EfficientNetB0, ResNet50) aynı veri bölünmesi üzerinde karşılaştırdık; en iyi test sonucunu EfficientNetB0 verdi (0,90 macro-F1, %91,6 doğruluk). Ben herkesin kullandığı veri hattını ve ortak deney altyapısını kurdum; veri setinde farklı sınıflarla etiketlenmiş 3 kopya görüntü bulup çıkardım.',
      en: 'We compared a lightweight CNN trained from scratch with three pretrained models (MobileNetV2, EfficientNetB0, ResNet50) on the same data split; EfficientNetB0 gave the best test result (0.90 macro-F1, 91.6% accuracy). I built the data pipeline and experiment setup the whole team used, and found and removed 3 duplicate images that were labelled as different classes.',
    },
    image: {
      src: 'projects/trashnet.jpg',
      alt: {
        tr: 'TrashNet veri setinden altı örnek fotoğraf: karton, cam, metal, kâğıt, plastik ve çöp',
        en: 'Six sample photos from the TrashNet dataset: cardboard, glass, metal, paper, plastic and trash',
      },
    },
    tech: ['Python', 'TensorFlow', 'Keras', 'scikit-learn', 'Google Colab'],
    links: { github: 'https://github.com/pinarkarakoyun/trashnet-waste-classification' },
  },
  {
    id: 'cartoon-me',
    title: 'Cartoon Me!',
    status: 'done',
    tags: ['school'],
    context: { tr: '5 kişilik grup projesi · Sayısal Görüntü İşleme', en: 'Group project, team of 5 · Digital Image Processing' },
    problem: {
      tr: 'Fotoğrafı çizgi filme çeviren uygulamaların çoğu yapay zekâ kullanıyor ve arkada ne olduğu görünmüyor. Aynı etkiyi sadece klasik görüntü işleme yöntemleriyle, her adımı açıklanabilir şekilde elde etmek istedik.',
      en: 'Most apps that turn photos into cartoons use AI and hide what happens inside. We wanted the same effect using only classical image processing, with every step explainable.',
    },
    solution: {
      tr: '10 efektli bir fotoğraf stüdyosu: kullanıcı fotoğrafını yüklüyor, efekti seçip ayarlıyor, histogram ve kenar analizini görüyor. Ben gündüz fotoğrafını geceye çeviren Cartoon Night, ünlü tabloların renklerini aktaran Painting Palette ve Time Machine gibi efektleri ve “Tabloyu Bul” oyununu geliştirdim.',
      en: 'A photo studio with 10 effects: users upload a photo, pick and tune an effect, and see histogram and edge analysis. I developed effects such as Cartoon Night, which turns day into night, Painting Palette, which borrows the colours of famous paintings, and Time Machine, plus the “Find the Painting” game.',
    },
    image: {
      src: 'projects/cartoon-me.jpg',
      alt: {
        tr: 'Aynı Eyfel Kulesi fotoğrafının orijinali ve beş efekt uygulanmış hâli: gece, çizgi roman, karakalem, piksel ve neon',
        en: 'The same Eiffel Tower photo in its original form and with five effects: night, comic book, pencil sketch, pixel art and neon',
      },
    },
    tech: ['Python', 'OpenCV', 'NumPy', 'Streamlit', 'pytest'],
    links: { github: 'https://github.com/bilge-tech/CartoonMe-' },
  },
  {
    id: 'ebassist',
    title: 'eBAssist Chatbot',
    status: 'done',
    tags: ['web', 'internship'],
    context: { tr: 'Staj projesi · AGT', en: 'Internship project · AGT' },
    problem: {
      tr: 'Şirket çalışanları eBA iş akışı platformu ve kurumsal süreçler hakkındaki bilgilere hızlıca ulaşmakta zorlanıyordu.',
      en: 'Employees found it hard to quickly reach information about the eBA workflow platform and internal processes.',
    },
    solution: {
      tr: 'Kurumsal kullanıcıların sorularını yanıtlayan bir chatbot geliştirdim; arayüzünü ve kullanıcı etkileşimlerini tasarladım.',
      en: 'I developed a chatbot that answers employees’ questions, and designed its interface and user interactions.',
    },
    tech: ['HTML', 'CSS', 'JavaScript'],
    links: { github: null },
  },
  {
    id: 'recampus',
    title: 'RECAMPUS',
    status: 'in-progress',
    tags: ['school'],
    context: { tr: 'Bitirme projesi · 4 kişilik ekip · Ekip lideri', en: 'Capstone project · Team of 4 · Team lead' },
    problem: {
      tr: 'Öğrenciler dönem sonunda ders kitabı, lamba gibi eşyaları kullanmadan bırakıyor; ihtiyacı olan başka öğrenciler aynısını sıfırdan alıyor. Genel ikinci el sitelerinde öğrenciye özel güven, ders bazlı arama ve takas desteği yok.',
      en: 'At the end of each term, students leave behind textbooks, lamps and other items, while other students buy the same things new. General second-hand sites offer no student-only trust, no course-based search and no swapping.',
    },
    solution: {
      tr: 'Antalya’daki beş üniversitenin, e-postasıyla doğrulanan öğrencilerinin satış, takas, ücretsiz verme ve “aranıyor” ilanlarını tek bir yapıda paylaşacağı mobil bir kampüs pazar yeri. Yeniden kullanılan, takas edilen ve verilen ürün sayısı, gerçek platform verisinden hesaplanan sürdürülebilirlik sayaçlarıyla gösterilecek.',
      en: 'A mobile campus marketplace where students of five universities in Antalya, verified by their university email, will post sell, swap, give-away and “wanted” listings in a single structure. Sustainability counters will show how many items were reused, swapped or given away, calculated from real platform data.',
    },
    progress: {
      tr: 'İlk dönem bitti: analiz, tasarım ve planlama tamam. Ekipçe 27 fonksiyonel gereksinim, UML ve ER diyagramları, REST API tanımları, Figma wireframe’leri ve 85 test senaryosu içeren raporu hazırladık. Ben ekibe liderlik ettim; ilan, takas ve yönetici tarafını, zaman planını ve yol haritasını üstlendim.',
      en: 'The first term is done: analysis, design and planning are complete. As a team we wrote a report with 27 functional requirements, UML and ER diagrams, REST API definitions, Figma wireframes and 85 test cases. I led the team and took on the listing, exchange and admin side, the schedule and the roadmap.',
    },
    next: {
      tr: 'İkinci dönemde geliştirme: Flutter mobil uygulama, NestJS ve PostgreSQL sunucu, benzer ilan önerisi için Python servisi.',
      en: 'Development in the second term: a Flutter mobile app, a NestJS and PostgreSQL backend, and a Python service that suggests similar listings.',
    },
    image: {
      src: 'projects/recampus.jpg',
      alt: {
        tr: 'İki telefon ekranı taslağı (wireframe): öğrencinin kendi ilanları ve gelen takas teklifleri',
        en: "Two phone wireframes: a student's own listings and the exchange offers they received",
      },
    },
    // Kod 2. dönemde başlıyor: burada şimdiye kadar gerçekten kullanılan araçlar var
    tech: ['Figma', 'UML', 'draw.io', 'Jira'],
    links: { github: 'https://github.com/pinarkarakoyun/ReCampus' },
  },
  {
    id: 'capstone-report-auditor',
    title: 'Capstone Report Auditor',
    status: 'done',
    tags: ['school'],
    context: { tr: 'Claude Code skill’i · Açık kaynak', en: 'Claude Code skill · Open source' },
    problem: {
      tr: 'Uzun bir bitirme raporunda gereksinimler, diyagramlar, veritabanı tabloları ve testler zamanla birbiriyle çelişmeye başlıyor. Bunları elle karşılaştırmak zor; yapay zekâya “raporumu incele” demek de çoğu zaman genel yorumlar getiriyor.',
      en: 'In a long capstone report, requirements, diagrams, database tables and tests slowly start to contradict each other. Comparing them by hand is hard, and asking an AI to “review my report” often brings back only general comments.',
    },
    solution: {
      tr: 'Claude’a sabit bir inceleme süreci öğreten bir skill: raporu üniversitenin kılavuzuyla karşılaştırıyor, bölümler arası tutarlılığı, teknik içeriği ve kaynakçayı kontrol ediyor. Her bulgu raporda bir yere dayanıyor, önem derecesi alıyor ve ne yapılacağını söylüyor. Orijinal dosyaya hiç dokunmuyor; düzeltmeyi ancak istenirse bir kopya üzerinde yapıyor.',
      en: 'A skill that teaches Claude a fixed review process: it compares the report with the university’s guideline and checks consistency between sections, technical content and references. Every finding points to a place in the report, has a severity level and says what to do next. The original file is never edited; corrections are made on a copy, and only on request.',
    },
    tech: ['Claude Code', 'Agent Skills', 'Markdown'],
    links: { github: 'https://github.com/pinarkarakoyun/capstone-report-auditor' },
  },
  {
    id: '8051-led-matrix',
    title: '8051 Scrolling LED Matrix',
    status: 'done',
    tags: ['school'],
    context: { tr: 'Ders projesi · Mikroişlemciler', en: 'Course project · Microprocessors' },
    problem: {
      tr: 'Sadece 3 mikrodenetleyici pini kullanarak 32 sütunluk bir LED ekranda kayan yazı göstermek ve bunu butonlarla kontrol etmek.',
      en: 'Show scrolling text on a 32-column LED display using only 3 microcontroller pins, and control it with buttons.',
    },
    solution: {
      tr: 'AT89C51 (8051) üzerinde, zincirleme bağlı dört 74HC595 kaydırma yazmacıyla dört 8x8 LED matrisi süren bir kayan yazı panosu. Bir buton yazıyı durdurup başlatıyor, diğeri üç hız arasında geçiş yapıyor; her şey kesmelerle (interrupt) çalışıyor.',
      en: 'A scrolling message board on an AT89C51 (8051) driving four 8x8 LED matrices through four daisy-chained 74HC595 shift registers. One button pauses and resumes, the other cycles three speeds; everything runs on interrupts.',
    },
    tech: ['C', '8051', 'Keil uVision', 'Proteus', 'Interrupts'],
    links: { github: 'https://github.com/pinarkarakoyun/8051-scrolling-led-matrix' },
  },
  {
    id: 'java-oop-projects',
    title: 'Java OOP Projects',
    status: 'done',
    tags: ['school'],
    context: { tr: 'Ders projeleri · Nesne yönelimli programlama', en: 'Coursework · Object-oriented programming' },
    problem: {
      tr: 'Nesne yönelimli programlamanın temel fikirlerini (kalıtım, çok biçimlilik, olay yönetimi) küçük ama çalışan programlarla pekiştirmek.',
      en: 'Practise the core ideas of object-oriented programming (inheritance, polymorphism, event handling) with small but working programs.',
    },
    solution: {
      tr: 'Üç bağımsız program: ondalık, ikilik ve onaltılık modlu, bit işlemleri yapabilen Swing arayüzlü bir programcı hesap makinesi; bilgisayara karşı konsol Tic-Tac-Toe; ve kitap, roman, dergi gibi okuma materyallerinden oluşan bir sınıf hiyerarşisi.',
      en: 'Three standalone programs: a Swing programmer calculator with decimal, binary and hexadecimal modes and bitwise operations; console Tic-Tac-Toe against the computer; and a class hierarchy of reading materials such as books, novels and magazines.',
    },
    tech: ['Java', 'Swing', 'OOP'],
    links: { github: 'https://github.com/pinarkarakoyun/java-oop-projects' },
  },
]
