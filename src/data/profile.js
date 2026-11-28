// Kişisel bilgiler. Metinler { tr, en } şeklinde iki dilde tutulur.
// Telefon ve referans bilgileri bilerek burada yok: herkese açık bir sitede gösterilmiyor.

export const profile = {
  name: 'Pınar Karakoyun',
  title: {
    tr: 'Bilgisayar Mühendisliği Öğrencisi',
    en: 'Computer Engineering Student',
  },
  tagline: {
    tr: 'Gerçek hayattaki problemlere yazılımla çözüm üretiyorum.',
    en: 'I build software that solves real-life problems.',
  },
  about: {
    tr: [
      'Antalya Bilim Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisiyim. Projelerimin çoğu çevremde gördüğüm bir sorundan doğuyor.',
      'Stajlarımda kurumsal uygulamalar, chatbot geliştirme, iş süreçleri analizi ve süreç otomasyonu (RPA, SAP) ve kalite yönetimi yazılımları üzerine çalıştım. Teknik bilgimi gerçek iş süreçleriyle birleştirmeyi seviyorum.',
      'Odak alanım web ve mobil geliştirme; yapay zekânın pratik kullanımlarına da giderek daha çok ilgi duyuyorum. Gerçek iş ihtiyaçlarını güvenilir ve kullanıcı dostu ürünlere dönüştürmeyi hedefliyor, her projede kendimi bir adım daha geliştiriyorum.',
    ],
    en: [
      "I'm a senior Computer Engineering student at Antalya Bilim University. Most of my projects start with a problem I notice around me.",
      "During my internships I worked on enterprise applications, chatbot development, business process analysis and process automation (RPA, SAP) and quality management software. I enjoy connecting technical skills with real business processes.",
      'My focus is full-stack web and mobile development, with a growing interest in practical AI applications. I aim to turn real business needs into reliable, user-friendly products, and I keep improving with every project I ship.',
    ],
  },
  location: { tr: 'Antalya, Türkiye', en: 'Antalya, Türkiye' },
  // Hakkımda bölümündeki karakter kartı. icon: PixelIcon'daki ikon adı
  facts: [
    { icon: 'pin', label: { tr: 'Konum', en: 'Location' }, value: { tr: 'Antalya, Türkiye', en: 'Antalya, Türkiye' } },
    { icon: 'cap', label: { tr: 'Okul', en: 'School' }, value: { tr: 'Antalya Bilim Üniversitesi', en: 'Antalya Bilim University' } },
    { icon: 'star', label: { tr: 'Seviye', en: 'Level' }, value: { tr: '4. sınıf', en: 'Senior (4th year)' } },
    { icon: 'sword', label: { tr: 'Şu an', en: 'Current quest' }, value: { tr: 'Yeni fırsatlara açık', en: 'Open to opportunities' } },
  ],
  links: {
    email: 'pinarkarakoyun7@hotmail.com',
    github: 'https://github.com/pinarkarakoyun',
    linkedin: 'https://www.linkedin.com/in/pinar-karakoyun',
  },
}
