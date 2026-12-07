/* =========================================================
   SİTE İÇERİĞİ — tüm metinler burada.
   Bir şeyi güncellemek için sadece bu dosyayı düzenleyin.
   Her metnin "tr" ve "en" karşılığı vardır.
   ========================================================= */

window.SITE = {
  name: "Yıldıray Öcal",
  email: "yildirayocal90@gmail.com",
  location: { tr: "Kayseri, Türkiye", en: "Kayseri, Türkiye" },
  cvFile: "assets/files/Yildiray_Ocal_CV.pdf",

  links: {
    linkedin: "https://www.linkedin.com/in/yildirayocal/",
    github: "https://github.com/yildirayocal",
    medium: "https://medium.com/@yildirayocal",
    youtube: "https://www.youtube.com/@yildiray_ocal"
  },

  ui: {
    nav: {
      about: { tr: "Hakkımda", en: "About" },
      experience: { tr: "Deneyim", en: "Experience" },
      projects: { tr: "Projeler", en: "Projects" },
      writing: { tr: "Yazılar", en: "Writing" },
      skills: { tr: "Yetkinlikler", en: "Skills" },
      contact: { tr: "İletişim", en: "Contact" }
    },
    role: { tr: "Bilgisayar Mühendisi · DevOps · Yazılım Mühendisliği YL", en: "Computer Engineer · DevOps · MSc Software Engineering" },
    tagline: {
      tr: "Linux sunuculardan Kubernetes kümelerine, yapay sinir ağlarından miselyum ilhamlı yazılım mimarilerine kadar sistemlerin nasıl büyüyüp kendini onardığıyla ilgileniyorum.",
      en: "From Linux servers to Kubernetes clusters, from neural networks to mycelium-inspired software architectures — I care about how systems grow and heal themselves."
    },
    downloadCv: { tr: "CV'yi indir", en: "Download CV" },
    getInTouch: { tr: "İletişime geç", en: "Get in touch" },
    sections: {
      about: { tr: "Hakkımda", en: "About" },
      experience: { tr: "Deneyim", en: "Experience" },
      education: { tr: "Eğitim", en: "Education" },
      projects: { tr: "Projeler", en: "Projects" },
      writing: { tr: "Yazılar", en: "Writing" },
      video: { tr: "Video", en: "Video" },
      skills: { tr: "Yetkinlikler", en: "Skills" },
      certs: { tr: "Sertifikalar", en: "Certifications" },
      community: { tr: "Topluluklar", en: "Communities" },
      contact: { tr: "İletişim", en: "Contact" }
    },
    writingIntro: {
      tr: "Medium'da DevOps, ağ güvenliği, derin öğrenme ve graf veritabanları üzerine Türkçe yazıyorum.",
      en: "I write (in Turkish) on Medium about DevOps, network security, deep learning and graph databases."
    },
    allPosts: { tr: "Tüm yazılar →", en: "All posts →" },
    videoText: {
      tr: "Teknik konuları anlattığım YouTube kanalıma göz atın.",
      en: "Check out my YouTube channel where I talk about technical topics."
    },
    videoCta: { tr: "Kanala git", en: "Visit channel" },
    languages: { tr: "Diller", en: "Languages" },
    showAllCerts: { tr: "Tümünü göster", en: "Show all" },
    showLessCerts: { tr: "Daha az göster", en: "Show less" },
    contactText: {
      tr: "Bir proje, araştırma iş birliği ya da DevOps pozisyonu için konuşmak isterseniz bana e-posta ile ulaşabilirsiniz.",
      en: "If you'd like to talk about a project, a research collaboration or a DevOps role, drop me an email."
    },
    footer: { tr: "Kendi elleriyle yayına alındı.", en: "Deployed by hand." },
    present: { tr: "Devam ediyor", en: "Present" }
  },

  about: {
    tr: [
      "İnönü Üniversitesi'nden Bilgisayar Mühendisliği lisans (2024) ve Bilgisayar Programcılığı ön lisans (2019) derecelerine sahibim. Ocak 2026'dan bu yana yine İnönü Üniversitesi'nde tezli Yazılım Mühendisliği yüksek lisansı yapıyorum; makine öğrenmesi, veri analitiği ve akıllı sistemler üzerine çalışıyorum.",
      "2023–2025 arasında Runibex Teknoloji'de DevOps Sistem Yöneticisi olarak Linux tabanlı üretim ortamları, Active Directory yönetimi, AWS üzerinde izleme/operasyon ve teknik dokümantasyon işlerinde görev aldım.",
      "Araştırma tarafında AFAD deprem verisiyle yapay sinir ağı modelleme, derin öğrenme ile diş röntgeni analizi, Neo4j ile graf modelleme ve biyolojiden ilham alan yazılım mimarileri üzerine çalıştım."
    ],
    en: [
      "I hold a B.Sc. in Computer Engineering (2024) and an Associate degree in Computer Programming (2019) from İnönü University. Since January 2026 I've been pursuing a thesis-based M.Sc. in Software Engineering there, focusing on machine learning, data analytics and intelligent systems.",
      "From 2023 to 2025 I worked as a DevOps System Administrator at Runibex Teknoloji, supporting Linux production environments, Active Directory administration, monitoring and operations on AWS, and technical documentation.",
      "On the research side I've worked on neural network modelling with AFAD earthquake data, deep-learning-based dental X-ray analysis, graph modelling with Neo4j, and bio-inspired software architectures."
    ]
  },

  stats: [
    { value: "2+", label: { tr: "yıl DevOps", en: "years DevOps" } },
    { value: "17", label: { tr: "sertifika", en: "certifications" } },
    { value: "8", label: { tr: "Medium yazısı", en: "Medium posts" } },
    { value: "6", label: { tr: "proje", en: "projects" } }
  ],

  experience: [
    {
      role: { tr: "DevOps Sistem Yöneticisi", en: "DevOps System Administrator" },
      org: "Runibex Teknoloji Yazılım Ltd. Şti.",
      date: { tr: "Eki 2023 – May 2025", en: "Oct 2023 – May 2025" },
      items: {
        tr: [
          "Kullanıcı destek talepleri, ticket süreçleri ve donanım/çevre birimi sorunlarının çözümü",
          "Active Directory, kullanıcı hesabı ve erişim yetkisi yönetimi",
          "Linux sunucu operasyonları ve günlük bakım süreçleri",
          "AWS ortamlarında temel izleme ve operasyon görevleri",
          "Teknik rapor, operasyon çıktıları ve sistem dokümantasyonu"
        ],
        en: [
          "User support requests, ticketing and hardware/peripheral issue resolution",
          "Active Directory, user account and access permission management",
          "Linux server operations and daily maintenance",
          "Basic monitoring and operations tasks on AWS",
          "Technical reports, operational outputs and system documentation"
        ]
      }
    },
    {
      role: { tr: "Bilgisayar Mühendisliği Stajyeri", en: "Computer Engineering Intern" },
      org: { tr: "Malatya Büyükşehir Belediyesi", en: "Malatya Metropolitan Municipality" },
      date: { tr: "Tem 2022 – Eyl 2022", en: "Jul 2022 – Sep 2022" },
      items: {
        tr: [
          "Web tabanlı Stajyer Takip Sistemi'nin ekip içinde geliştirilmesi",
          "Veritabanı tasarımı ve kullanıcı arayüzü geliştirme",
          "Yazılım geliştirme yaşam döngüsü (SDLC) süreçlerinde uygulamalı deneyim"
        ],
        en: [
          "Team development of a web-based Intern Tracking System",
          "Database design and user interface development",
          "Hands-on experience with SDLC processes"
        ]
      }
    },
    {
      role: { tr: "Bilgisayar Programcılığı Stajyeri", en: "Computer Programming Intern" },
      org: { tr: "TCDD — Türkiye Cumhuriyeti Devlet Demiryolları", en: "Turkish State Railways (TCDD)" },
      date: { tr: "Haz 2019 – Tem 2019", en: "Jun 2019 – Jul 2019" },
      items: {
        tr: [
          "Donanım ve ağ altyapısı çalışmalarına destek",
          "Veritabanı yönetimi ve yedekleme süreçlerini gözlemleme",
          "Teknik dokümantasyon ve envanter takibi"
        ],
        en: [
          "Supported hardware and network infrastructure work",
          "Observed database management and backup processes",
          "Technical documentation and inventory tracking"
        ]
      }
    }
  ],

  education: [
    {
      degree: { tr: "Yazılım Mühendisliği — Tezli Yüksek Lisans", en: "Software Engineering — Thesis-based M.Sc." },
      school: { tr: "İnönü Üniversitesi, Fen Bilimleri Enstitüsü", en: "İnönü University, Graduate School of Natural and Applied Sciences" },
      date: { tr: "Oca 2026 – Devam ediyor", en: "Jan 2026 – Present" }
    },
    {
      degree: { tr: "Bilgisayar Mühendisliği — Lisans", en: "Computer Engineering — B.Sc." },
      school: { tr: "İnönü Üniversitesi, Mühendislik Fakültesi", en: "İnönü University, Faculty of Engineering" },
      date: { tr: "Ağu 2024", en: "Aug 2024" },
      note: { tr: "Bitirme: AFAD deprem verisiyle YSA modeli eğitimi", en: "Thesis: Training an ANN on AFAD earthquake data" }
    },
    {
      degree: { tr: "Bilgisayar Programcılığı — Ön Lisans", en: "Computer Programming — Associate" },
      school: { tr: "İnönü Üniversitesi, Malatya MYO", en: "İnönü University, Malatya Vocational School" },
      date: { tr: "Tem 2019", en: "Jul 2019" },
      note: { tr: "Bitirme: Otonom araç projesi", en: "Graduation project: Autonomous vehicle" }
    },
    {
      degree: { tr: "Siyaset Bilimi ve Kamu Yönetimi — Lisans (planlanan)", en: "Political Science & Public Administration — B.A. (planned)" },
      school: { tr: "Anadolu Üniversitesi, Açıköğretim Fakültesi", en: "Anadolu University, Open Education Faculty" },
      date: { tr: "Aralık 2026 (planlanan)", en: "Dec 2026 (planned)" }
    }
  ],

  projects: [
    {
      title: { tr: "Bulut Tabanlı DevOps Süreç Tasarımı", en: "Cloud-based DevOps Pipeline" },
      desc: {
        tr: "Konteyner tabanlı dağıtım süreçleri, Kubernetes üzerinde sürüm ve servis yönetimi, CI/CD otomasyonu, güvenlik taraması ve izleme/gözlemlenebilirlik altyapısı.",
        en: "Container-based delivery, release and service management on Kubernetes, CI/CD automation with security scanning, and a monitoring/observability stack."
      },
      tags: ["Kubernetes", "Docker", "Jenkins", "Prometheus"],
      kind: "devops"
    },
    {
      title: { tr: "AFAD Deprem Verisiyle YSA", en: "ANN on AFAD Earthquake Data" },
      desc: {
        tr: "Gerçek AFAD deprem verisinin ön işlenmesi, eğitim veri setinin oluşturulması ve farklı YSA mimarileri ile hiperparametrelerin karşılaştırmalı analizi.",
        en: "Preprocessing real AFAD earthquake data, building the training set and comparing ANN architectures and hyperparameter settings."
      },
      tags: ["Python", "Pandas", "scikit-learn"],
      kind: "ml"
    },
    {
      title: { tr: "Diş Röntgeni Görüntü Analizi", en: "Dental X-ray Image Analysis" },
      desc: {
        tr: "Derin öğrenme ile diş röntgenlerinin otomatik analizi; CNN mimarisiyle sınıflandırma ve segmentasyon.",
        en: "Automated analysis of dental X-rays with deep learning; classification and segmentation using a CNN."
      },
      tags: ["TensorFlow", "PyTorch", "OpenCV"],
      kind: "ml"
    },
    {
      title: { tr: "Graf Tabanlı Veri Modelleme", en: "Graph-based Data Modelling" },
      desc: {
        tr: "İlişkisel verinin graf yapısında modellenmesi ve Cypher ile karmaşık ilişki analizleri; Neo4j GDS ile dolandırıcılık tespiti.",
        en: "Modelling relational data as a graph and running complex relationship analysis with Cypher; fraud detection with Neo4j GDS."
      },
      tags: ["Neo4j", "Cypher", "Python"],
      kind: "data"
    },
    {
      title: { tr: "Stajyer Takip Sistemi", en: "Intern Tracking System" },
      desc: {
        tr: "Kurumların stajyer kayıtlarını düzenli ve güvenli yönetmesi için web uygulaması: arayüz, veritabanı tasarımı ve temel CRUD işlemleri.",
        en: "A web app for institutions to manage intern records securely: UI, database design and core CRUD operations."
      },
      tags: ["ASP.NET MVC", "C#", "PostgreSQL"],
      kind: "web"
    },
    {
      title: { tr: "Otonom Araç", en: "Autonomous Vehicle" },
      desc: {
        tr: "Arduino tabanlı araçta sensör verisiyle duvar ve park yeri tespiti, gerçek zamanlı veri işleme ve temel kontrol algoritmaları.",
        en: "Wall and parking-space detection from sensor data on an Arduino vehicle, with real-time processing and basic control algorithms."
      },
      tags: ["Arduino", "C/C++"],
      kind: "embedded"
    }
  ],


  posts: [
    { title: "Sniffing Yöntem ve Uygulamaları: Wireshark, tcpdump, MAC Flooding ve ARP Zehirlenmesi", date: "2026-12-04", topic: "Security", url: "https://medium.com/@yildirayocal/sniffing-y%C3%B6ntem-ve-uygulamalar%C4%B1-wireshark-tcpdump-mac-flooding-ve-arp-zehirlenmesi-a5699543114a" },
    { title: "Derin Öğrenme Hesaplamaları: Katmanlardan GPU'ya Bir Yolculuk", date: "2026-07-20", topic: "Deep Learning", url: "https://medium.com/@yildirayocal/derin-%C3%B6%C4%9Frenme-hesaplamalar%C4%B1-katmanlardan-gpuya-bir-yolculuk-8a3e618292b8" },
    { title: "Graf Veritabanı Tabanlı Finansal Dolandırıcılık Tespiti: Neo4j ve Graph Data Science ile Çok Katmanlı Bir Yaklaşım", date: "2026-05-23", topic: "Graph", url: "https://medium.com/@yildirayocal/graf-veritaban%C4%B1-tabanl%C4%B1-finansal-doland%C4%B1r%C4%B1c%C4%B1l%C4%B1k-tespiti-neo4j-ve-graph-data-science-k%C3%BCt%C3%BCphanesi-ad91fc102f93" },
    { title: "Terraform Nedir?", date: "2023-09-19", topic: "IaC", url: "https://medium.com/@yildirayocal/terraform-nedir-e6aad3657e17" },
    { title: "Prometheus Nedir?", date: "2023-05-01", topic: "Monitoring", url: "https://medium.com/@yildirayocal/prometheus-nedir-faa6fe77fca4" },
    { title: "Docker Nedir?", date: "2023-01-15", topic: "Containers", url: "https://medium.com/@yildirayocal/docker-nedi%CC%87r-4f694b1cef6" },
    { title: "Dairesel Çift Yönlü Bağlı Liste", date: "2022-11-29", topic: "Data Structures", url: "https://medium.com/@yildirayocal/dai%CC%87resel-%C3%A7i%CC%87ft-y%C3%B6nl%C3%BC-ba%C4%9Fli-li%CC%87ste-65a8c07ee78b" },
    { title: "Linux Nedir?", date: "2022-10-16", topic: "Linux", url: "https://medium.com/@yildirayocal/linux-nedir-8de24f69b3b6" }
  ],

  skills: [
    { group: { tr: "Sistem & DevOps", en: "Systems & DevOps" }, items: ["Linux", "AWS", "Docker", "Kubernetes", "Jenkins", "Terraform", "Ansible", "Prometheus", "Bash"] },
    { group: { tr: "Veritabanları", en: "Databases" }, items: ["PostgreSQL", "SQL", "Neo4j", "Cypher"] },
    { group: { tr: "Programlama", en: "Programming" }, items: ["Python", "Java", "C#", "C/C++", "ASP.NET MVC"] },
    { group: { tr: "Makine Öğrenmesi", en: "Machine Learning" }, items: ["TensorFlow", "PyTorch", "scikit-learn", "OpenCV", "Pandas", "NumPy"] }
  ],

  spoken: [
    { lang: { tr: "Türkçe", en: "Turkish" }, level: { tr: "Ana dil", en: "Native" }, pct: 100 },
    { lang: { tr: "İngilizce", en: "English" }, level: "B2", pct: 70 },
    { lang: { tr: "Almanca", en: "German" }, level: "B1", pct: 50 }
  ],

  certs: [
    { name: "Neo4j Certified Professional", by: "Neo4j", date: "2026-04", highlight: true },
    { name: "Neo4j Graph Data Science Certification", by: "Neo4j", date: "2026-04", highlight: true },
    { name: "HashiCorp Certified: Terraform Associate", by: "Udemy", date: "2026-03", highlight: true },
    { name: "Advanced Project Management", by: "BTK Akademi", date: "2026-04", highlight: true },
    { name: "Agile Project Management", by: "BTK Akademi", date: "2026-04", highlight: true },
    { name: "Prometheus — Monitoring & Alerting", by: "Udemy", date: "2026-03", highlight: true },
    { name: "Jenkins, From Zero To Hero", by: "Udemy", date: "2026-03" },
    { name: "English Level B2", by: "BTK Akademi", date: "2026-04" },
    { name: "Data Analytics Essentials", by: "Cisco", date: "2023-09" },
    { name: "Introduction to Data Science", by: "Cisco", date: "2023-09" },
    { name: "Introduction to Cybersecurity", by: "Cisco", date: "2022-12" },
    { name: "Docker & Kubernetes: The Practical Guide", by: "Udemy", date: "2022-10" },
    { name: "AWS Cloud Practitioner & Solutions Architect", by: "Udemy", date: "2022-10" },
    { name: "The Git & GitHub Bootcamp", by: "Udemy", date: "2022-09" },
    { name: "Bash Mastery", by: "Udemy", date: "2022-08" },
    { name: "Complete Linux Training Course", by: "Udemy", date: "2022-08" },
    { name: "PCAP — Programming Essentials in Python", by: "Cisco", date: "2022-01" }
  ],

  community: [
    { name: "IEEE", detail: { tr: "Lisansüstü Öğrenci Üyesi · Computer Society · Young Professionals · SIGHT ve 5 teknik topluluk", en: "Graduate Student Member · Computer Society · Young Professionals · SIGHT and 5 technical communities" } },
    { name: { tr: "Linux Kullanıcıları Derneği", en: "Linux Users Association" }, detail: { tr: "Gönüllü", en: "Volunteer" } },
    { name: { tr: "Atatürkçü Düşünce Topluluğu", en: "Atatürk Thought Society" }, detail: { tr: "Yönetim Kurulu Üyesi (2022–2023)", en: "Board Member (2022–2023)" } },
    { name: { tr: "Yapay Zekâ Topluluğu · Developer Students", en: "AI Society · Developer Students" }, detail: { tr: "Üye (2022–2023)", en: "Member (2022–2023)" } }
  ]
};
