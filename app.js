const LANGS_ORDER = ["tr", "en", "fr", "es", "it", "ru", "ko", "ar"];
const I18N = {
  tr: {
    "ux.home.documentTitle": "Quantro · Kuantum ve astrofizik laboratuvarı",
    "ux.home.eyebrow": "Ücretsiz web laboratuvarı · MIT açık kaynak",
    "ux.home.titleA": "Kuantumu tarayıcında dene.",
    "ux.home.titleB": "İlk deneyini şimdi yap.",
    "ux.home.desc":
      "13 kuantum ve astrofizik modülü. Tarayıcıda simülasyonları keşfet; yöntem ve sonuçları incele. Canlı rastgelelik erişimi kaynağa bağlıdır.",
    "ux.home.firstCta": "İlk deneyini yap →",
    "ux.home.teacherCta": "Öğretmen kaynakları",
    "ux.home.devCta": "Geliştirici ve SDK",
    "ux.home.modulesCta": "13 modülü keşfet",
    "ux.workspace.kicker": "QUANTRO EKOSİSTEMİ",
    "ux.workspace.title": "Kendi çalışma alanını seç.",
    "ux.workspace.desc":
      "Tek bir bilim platformu. Keşfetmek, öğretmek veya geliştirmek için üç ayrı yol.",
    "ux.workspace.labTag": "DENEY VE SİMÜLASYON",
    "ux.workspace.labTitle": "Bilimi keşfet",
    "ux.workspace.labDesc":
      "Kuantum ve astrofizik modellerini tarayıcında incele. 13 etkileşimli araç, tek laboratuvar.",
    "ux.workspace.eduTag": "EĞİTİM VE ÖĞRETİM",
    "ux.workspace.eduTitle": "Sınıfında bilim",
    "ux.workspace.eduDesc":
      "Ders kaynaklarını, eğitim araçlarını ve sınıf çalışma alanını tek noktadan keşfet.",
    "ux.workspace.classroom": "Sınıf paneli →",
    "ux.workspace.devTag": "AÇIK KAYNAK GELİŞTİRME",
    "ux.workspace.devTitle": "Quantro ile geliştir",
    "ux.workspace.devDesc":
      "Dokümantasyonu, Python ve JavaScript SDK kaynaklarını, örnekleri ve açık kodu incele.",
    "ux.workspace.github": "GitHub kaynak kodu ↗",
    "ux.nav.classroom": "Sınıf",
    "ux.nav.enterprise": "Kurumsal",
    "ux.nav.docs": "Dokümanlar",
    "ux.locale.partial":
      "Dil kapsamı: TR/EN ana gezinme ve başlıklar; bazı araçlar, teknik terimler ve içerikler farklı dilde kalabilir.",
    "ux.about.documentTitle": "Quantro · Hakkımızda",
    "ux.about.titleA": "Bilimi",
    "ux.about.titleB": "deneyimle.",
    "ux.about.desc":
      "Quantro, kuantum ve astrofizik öğrenme araçları geliştiren bağımsız bir projedir. Tarayıcı simülasyonları, açık kaynak kod ve yöntem açıklamalarıyla deneyleri incelemeyi amaçlar.",
    "ux.about.vision":
      "Hedefimiz, bilimsel modelleri anlaşılır, deneylenebilir ve tekrar incelenebilir araçlara dönüştürmek. Simülasyonlar eğitim ve prototipleme içindir; fiziksel deney veya akademik doğrulama yerine geçmez.",
    "ux.about.bio":
      "Kuantum ve astrofizik eğitim araçları, açık kaynak geliştirme ve bilim iletişimi üzerine çalışan bağımsız bir proje.",
    "ux.about.philosophy": "Her sonuç bir model, girdi ve sınırlılıkla birlikte okunmalıdır.",
    "ux.crumb.home": "Ana Sayfa",
    "ux.footer.founder": "Kurucu",
    "ux.footer.copy": "© Quantro AR-GE Merkezi",
    "ux.ach.documentTitle": "Quantro · Ürün kanıtları",
    "ux.ach.title": "Ürün kanıtları",
    "ux.ach.desc": "Ürün özellikleri, teknik kayıtlar ve kapsam sınırları.",
    "ux.ach.card1": "MIT lisanslı kuantum ve astrofizik araçları; kaynak kodu inceleyin.",
    "ux.ach.card1link": "Kaynak kodu ↗",
    "ux.ach.card2":
      "Rastgelelik aracı; canlı kaynak erişime bağlıdır, yazılım yedeği ayrı etiketlenmelidir.",
    "ux.ach.card2link": "Yöntem ve kapsam →",
    "ux.ach.card3":
      "Sekiz dil için sözlük dosyaları bulunur. Anahtar kapsamı, tüm ekran ve içeriklerin eksiksiz çevrildiği anlamına gelmez.",
    "ux.ach.card3link": "Dil dosyaları ↗",
    "ux.ach.foot":
      "Bu sayfa ürün özelliklerini açıklar; ödül, kurumsal onay veya doğrulanmış fiziksel performans iddiası değildir.",
    "ux.docs.documentTitle": "Quantro · JavaScript API dokümanları",
    "ux.docs.locale":
      "Bu başvuru belgesi JavaScript API için İngilizcedir. Türkçe gezinme seçimi teknik belge dilini değiştirmez.",
    "ux.docs.lbl": "JavaScript API belgesi",
    "qc.title": "Çerez Tercihleri",
    "qc.body":
      "Gizliliğinize saygı duyuyoruz. Ziyaret istatistikleri için Google Analytics çerezleri (izleme amaçlı) kullanılabilir; bunlar için onayınızı istiyoruz. Onay verdiğinizde yalnızca izleme çerezleri yüklenir.",
    "qc.accept": "Kabul Et",
    "qc.reject": "Reddet",
    "qc.info": "Ayrıntılar",
    skip: "İçeriğe Geç",
    "nav.about": "Hakkımızda",
    "nav.science": "Sözlük",
    "nav.docs": "Docs",
    "nav.research": "Araştırma",
    "nav.method": "Metodoloji",
    "nav.blog": "Blog",
    "nav.vision": "Vizyon",
    "nav.lab": "Lab ⚗",
    "nav.grid": "GRID",
    "nav.sim": "Simülasyon",
    "nav.contact": "İletişim",
    "nav.achievements": "Ürün kanıtları",
    "hero.eyebrow": "Quantro · Kuantum &amp; Astrofizik ARGE · Est. 2025",
    "hero.h1a": "Evrenin",
    "hero.h1b": "Dokusu",
    "hero.h1c": "Titreşiyor",
    "hero.desc":
      "Kuantum alanlarının simetri kırılmasından galaktik ölçek yapılarına kadar — evrenin en derin katmanlarını araştırıyoruz.",
    "hero.b1": "Araştırma Alanları",
    "hero.b2": "Metodoloji",
    "hero.scroll": "Kaydır",
    "m.planck": "Planck Uzunluğu · m",
    "m.age": "Kozmik Yaş",
    "m.heis": "Heisenberg Sınırı",
    "m.higgs": "Higgs Bozon Kütlesi",
    "e.label": "Keşfet",
    "e.h2a": "Nereden",
    "e.h2b": "Başlamalı?",
    "e.r.t": "Araştırma Alanları",
    "e.r.d":
      "Altı temel disiplin: kuantum mekaniği, genel görelilik, Higgs alanı, kozmoloji, karanlık madde ve kuantum termodinamik.",
    "e.s.t": "Canlı Simülasyon",
    "e.s.d":
      "Dalga fonksiyonunun titreşimini, olasılık yoğunluğunu ve faz faktörünü gerçek zamanlı izleyin.",
    "e.h.t": "Hakkımızda",
    "e.h.d": "Bağımsız bir ARGE merkezinin misyonu, vizyonu ve kurucu felsefesi.",
    "e.go": "Keşfet →",
    "a.label": "Hakkımızda",
    "a.h2a": "Bağımsız",
    "a.h2b": "Bilim Üssü",
    "a.desc":
      "Quantro; kuantum mekaniği ve astrofizik alanlarında bağımsız, derinlemesine araştırma yürüten bir ARGE merkezidir. Planck ölçeğinden kozmolojik ufka uzanan geniş bir spektrumda çalışmalar yürütülür.",
    "a.p1t": "Kuantum Araştırması",
    "a.p1d":
      "Dalga fonksiyonları, kuantum dolanıklığı ve ölçüm problemleri üzerine teorik çalışmalar.",
    "a.p2t": "Astrofizik Modelleme",
    "a.p2d": "Kozmik yapıların oluşumu, karanlık madde ve büyük ölçekli evren modelleri.",
    "a.p3t": "Teori &amp; Analiz",
    "a.p3d": "Matematiksel fizik temelli yaklaşımlarla özgün teorik çerçeveler geliştirme.",
    "d.label": "Araştırma Alanları",
    "d.h2a": "Altı Temel",
    "d.h2b": "Disiplin",
    "d.sub":
      "Kuantumdan kozmosa uzanan altı araştırma alanında özgün teorik çalışmalar ve modelleme.",
    "d.qm.t": "Kuantum Mekaniği",
    "d.qm.d": "Dalga-parçacık dualitesi, tünel etkisi ve kuantum ölçüm teorisi.",
    "d.t.sup": "Süperpozisyon",
    "d.t.ent": "Dolanıklık",
    "d.gr.t": "Genel Görelilik",
    "d.gr.d": "Uzay-zaman eğriliği, kara delik fiziği ve gravitasyonel dalgalar.",
    "d.t.st": "Uzay-Zaman",
    "d.t.gw": "GW Fiziği",
    "d.t.bh": "Kara Delikler",
    "d.higgs.t": "Higgs Alanı",
    "d.higgs.d": "Simetri kırılması, kütle kazanım mekanizması ve skaler alan dinamikleri.",
    "d.t.sb": "Simetri Kırılması",
    "d.t.vac": "Vakum",
    "d.t.sc": "Skaler Alan",
    "d.cosmo.t": "Kozmoloji",
    "d.cosmo.d": "Büyük patlama, CMB ve evrenin büyük ölçekli yapısının modellenmesi.",
    "d.t.inf": "Enflasyon",
    "d.t.de": "Karanlık Enerji",
    "d.dm.t": "Karanlık Madde",
    "d.dm.d": "Galaktik rotasyon eğrileri, WIMP adayları ve halo modelleri.",
    "d.t.ax": "Aksiyon",
    "d.qtd.t": "Kuantum Termodinamik",
    "d.qtd.d": "Von Neumann entropisi, bilgi teorisi ve kuantum sınırındaki ısıl süreçler.",
    "d.t.entr": "Entropi",
    "d.t.inf2": "Bilgi",
    "v.label": "Canlı Simülasyon",
    "v.h2a": "Dalga Fonksiyonu",
    "v.h2b": "Görselleştirici",
    "v.wf": "Dalga Fonksiyonu",
    "v.prob": "Olasılık Yoğunluğu",
    "v.energy": "Kuantum Enerjisi",
    "v.phase": "Faz Faktörü",
    "m.label": "Metodoloji",
    "m.h2a": "Araştırma",
    "m.h2b": "Süreci",
    "m1.t": "Problemin Tanımlanması",
    "m1.d":
      "Her araştırma döngüsü, fiziksel bir gözlem anomalisi veya teorik tutarsızlığın kesin biçimde formüle edilmesiyle başlar.",
    "m2.t": "Matematiksel Çerçeveleme",
    "m2.d":
      "Problem, diferansiyel denklemler, topoloji veya operatör cebiri içinde yeniden ifade edilir.",
    "m3.t": "Analitik &amp; Nümerik Analiz",
    "m3.d":
      "Kapalı form çözümler aranır; analitik yaklaşım yetersiz kaldığında nümerik simülasyon devreye girer.",
    "m4.t": "Sonuçların Sentezi",
    "m4.d":
      "Bulgular mevcut literatürle karşılaştırılır, tutarsızlıklar irdelenir ve özgün katkı netleştirilir.",
    "m.panel": "§ Temel Denklemler",
    "m.eq.sch": "— Schrödinger Denklemi",
    "m.eq.ein": "— Einstein Alan Denklemi",
    "m.eq.heis": "— Heisenberg Belirsizlik",
    "m.eq.higgs": "— Higgs Potansiyeli (Meksika Şapkası)",
    "m.eq.vn": "— Von Neumann Entropisi",
    "m.note":
      '"Tanrı zar atmaz" — ancak kuantum mekaniği aksini göstermektedir. Belirsizlik, fiziksel gerçekliğin özündedir.',
    "hg.label": "Higgs Fiziği",
    "hg.h2a": "Meksika Şapkası",
    "hg.h2b": "Potansiyeli",
    "hg.desc":
      "Higgs alanının V(φ) = −μ²φ² + λφ⁴ potansiyeli, evrenin simetri kırılmasının matematiksel kalbidir. Gerçek vakum, φ = 0 noktası değil, ±v noktalarında yatar — bu kırılma tüm kütlelere kaynak olur.",
    "hg.q1": '"İbni Rüşd\'ün dediği gibi: Bilgi, gözlemle başlar ve akılla olgunlaşır."',
    "hg.qc": "— Quantro Araştırma Felsefesi",
    "f.role": "Kurucu · Baş Araştırmacı",
    "f.bio":
      "Kuantum mekaniği ve astrofizik kesişiminde özgün teorik araştırmalar yürüten bağımsız bir ARGE merkezi. Evrenin temel yapısını anlamaya adanmış çalışmalar.",
    "f.d1": "Kuantum Mekaniği",
    "f.d2": "Astrofizik &amp; Kozmoloji",
    "f.d3": "Higgs Fiziği",
    "f.d4": "Matematiksel Fizik",
    "f.label": "Vizyon",
    "f.h2a": "Sınırları",
    "f.h2b": "Zorlayan",
    "f.h2c": "Araştırma",
    "f.desc":
      "Quantro, kurumsal kısıtlamalardan bağımsız biçimde en temel fizik sorularına odaklanmak amacıyla kuruldu. Büyük laboratuvarların görmezden geldiği teorik açıkları kapatmak, özgün matematiksel çerçeveler geliştirmek ve evren hakkındaki anlayışımızı ilerletmek temel misyonumuzdur.",
    "f.q1":
      '"İbni Haldun\'un dediği gibi: Geleceği inşa etmek isteyenler, önce vizyonlarını netleştirmelidir."',
    "f.qc": "— Quantro Araştırma Felsefesi",
    "b.label": "Araştırma Blogu",
    "b.h2a": "Son",
    "b.h2b": "Yazılar",
    "b.loading": "Yazılar yükleniyor...",
    "b.desc": "Kuantum mekaniği, astrofizik ve araştırma notlarına dair yazılar.",
    "b.btn": "✎ Blog'a Git →",
    "b.back": "← Tüm Yazılar",
    "b.failed": "Yazılar yüklenemedi.",
    "b.none": "Henüz yazı yok.",
    "b.min": "dk",
    "b.read": "dakika okuma",
    "b.like": "Beğen",
    "b.comments": "Yorumlar",
    "b.commentForm": "Yorum Yap",
    "b.name": "Adınız *",
    "b.email": "E-posta (isteğe bağlı)",
    "b.commentPh": "Yorumunuz... *",
    "b.send": "Gönder",
    "b.noComments": "Henüz yorum yok. İlk yorumu sen yap!",
    "b.loadingC": "Yorumlar yükleniyor...",
    "b.failedC": "Yorumlar yüklenemedi.",
    "b.okC": "✓ Yorumunuz alındı, onay sonrası yayınlanacak.",
    "b.errC": "Yorum gönderilemedi. Lütfen tekrar deneyin.",
    "b.rateC": "Çok hızlı! 15 dakika sonra tekrar deneyin.",
    "b.errName": "Adınızı ve en az 3 karakterlik bir yorum girin.",
    "b.reply": "Yanıtla",
    "ach.label": "Başarılar",
    "ach.h2a": "Türkiye'de",
    "ach.h2b": "İlklerimiz",
    "ach.proof.h": "İddiaların dayandığı olgular doğrulanıyor",
    "ach.proof.sub":
      "Aşağıdakiler her gece otomatik yeniden doğrulanır. Not: 'ilk' önceliğini hiçbir kurum resmen tescil etmez — buradaki kanıtlar iddianın dayandığı olguları doğrular, önceliği değil.",
    "ach.proof.stamp": "{d}/{t} iddia kanıtlı",
    "ach.proof.load": "Kanıtlar yükleniyor…",
    "ach.proof.fail": "Kanıt listesi yüklenemedi.",
    "ach.1": "İlk Türkçe, açık kaynak (MIT) lisanslı çok araçlı kuantum + astrofizik araç seti.",
    "ach.2":
      "İlk Türkçe canlı kuantum rastgelelik motoru — ANU'nun fiziksel kuantum kaynağına bağlanır.",
    "ach.3": "İlk 8 dilli kuantum araç seti ve blog (TR / EN / FR / ES / IT / RU / KO / AR).",
    "lc.badge": "Açık Kaynak (MIT) Kuantum Araç Seti · 13 Araç",
    "lc.h2a": "Quantro Lab'ı",
    "lc.h2b": "Deneyin",
    "lc.desc":
      "Kuantum Rastgelelik Motoru, Devre Simülatörü, Evren Yaşı Hesaplayıcı ve daha fazlası.",
    "lc.btn": "⚗ Lab'a Git →",
    "c.label": "İletişim",
    "c.h2a": "Birlikte",
    "c.h2b": "Keşfedelim",
    "c.sub":
      "Araştırma iş birlikleri, teorik tartışmalar veya evrenin yapısı üzerine konuşmak için ulaşın.",
    "c.name": "Adınız",
    "c.email": "E-posta Adresiniz",
    "c.msg": "Mesajınız...",
    "c.submit": "Mesaj Gönder",
    "c.fill": "Lütfen tüm alanları doldurun.",
    "c.sending": "Gönderiliyor...",
    "c.ok": "Mesajınız iletildi. Teşekkürler.",
    "c.err": "Bir hata oluştu. Lütfen tekrar deneyin.",
    "c.net": "Bağlantı hatası. Lütfen tekrar deneyin.",
    "cg.center": "Merkez",
    "cg.center.val": "Kayseri / Türkiye",
    "cg.activity": "Faaliyet",
    "cg.activity.val": "ARGE",
    "cg.insta": "Instagram",
    "ft.copy": "© 2025 Quantro ARGE Merkezi",
    "ft.bug": "Hata bildir / Fikir öner →",
  },
  en: {
    "ux.home.documentTitle": "Quantro · Quantum and astrophysics lab",
    "ux.home.eyebrow": "Free web laboratory · MIT open source",
    "ux.home.titleA": "Try quantum in your browser.",
    "ux.home.titleB": "Run your first experiment.",
    "ux.home.desc":
      "13 quantum and astrophysics modules. Explore browser simulations and examine methods and results. Live randomness depends on source availability.",
    "ux.home.firstCta": "Run your first experiment →",
    "ux.home.teacherCta": "Teacher resources",
    "ux.home.devCta": "Developer and SDK",
    "ux.home.modulesCta": "Explore 13 modules",
    "ux.workspace.kicker": "QUANTRO ECOSYSTEM",
    "ux.workspace.title": "Choose your workspace.",
    "ux.workspace.desc": "One science platform. Three ways to explore, teach or build.",
    "ux.workspace.labTag": "EXPERIMENTS AND SIMULATION",
    "ux.workspace.labTitle": "Explore science",
    "ux.workspace.labDesc":
      "Explore quantum and astrophysics models in your browser. 13 interactive tools, one laboratory.",
    "ux.workspace.eduTag": "EDUCATION AND TEACHING",
    "ux.workspace.eduTitle": "Science in your classroom",
    "ux.workspace.eduDesc":
      "Discover teaching resources, educational tools and the classroom workspace in one place.",
    "ux.workspace.classroom": "Classroom panel →",
    "ux.workspace.devTag": "OPEN SOURCE DEVELOPMENT",
    "ux.workspace.devTitle": "Build with Quantro",
    "ux.workspace.devDesc":
      "Explore documentation, Python and JavaScript SDK source, examples and open code.",
    "ux.workspace.github": "GitHub source code ↗",
    "ux.nav.classroom": "Classroom",
    "ux.nav.enterprise": "For organizations",
    "ux.nav.docs": "Documentation",
    "ux.locale.partial":
      "Language scope: TR/EN main navigation and headings; some tools, technical terms and content may remain in another language.",
    "ux.about.documentTitle": "Quantro · About",
    "ux.about.titleA": "Experience",
    "ux.about.titleB": "science.",
    "ux.about.desc":
      "Quantro is an independent project developing quantum and astrophysics learning tools. It aims to make experiments explorable through browser simulations, open-source code and method explanations.",
    "ux.about.vision":
      "Our aim is to turn scientific models into understandable, testable and inspectable learning tools. Simulations support education and prototyping; they do not replace physical experiments or academic validation.",
    "ux.about.bio":
      "An independent project focused on quantum and astrophysics education tools, open-source development and science communication.",
    "ux.about.philosophy":
      "Every result should be read together with its model, inputs and limitations.",
    "ux.crumb.home": "Home",
    "ux.footer.founder": "Founder",
    "ux.footer.copy": "© Quantro R&D Center",
    "ux.ach.documentTitle": "Quantro · Product evidence",
    "ux.ach.title": "Product evidence",
    "ux.ach.desc": "Product features, technical records and scope limits.",
    "ux.ach.card1": "MIT-licensed quantum and astrophysics tools; inspect the source code.",
    "ux.ach.card1link": "Source code ↗",
    "ux.ach.card2":
      "Randomness tool; live source depends on availability, and software fallback should be separately labelled.",
    "ux.ach.card2link": "Method and scope →",
    "ux.ach.card3":
      "Dictionary files exist for eight languages. Key coverage does not demonstrate complete translation of all screens and content.",
    "ux.ach.card3link": "Language files ↗",
    "ux.ach.foot":
      "This page describes product features; it makes no claim of an award, institutional endorsement or verified physical performance.",
    "ux.docs.documentTitle": "Quantro · JavaScript API documentation",
    "ux.docs.locale":
      "This JavaScript API reference is in English. Changing the navigation language does not translate the technical document.",
    "ux.docs.lbl": "JavaScript API reference",
    "qc.title": "Cookie Preferences",
    "qc.body":
      "We respect your privacy. Google Analytics cookies (tracking) may be used for visit statistics; we ask for your consent. When you consent, only tracking cookies are loaded.",
    "qc.accept": "Accept",
    "qc.reject": "Reject",
    "qc.info": "Details",
    skip: "Skip to Content",
    "nav.about": "About Us",
    "nav.science": "Glossary",
    "nav.docs": "Docs",
    "nav.research": "Research",
    "nav.method": "Methodology",
    "nav.blog": "Blog",
    "nav.vision": "Vision",
    "nav.lab": "Lab ⚗",
    "nav.grid": "GRID",
    "nav.sim": "Simulation",
    "nav.contact": "Contact",
    "nav.achievements": "Product evidence",
    "hero.eyebrow": "Quantro · Quantum &amp; Astrophysics R&amp;D · Est. 2025",
    "hero.h1a": "The Fabric",
    "hero.h1b": "of the",
    "hero.h1c": "Cosmos Awaits",
    "hero.desc":
      "From the symmetry breaking of quantum fields to galactic-scale structures — we explore the deepest layers of the universe.",
    "hero.b1": "Research Areas",
    "hero.b2": "Methodology",
    "hero.scroll": "Scroll",
    "m.planck": "Planck Length · m",
    "m.age": "Cosmic Age",
    "m.heis": "Heisenberg Limit",
    "m.higgs": "Higgs Boson Mass",
    "e.label": "Explore",
    "e.h2a": "Where to",
    "e.h2b": "Begin?",
    "e.r.t": "Research Areas",
    "e.r.d":
      "Six core disciplines: quantum mechanics, general relativity, Higgs field, cosmology, dark matter and quantum thermodynamics.",
    "e.s.t": "Live Simulation",
    "e.s.d":
      "Watch the wave function oscillate — probability density and phase factor in real time.",
    "e.h.t": "About Us",
    "e.h.d": "The mission, vision and founding philosophy of an independent R&D center.",
    "e.go": "Explore →",
    "a.label": "About Us",
    "a.h2a": "Independent",
    "a.h2b": "Research Hub",
    "a.desc":
      "Quantro is an independent R&amp;D center conducting deep research in quantum mechanics and astrophysics. Work spans a broad spectrum from the Planck scale to the cosmological horizon.",
    "a.p1t": "Quantum Research",
    "a.p1d":
      "Theoretical studies on wave functions, quantum entanglement and measurement problems.",
    "a.p2t": "Astrophysical Modeling",
    "a.p2d": "Formation of cosmic structures, dark matter and large-scale universe models.",
    "a.p3t": "Theory &amp; Analysis",
    "a.p3d": "Developing original theoretical frameworks based on mathematical physics.",
    "d.label": "Research Areas",
    "d.h2a": "Six Core",
    "d.h2b": "Disciplines",
    "d.sub":
      "Original theoretical work and modeling across six research areas spanning from quantum to cosmos.",
    "d.qm.t": "Quantum Mechanics",
    "d.qm.d": "Wave-particle duality, tunneling effect and quantum measurement theory.",
    "d.t.sup": "Superposition",
    "d.t.ent": "Entanglement",
    "d.gr.t": "General Relativity",
    "d.gr.d": "Spacetime curvature, black hole physics and gravitational waves.",
    "d.t.st": "Spacetime",
    "d.t.gw": "GW Physics",
    "d.t.bh": "Black Holes",
    "d.higgs.t": "Higgs Field",
    "d.higgs.d": "Symmetry breaking, mass generation mechanism and scalar field dynamics.",
    "d.t.sb": "Symmetry Breaking",
    "d.t.vac": "Vacuum",
    "d.t.sc": "Scalar Field",
    "d.cosmo.t": "Cosmology",
    "d.cosmo.d": "Big Bang, CMB and modeling of the large-scale structure of the universe.",
    "d.t.inf": "Inflation",
    "d.t.de": "Dark Energy",
    "d.dm.t": "Dark Matter",
    "d.dm.d": "Galactic rotation curves, WIMP candidates and halo models.",
    "d.t.ax": "Axion",
    "d.qtd.t": "Quantum Thermodynamics",
    "d.qtd.d":
      "Von Neumann entropy, information theory and thermal processes at the quantum limit.",
    "d.t.entr": "Entropy",
    "d.t.inf2": "Information",
    "v.label": "Live Simulation",
    "v.h2a": "Wave Function",
    "v.h2b": "Visualizer",
    "v.wf": "Wave Function",
    "v.prob": "Probability Density",
    "v.energy": "Quantum Energy",
    "v.phase": "Phase Factor",
    "m.label": "Methodology",
    "m.h2a": "Research",
    "m.h2b": "Process",
    "m1.t": "Defining the Problem",
    "m1.d":
      "Every research cycle begins with precisely formulating a physical observation anomaly or theoretical inconsistency.",
    "m2.t": "Mathematical Framing",
    "m2.d": "The problem is re-expressed in differential equations, topology or operator algebra.",
    "m3.t": "Analytic &amp; Numerical Analysis",
    "m3.d":
      "Closed-form solutions are sought; when the analytic approach falls short, numerical simulation takes over.",
    "m4.t": "Synthesis of Results",
    "m4.d":
      "Findings are compared with existing literature, inconsistencies are examined and the original contribution is clarified.",
    "m.panel": "§ Core Equations",
    "m.eq.sch": "— Schrödinger Equation",
    "m.eq.ein": "— Einstein Field Equation",
    "m.eq.heis": "— Heisenberg Uncertainty",
    "m.eq.higgs": "— Higgs Potential (Mexican Hat)",
    "m.eq.vn": "— Von Neumann Entropy",
    "m.note":
      '"God does not play dice" — yet quantum mechanics shows otherwise. Uncertainty lies at the very core of physical reality.',
    "hg.label": "Higgs Physics",
    "hg.h2a": "Mexican Hat",
    "hg.h2b": "Potential",
    "hg.desc":
      "The Higgs field's V(φ) = −μ²φ² + λφ⁴ potential is the mathematical heart of the universe's symmetry breaking. The true vacuum lies not at φ = 0 but at ±v — this breaking is the source of all mass.",
    "hg.q1": '"As Ibn Rushd said: Knowledge begins with observation and matures with reason."',
    "hg.qc": "— Quantro Research Philosophy",
    "f.role": "Founder · Principal Investigator",
    "f.bio":
      "An independent R&amp;D center conducting original theoretical research at the intersection of quantum mechanics and astrophysics. Work devoted to understanding the fundamental structure of the universe.",
    "f.d1": "Quantum Mechanics",
    "f.d2": "Astrophysics &amp; Cosmology",
    "f.d3": "Higgs Physics",
    "f.d4": "Mathematical Physics",
    "f.label": "Vision",
    "f.h2a": "Research That",
    "f.h2b": "Pushes",
    "f.h2c": "Boundaries",
    "f.desc":
      "Quantro was founded to focus on the most fundamental physics questions, free from institutional constraints. Closing the theoretical gaps that large laboratories ignore, developing original mathematical frameworks and advancing our understanding of the universe are our core mission.",
    "f.q1":
      '"As Ibn Khaldun said: Those who wish to build the future must first clarify their vision."',
    "f.qc": "— Quantro Research Philosophy",
    "b.label": "Research Blog",
    "b.h2a": "Latest",
    "b.h2b": "Posts",
    "b.loading": "Loading posts...",
    "b.desc": "Notes on quantum mechanics, astrophysics and ongoing research.",
    "b.btn": "✎ Go to Blog →",
    "b.back": "← All Posts",
    "b.failed": "Failed to load posts.",
    "b.none": "No posts yet.",
    "b.min": "min",
    "b.read": "min read",
    "b.like": "Like",
    "b.comments": "Comments",
    "b.commentForm": "Leave a Comment",
    "b.name": "Your name *",
    "b.email": "Email (optional)",
    "b.commentPh": "Your comment... *",
    "b.send": "Send",
    "b.noComments": "No comments yet. Be the first!",
    "b.loadingC": "Loading comments...",
    "b.failedC": "Failed to load comments.",
    "b.okC": "✓ Your comment has been received and will appear after approval.",
    "b.errC": "Could not send your comment. Please try again.",
    "b.rateC": "Too fast! Try again in 15 minutes.",
    "b.errName": "Please enter your name and a comment of at least 3 characters.",
    "b.reply": "Reply",
    "ach.label": "Achievements",
    "ach.h2a": "First",
    "ach.h2b": "in Türkiye",
    "ach.proof.h": "The facts these claims rest on are being verified",
    "ach.proof.sub":
      'The evidence below is re-verified automatically every night. Note: no body officially registers a "first" — this evidence verifies the facts the claim rests on, not priority.',
    "ach.proof.stamp": "{d}/{t} claims evidenced",
    "ach.proof.load": "Loading evidence…",
    "ach.proof.fail": "Could not load the evidence list.",
    "ach.1":
      "First Turkish, open-source (MIT) licensed, multi-tool quantum + astrophysics toolkit.",
    "ach.2":
      "First Turkish live quantum randomness engine — wired to ANU's physical quantum source.",
    "ach.3": "First 8-language quantum toolkit and blog (TR / EN / FR / ES / IT / RU / KO / AR).",
    "lc.badge": "Open-Source (MIT) Quantum Toolkit · 13 Tools",
    "lc.h2a": "Try the",
    "lc.h2b": "Quantro Lab",
    "lc.desc": "Quantum Randomness Engine, Circuit Simulator, Universe Age Calculator and more.",
    "lc.btn": "⚗ Go to Lab →",
    "c.label": "Contact",
    "c.h2a": "Let's",
    "c.h2b": "Explore Together",
    "c.sub":
      "Reach out for research collaborations, theoretical discussions or conversations about the nature of the universe.",
    "c.name": "Your Name",
    "c.email": "Your Email",
    "c.msg": "Your message...",
    "c.submit": "Send Message",
    "c.fill": "Please fill in all fields.",
    "c.sending": "Sending...",
    "c.ok": "Your message has been sent. Thank you.",
    "c.err": "An error occurred. Please try again.",
    "c.net": "Connection error. Please try again.",
    "cg.center": "Headquarters",
    "cg.center.val": "Kayseri / Türkiye",
    "cg.activity": "Activity",
    "cg.activity.val": "R&amp;D",
    "cg.insta": "Instagram",
    "ft.copy": "© 2025 Quantro R&amp;D Center",
    "ft.bug": "Report an issue / Suggest an idea →",
  },
  fr: {
    "qc.title": "Préférences de cookies",
    "qc.body":
      "Nous respectons votre vie privée. Des cookies Google Analytics (suivi) peuvent être utilisés pour les statistiques de visite ; votre consentement est requis. Si vous consentez, seuls les cookies de suivi sont chargés.",
    "qc.accept": "Accepter",
    "qc.reject": "Refuser",
    "qc.info": "Détails",
    skip: "Aller au contenu",
    "nav.about": "À propos",
    "nav.science": "Lexique",
    "nav.docs": "Docs",
    "nav.research": "Recherche",
    "nav.method": "Méthodologie",
    "nav.blog": "Blog",
    "nav.vision": "Vision",
    "nav.lab": "Labo ⚗",
    "nav.grid": "GRID",
    "nav.sim": "Simulation",
    "nav.contact": "Contact",
    "nav.achievements": "Nos Réalisations",
    "hero.eyebrow": "Quantro · R&amp;D Quantique &amp; Astrophysique · Est. 2025",
    "hero.h1a": "La Trame",
    "hero.h1b": "de",
    "hero.h1c": "l'Univers",
    "hero.desc":
      "De la brisure de symétrie des champs quantiques aux structures à l'échelle galactique — nous explorons les couches les plus profondes de l'univers.",
    "hero.b1": "Domaines de Recherche",
    "hero.b2": "Méthodologie",
    "hero.scroll": "Défiler",
    "m.planck": "Longueur de Planck · m",
    "m.age": "Âge Cosmique",
    "m.heis": "Limite de Heisenberg",
    "m.higgs": "Masse du Boson de Higgs",
    "e.label": "Explorer",
    "e.h2a": "Où",
    "e.h2b": "Commencer?",
    "e.r.t": "Domaines de Recherche",
    "e.r.d":
      "Six disciplines fondamentales : mécanique quantique, relativité générale, champ de Higgs, cosmologie, matière noire et thermodynamique quantique.",
    "e.s.t": "Simulation en Direct",
    "e.s.d":
      "Observez l'oscillation de la fonction d'onde — densité de probabilité et facteur de phase en temps réel.",
    "e.h.t": "À Propos",
    "e.h.d": "La mission, la vision et la philosophie fondatrice d'un centre de R&D indépendant.",
    "e.go": "Explorer →",
    "a.label": "À propos",
    "a.h2a": "Base",
    "a.h2b": "Scientifique",
    "a.desc":
      "Quantro est un centre de R&amp;D indépendant menant des recherches approfondies en mécanique quantique et en astrophysique. Les travaux couvrent un large spectre, de l'échelle de Planck à l'horizon cosmologique.",
    "a.p1t": "Recherche Quantique",
    "a.p1d":
      "Études théoriques sur les fonctions d'onde, l'intrication quantique et les problèmes de mesure.",
    "a.p2t": "Modélisation Astrophysique",
    "a.p2d":
      "Formation des structures cosmiques, matière noire et modèles d'univers à grande échelle.",
    "a.p3t": "Théorie &amp; Analyse",
    "a.p3d": "Développement de cadres théoriques originaux fondés sur la physique mathématique.",
    "d.label": "Domaines de Recherche",
    "d.h2a": "Six",
    "d.h2b": "Disciplines",
    "d.sub":
      "Travaux théoriques originaux et modélisation dans six domaines de recherche, du quantique au cosmos.",
    "d.qm.t": "Mécanique Quantique",
    "d.qm.d": "Dualité onde-particule, effet tunnel et théorie de la mesure quantique.",
    "d.t.sup": "Superposition",
    "d.t.ent": "Intrication",
    "d.gr.t": "Relativité Générale",
    "d.gr.d": "Courbure de l'espace-temps, physique des trous noirs et ondes gravitationnelles.",
    "d.t.st": "Espace-Temps",
    "d.t.gw": "Physique OG",
    "d.t.bh": "Trous Noirs",
    "d.higgs.t": "Champ de Higgs",
    "d.higgs.d":
      "Brisure de symétrie, mécanisme de génération de masse et dynamique des champs scalaires.",
    "d.t.sb": "Brisure de Symétrie",
    "d.t.vac": "Vide",
    "d.t.sc": "Champ Scalaire",
    "d.cosmo.t": "Cosmologie",
    "d.cosmo.d": "Big Bang, CMB et modélisation de la structure à grande échelle de l'univers.",
    "d.t.inf": "Inflation",
    "d.t.de": "Énergie Noire",
    "d.dm.t": "Matière Noire",
    "d.dm.d": "Courbes de rotation galactiques, candidats WIMP et modèles de halo.",
    "d.t.ax": "Axion",
    "d.qtd.t": "Thermodynamique Quantique",
    "d.qtd.d":
      "Entropie de Von Neumann, théorie de l'information et processus thermiques à la limite quantique.",
    "d.t.entr": "Entropie",
    "d.t.inf2": "Information",
    "v.label": "Simulation en Direct",
    "v.h2a": "Fonction d'Onde",
    "v.h2b": "Visualiseur",
    "v.wf": "Fonction d'Onde",
    "v.prob": "Densité de Probabilité",
    "v.energy": "Énergie Quantique",
    "v.phase": "Facteur de Phase",
    "m.label": "Méthodologie",
    "m.h2a": "Processus",
    "m.h2b": "de Recherche",
    "m1.t": "Définition du Problème",
    "m1.d":
      "Chaque cycle de recherche commence par la formulation précise d'une anomalie d'observation ou d'une incohérence théorique.",
    "m2.t": "Cadre Mathématique",
    "m2.d":
      "Le problème est réexprimé en équations différentielles, topologie ou algèbre d'opérateurs.",
    "m3.t": "Analyse Analytique &amp; Numérique",
    "m3.d":
      "On cherche des solutions de forme fermée ; quand l'approche analytique est insuffisante, la simulation numérique prend le relais.",
    "m4.t": "Synthèse des Résultats",
    "m4.d":
      "Les résultats sont comparés à la littérature existante, les incohérences sont examinées et la contribution originale est précisée.",
    "m.panel": "§ Équations Fondamentales",
    "m.eq.sch": "— Équation de Schrödinger",
    "m.eq.ein": "— Équation du Champ d'Einstein",
    "m.eq.heis": "— Incertitude de Heisenberg",
    "m.eq.higgs": "— Potentiel de Higgs (Chapeau Mexicain)",
    "m.eq.vn": "— Entropie de Von Neumann",
    "m.note":
      '"Dieu ne joue pas aux dés" — pourtant la mécanique quantique montre le contraire. L\'incertitude est au cœur même de la réalité physique.',
    "hg.label": "Physique du Higgs",
    "hg.h2a": "Chapeau",
    "hg.h2b": "Mexicain",
    "hg.desc":
      "Le potentiel V(φ) = −μ²φ² + λφ⁴ du champ de Higgs est le cœur mathématique de la brisure de symétrie de l'univers. Le vrai vide ne se trouve pas à φ = 0 mais à ±v — cette brisure est la source de toute masse.",
    "hg.q1":
      '"Comme disait Ibn Rushd : La connaissance commence par l\'observation et mûrit par la raison."',
    "hg.qc": "— Philosophie de Recherche Quantro",
    "f.role": "Fondateur · Chercheur Principal",
    "f.bio":
      "Un centre de R&amp;D indépendant menant des recherches théoriques originales à l'intersection de la mécanique quantique et de l'astrophysique. Des travaux dédiés à la compréhension de la structure fondamentale de l'univers.",
    "f.d1": "Mécanique Quantique",
    "f.d2": "Astrophysique &amp; Cosmologie",
    "f.d3": "Physique du Higgs",
    "f.d4": "Physique Mathématique",
    "f.label": "Vision",
    "f.h2a": "Repousser",
    "f.h2b": "les",
    "f.h2c": "Frontières",
    "f.desc":
      "Quantro a été fondé pour se concentrer sur les questions de physique les plus fondamentales, libre de toute contrainte institutionnelle. Combler les lacunes théoriques ignorées par les grands laboratoires, développer des cadres mathématiques originaux et faire progresser notre compréhension de l'univers est notre mission essentielle.",
    "f.q1":
      "\"Comme disait Ibn Khaldoun : Ceux qui veulent bâtir l'avenir doivent d'abord clarifier leur vision.\"",
    "f.qc": "— Philosophie de Recherche Quantro",
    "b.label": "Blog de Recherche",
    "b.h2a": "Derniers",
    "b.h2b": "Articles",
    "b.loading": "Chargement des articles...",
    "b.desc": "Notes sur la mécanique quantique, l'astrophysique et la recherche en cours.",
    "b.btn": "✎ Aller au Blog →",
    "b.back": "← Tous les Articles",
    "b.failed": "Échec du chargement des articles.",
    "b.none": "Aucun article pour l'instant.",
    "b.min": "min",
    "b.read": "min de lecture",
    "b.like": "J'aime",
    "b.comments": "Commentaires",
    "b.commentForm": "Laisser un commentaire",
    "b.name": "Votre nom *",
    "b.email": "E-mail (optionnel)",
    "b.commentPh": "Votre commentaire... *",
    "b.send": "Envoyer",
    "b.noComments": "Aucun commentaire. Soyez le premier !",
    "b.loadingC": "Chargement des commentaires...",
    "b.failedC": "Échec du chargement des commentaires.",
    "b.okC": "✓ Votre commentaire a été reçu et sera publié après approbation.",
    "b.errC": "Impossible d'envoyer. Réessayez.",
    "b.rateC": "Trop rapide ! Réessayez dans 15 minutes.",
    "b.errName": "Entrez votre nom et un commentaire d'au moins 3 caractères.",
    "b.reply": "Répondre",
    "ach.label": "Réalisations",
    "ach.h2a": "Première",
    "ach.h2b": "en Turquie",
    "ach.proof.h": "Les faits sur lesquels reposent ces affirmations sont vérifiés",
    "ach.proof.sub":
      "Les preuves ci-dessous sont re-vérifiées chaque nuit. Note : aucun organisme n'enregistre officiellement un « premier » — ces preuves vérifient les faits, pas la antériorité.",
    "ach.proof.stamp": "{d}/{t} affirmations prouvées",
    "ach.proof.load": "Chargement des preuves…",
    "ach.proof.fail": "Liste des preuves impossible à charger.",
    "ach.1":
      "Première boîte à outils turque open source (licence MIT) multi-outils : quantique + astrophysique.",
    "ach.2":
      "Premier moteur de hasard quantique turc en direct — relié à la source quantique physique de l'ANU.",
    "ach.3":
      "Première boîte à outils quantique en 8 langues (TR / EN / FR / ES / IT / RU / KO / AR).",
    "lc.badge": "Boîte à outils quantique open source (MIT) · 13 outils",
    "lc.h2a": "Essayez le",
    "lc.h2b": "Quantro Lab",
    "lc.desc":
      "Moteur de hasard quantique, simulateur de circuits, calculateur d'âge de l'univers et plus encore.",
    "lc.btn": "⚗ Aller au Labo →",
    "c.label": "Contact",
    "c.h2a": "Explorons",
    "c.h2b": "Ensemble",
    "c.sub":
      "Contactez-nous pour des collaborations de recherche, des discussions théoriques ou des conversations sur la nature de l'univers.",
    "c.name": "Votre Nom",
    "c.email": "Votre E-mail",
    "c.msg": "Votre message...",
    "c.submit": "Envoyer le Message",
    "c.fill": "Veuillez remplir tous les champs.",
    "c.sending": "Envoi en cours...",
    "c.ok": "Votre message a été envoyé. Merci.",
    "c.err": "Une erreur s'est produite. Veuillez réessayer.",
    "c.net": "Erreur de connexion. Veuillez réessayer.",
    "cg.center": "Siège",
    "cg.center.val": "Kayseri / Turquie",
    "cg.activity": "Activité",
    "cg.activity.val": "R&amp;D",
    "cg.insta": "Instagram",
    "ft.copy": "© 2025 Centre de R&amp;D Quantro",
    "ft.bug": "Signaler un problème / Suggérer une idée →",
  },
  es: {
    "qc.title": "Preferencias de cookies",
    "qc.body":
      "Respetamos su privacidad. Pueden usarse cookies de Google Analytics (seguimiento) para estadísticas de visita; solicitamos su consentimiento. Si acepta, solo se cargan las cookies de seguimiento.",
    "qc.accept": "Aceptar",
    "qc.reject": "Rechazar",
    "qc.info": "Detalles",
    skip: "Ir al Contenido",
    "nav.about": "Nosotros",
    "nav.science": "Glosario",
    "nav.docs": "Docs",
    "nav.research": "Investigación",
    "nav.method": "Metodología",
    "nav.blog": "Blog",
    "nav.vision": "Visión",
    "nav.lab": "Lab ⚗",
    "nav.grid": "GRID",
    "nav.sim": "Simulación",
    "nav.contact": "Contacto",
    "nav.achievements": "Logros",
    "hero.eyebrow": "Quantro · I+D Cuántica y Astrofísica · Est. 2025",
    "hero.h1a": "El Tejido",
    "hero.h1b": "del",
    "hero.h1c": "Universo Vibra",
    "hero.desc":
      "Desde la ruptura de simetría de los campos cuánticos hasta las estructuras a escala galáctica — exploramos las capas más profundas del universo.",
    "hero.b1": "Áreas de Investigación",
    "hero.b2": "Metodología",
    "hero.scroll": "Desplazar",
    "m.planck": "Longitud de Planck · m",
    "m.age": "Edad Cósmica",
    "m.heis": "Límite de Heisenberg",
    "m.higgs": "Masa del Bosón de Higgs",
    "e.label": "Explorar",
    "e.h2a": "¿Por",
    "e.h2b": "Dónde Empezar?",
    "e.r.t": "Áreas de Investigación",
    "e.r.d":
      "Seis disciplinas fundamentales: mecánica cuántica, relatividad general, campo de Higgs, cosmología, materia oscura y termodinámica cuántica.",
    "e.s.t": "Simulación en Vivo",
    "e.s.d":
      "Observe la oscilación de la función de onda — densidad de probabilidad y factor de fase en tiempo real.",
    "e.h.t": "Nosotros",
    "e.h.d": "La misión, visión y filosofía fundacional de un centro de I+D independiente.",
    "e.go": "Explorar →",
    "a.label": "Nosotros",
    "a.h2a": "Base",
    "a.h2b": "Científica",
    "a.desc":
      "Quantro es un centro de I+D independiente que realiza investigaciones profundas en mecánica cuántica y astrofísica. El trabajo abarca un amplio espectro, desde la escala de Planck hasta el horizonte cosmológico.",
    "a.p1t": "Investigación Cuántica",
    "a.p1d":
      "Estudios teóricos sobre funciones de onda, entrelazamiento cuántico y problemas de medición.",
    "a.p2t": "Modelado Astrofísico",
    "a.p2d":
      "Formación de estructuras cósmicas, materia oscura y modelos de universo a gran escala.",
    "a.p3t": "Teoría &amp; Análisis",
    "a.p3d": "Desarrollo de marcos teóricos originales basados en física matemática.",
    "d.label": "Áreas de Investigación",
    "d.h2a": "Seis",
    "d.h2b": "Disciplinas",
    "d.sub":
      "Trabajo teórico original y modelado en seis áreas de investigación, desde lo cuántico hasta el cosmos.",
    "d.qm.t": "Mecánica Cuántica",
    "d.qm.d": "Dualidad onda-partícula, efecto túnel y teoría de la medición cuántica.",
    "d.t.sup": "Superposición",
    "d.t.ent": "Entrelazamiento",
    "d.gr.t": "Relatividad General",
    "d.gr.d": "Curvatura del espacio-tiempo, física de agujeros negros y ondas gravitacionales.",
    "d.t.st": "Espacio-Tiempo",
    "d.t.gw": "Física OG",
    "d.t.bh": "Agujeros Negros",
    "d.higgs.t": "Campo de Higgs",
    "d.higgs.d":
      "Ruptura de simetría, mecanismo de generación de masa y dinámica de campos escalares.",
    "d.t.sb": "Ruptura de Simetría",
    "d.t.vac": "Vacío",
    "d.t.sc": "Campo Escalar",
    "d.cosmo.t": "Cosmología",
    "d.cosmo.d": "Big Bang, CMB y modelado de la estructura a gran escala del universo.",
    "d.t.inf": "Inflación",
    "d.t.de": "Energía Oscura",
    "d.dm.t": "Materia Oscura",
    "d.dm.d": "Curvas de rotación galácticas, candidatos WIMP y modelos de halo.",
    "d.t.ax": "Axión",
    "d.qtd.t": "Termodinámica Cuántica",
    "d.qtd.d":
      "Entropía de Von Neumann, teoría de la información y procesos térmicos en el límite cuántico.",
    "d.t.entr": "Entropía",
    "d.t.inf2": "Información",
    "v.label": "Simulación en Vivo",
    "v.h2a": "Función de Onda",
    "v.h2b": "Visualizador",
    "v.wf": "Función de Onda",
    "v.prob": "Densidad de Probabilidad",
    "v.energy": "Energía Cuántica",
    "v.phase": "Factor de Fase",
    "m.label": "Metodología",
    "m.h2a": "Proceso",
    "m.h2b": "de Investigación",
    "m1.t": "Definición del Problema",
    "m1.d":
      "Cada ciclo de investigación comienza con la formulación precisa de una anomalía de observación o una inconsistencia teórica.",
    "m2.t": "Marco Matemático",
    "m2.d":
      "El problema se reexpresa en ecuaciones diferenciales, topología o álgebra de operadores.",
    "m3.t": "Análisis Analítico &amp; Numérico",
    "m3.d":
      "Se buscan soluciones de forma cerrada; cuando el enfoque analítico es insuficiente, la simulación numérica toma el relevo.",
    "m4.t": "Síntesis de Resultados",
    "m4.d":
      "Los hallazgos se comparan con la literatura existente, se examinan las inconsistencias y se clarifica la contribución original.",
    "m.panel": "§ Ecuaciones Fundamentales",
    "m.eq.sch": "— Ecuación de Schrödinger",
    "m.eq.ein": "— Ecuación de Campo de Einstein",
    "m.eq.heis": "— Incertidumbre de Heisenberg",
    "m.eq.higgs": "— Potencial de Higgs (Sombrero Mexicano)",
    "m.eq.vn": "— Entropía de Von Neumann",
    "m.note":
      '"Dios no juega a los dados" — pero la mecánica cuántica demuestra lo contrario. La incertidumbre está en el núcleo mismo de la realidad física.',
    "hg.label": "Física del Higgs",
    "hg.h2a": "Sombrero",
    "hg.h2b": "Mexicano",
    "hg.desc":
      "El potencial V(φ) = −μ²φ² + λφ⁴ del campo de Higgs es el corazón matemático de la ruptura de simetría del universo. El vacío real no está en φ = 0 sino en ±v — esta ruptura es la fuente de toda masa.",
    "hg.q1":
      '"Como dijo Ibn Rushd: El conocimiento comienza con la observación y madura con la razón."',
    "hg.qc": "— Filosofía de Investigación Quantro",
    "f.role": "Fundador · Investigador Principal",
    "f.bio":
      "Un centro de I+D independiente que realiza investigaciones teóricas originales en la intersección de la mecánica cuántica y la astrofísica. Trabajos dedicados a comprender la estructura fundamental del universo.",
    "f.d1": "Mecánica Cuántica",
    "f.d2": "Astrofísica &amp; Cosmología",
    "f.d3": "Física del Higgs",
    "f.d4": "Física Matemática",
    "f.label": "Visión",
    "f.h2a": "Investigación",
    "f.h2b": "que Trasciende",
    "f.h2c": "Fronteras",
    "f.desc":
      "Quantro fue fundado para centrarse en las preguntas de física más fundamentales, libre de restricciones institucionales. Cerrar las brechas teóricas que ignoran los grandes laboratorios, desarrollar marcos matemáticos originales y avanzar nuestra comprensión del universo es nuestra misión esencial.",
    "f.q1":
      '"Como dijo Ibn Jaldún: Quienes quieren construir el futuro primero deben aclarar su visión."',
    "f.qc": "— Filosofía de Investigación Quantro",
    "b.label": "Blog de Investigación",
    "b.h2a": "Últimos",
    "b.h2b": "Artículos",
    "b.loading": "Cargando artículos...",
    "b.desc": "Notas sobre mecánica cuántica, astrofísica e investigación en curso.",
    "b.btn": "✎ Ir al Blog →",
    "b.back": "← Todos los Artículos",
    "b.failed": "Error al cargar los artículos.",
    "b.none": "Aún no hay artículos.",
    "b.min": "min",
    "b.read": "min de lectura",
    "b.like": "Me gusta",
    "b.comments": "Comentarios",
    "b.commentForm": "Dejar un comentario",
    "b.name": "Tu nombre *",
    "b.email": "Correo (opcional)",
    "b.commentPh": "Tu comentario... *",
    "b.send": "Enviar",
    "b.noComments": "Aún no hay comentarios. ¡Sé el primero!",
    "b.loadingC": "Cargando comentarios...",
    "b.failedC": "No se pudieron cargar los comentarios.",
    "b.okC": "✓ Recibimos tu comentario, se publicará tras la aprobación.",
    "b.errC": "No se pudo enviar. Inténtalo de nuevo.",
    "b.rateC": "¡Muy rápido! Inténtalo en 15 minutos.",
    "b.errName": "Ingresa tu nombre y un comentario de al menos 3 caracteres.",
    "b.reply": "Responder",
    "ach.label": "Logros",
    "ach.h2a": "Primera",
    "ach.h2b": "en Turquía",
    "ach.proof.h": "Los hechos en los que se basan estas afirmaciones se verifican",
    "ach.proof.sub":
      "Las pruebas de abajo se verifican cada noche. Nota: ningún organismo registra oficialmente un «primero»: estas pruebas verifican los hechos, no la prioridad.",
    "ach.proof.stamp": "{d}/{t} afirmaciones demostradas",
    "ach.proof.load": "Cargando pruebas…",
    "ach.proof.fail": "No se pudo cargar la liste de pruebas.",
    "ach.1": "Primer kit turco de código abierto (MIT) multiherramienta de cuántica + astrofísica.",
    "ach.2":
      "Primer motor turco de aleatoriedad cuántica en vivo — conectado a la fuente cuántica física de la ANU.",
    "ach.3": "Primer kit cuántico en 8 idiomas (TR / EN / FR / ES / IT / RU / KO / AR).",
    "lc.badge": "Kit cuántico de código abierto (MIT) · 13 herramientas",
    "lc.h2a": "Prueba el",
    "lc.h2b": "Quantro Lab",
    "lc.desc":
      "Motor de aleatoriedad cuántica, simulador de circuitos, calculadora de edad del universo y más.",
    "lc.btn": "⚗ Ir al Lab →",
    "c.label": "Contacto",
    "c.h2a": "Exploremos",
    "c.h2b": "Juntos",
    "c.sub":
      "Contacta para colaboraciones de investigación, discusiones teóricas o conversaciones sobre la naturaleza del universo.",
    "c.name": "Tu Nombre",
    "c.email": "Tu Email",
    "c.msg": "Tu mensaje...",
    "c.submit": "Enviar Mensaje",
    "c.fill": "Por favor, completa todos los campos.",
    "c.sending": "Enviando...",
    "c.ok": "Tu mensaje ha sido enviado. Gracias.",
    "c.err": "Ocurrió un error. Inténtalo de nuevo.",
    "c.net": "Error de conexión. Inténtalo de nuevo.",
    "cg.center": "Sede",
    "cg.center.val": "Kayseri / Turquía",
    "cg.activity": "Actividad",
    "cg.activity.val": "I+D",
    "cg.insta": "Instagram",
    "ft.copy": "© 2025 Centro de I+D Quantro",
    "ft.bug": "Reportar un problema / Sugerir una idea →",
  },
  it: {
    "qc.title": "Preferenze sui cookie",
    "qc.body":
      "Rispettiamo la tua privacy. I cookie di Google Analytics (tracciamento) possono essere utilizzati per le statistiche delle visite; richiediamo il tuo consenso. Se acconsenti, vengono caricati solo i cookie di tracciamento.",
    "qc.accept": "Accetta",
    "qc.reject": "Rifiuta",
    "qc.info": "Dettagli",
    skip: "Vai al Contenuto",
    "nav.about": "Chi Siamo",
    "nav.science": "Glossario",
    "nav.docs": "Docs",
    "nav.research": "Ricerca",
    "nav.method": "Metodologia",
    "nav.blog": "Blog",
    "nav.vision": "Visione",
    "nav.lab": "Lab ⚗",
    "nav.grid": "GRID",
    "nav.sim": "Simulazione",
    "nav.contact": "Contatti",
    "nav.achievements": "Risultati",
    "hero.eyebrow": "Quantro · R&amp;S Quantistica e Astrofisica · Est. 2025",
    "hero.h1a": "Il Tessuto",
    "hero.h1b": "della",
    "hero.h1c": "Realtà Vibra",
    "hero.desc":
      "Dalla rottura di simmetria dei campi quantistici alle strutture su scala galattica — esploriamo gli strati più profondi dell'universo.",
    "hero.b1": "Aree di Ricerca",
    "hero.b2": "Metodologia",
    "hero.scroll": "Scorri",
    "m.planck": "Lunghezza di Planck · m",
    "m.age": "Età Cosmica",
    "m.heis": "Limite di Heisenberg",
    "m.higgs": "Massa del Bosone di Higgs",
    "e.label": "Esplora",
    "e.h2a": "Da",
    "e.h2b": "Dove Iniziare?",
    "e.r.t": "Aree di Ricerca",
    "e.r.d":
      "Sei discipline fondamentali: meccanica quantistica, relatività generale, campo di Higgs, cosmologia, materia oscura e termodinamica quantistica.",
    "e.s.t": "Simulazione dal Vivo",
    "e.s.d":
      "Guarda l'oscillazione della funzione d'onda — densità di probabilità e fattore di fase in tempo reale.",
    "e.h.t": "Chi Siamo",
    "e.h.d": "La missione, la visione e la filosofia fondante di un centro R&S indipendente.",
    "e.go": "Esplora →",
    "a.label": "Chi Siamo",
    "a.h2a": "Base",
    "a.h2b": "Scientifica",
    "a.desc":
      "Quantro è un centro R&amp;S indipendente che conduce ricerche approfondite in meccanica quantistica e astrofisica. Il lavoro copre un ampio spettro, dalla scala di Planck all'orizzonte cosmologico.",
    "a.p1t": "Ricerca Quantistica",
    "a.p1d": "Studi teorici su funzioni d'onda, entanglement quantistico e problemi di misura.",
    "a.p2t": "Modellazione Astrofisica",
    "a.p2d":
      "Formazione delle strutture cosmiche, materia oscura e modelli di universo su larga scala.",
    "a.p3t": "Teoria &amp; Analisi",
    "a.p3d": "Sviluppo di quadri teorici originali basati sulla fisica matematica.",
    "d.label": "Aree di Ricerca",
    "d.h2a": "Sei",
    "d.h2b": "Discipline",
    "d.sub":
      "Lavoro teorico originale e modellazione in sei aree di ricerca, dal quantistico al cosmo.",
    "d.qm.t": "Meccanica Quantistica",
    "d.qm.d": "Dualità onda-particella, effetto tunnel e teoria della misura quantistica.",
    "d.t.sup": "Superposizione",
    "d.t.ent": "Entanglement",
    "d.gr.t": "Relatività Generale",
    "d.gr.d": "Curvatura dello spazio-tempo, fisica dei buchi neri e onde gravitazionali.",
    "d.t.st": "Spazio-Tempo",
    "d.t.gw": "Fisica OG",
    "d.t.bh": "Buchi Neri",
    "d.higgs.t": "Campo di Higgs",
    "d.higgs.d":
      "Rottura di simmetria, meccanismo di generazione della massa e dinamica dei campi scalari.",
    "d.t.sb": "Rottura di Simmetria",
    "d.t.vac": "Vuoto",
    "d.t.sc": "Campo Scalare",
    "d.cosmo.t": "Cosmologia",
    "d.cosmo.d": "Big Bang, CMB e modellazione della struttura su larga scala dell'universo.",
    "d.t.inf": "Inflazione",
    "d.t.de": "Energia Oscura",
    "d.dm.t": "Materia Oscura",
    "d.dm.d": "Curve di rotazione galattiche, candidati WIMP e modelli di alone.",
    "d.t.ax": "Assione",
    "d.qtd.t": "Termodinamica Quantistica",
    "d.qtd.d":
      "Entropia di Von Neumann, teoria dell'informazione e processi termici al limite quantistico.",
    "d.t.entr": "Entropia",
    "d.t.inf2": "Informazione",
    "v.label": "Simulazione dal Vivo",
    "v.h2a": "Funzione d'Onda",
    "v.h2b": "Visualizzatore",
    "v.wf": "Funzione d'Onda",
    "v.prob": "Densità di Probabilità",
    "v.energy": "Energia Quantistica",
    "v.phase": "Fattore di Fase",
    "m.label": "Metodologia",
    "m.h2a": "Processo",
    "m.h2b": "di Ricerca",
    "m1.t": "Definizione del Problema",
    "m1.d":
      "Ogni ciclo di ricerca inizia con la formulazione precisa di un'anomalia osservativa o di un'incoerenza teorica.",
    "m2.t": "Inquadramento Matematico",
    "m2.d":
      "Il problema viene riformulato in equazioni differenziali, topologia o algebra degli operatori.",
    "m3.t": "Analisi Analitica &amp; Numerica",
    "m3.d":
      "Si cercano soluzioni in forma chiusa; quando l'approccio analitico è insufficiente, subentra la simulazione numerica.",
    "m4.t": "Sintesi dei Risultati",
    "m4.d":
      "I risultati vengono confrontati con la letteratura esistente, si esaminano le incoerenze e si chiarisce il contributo originale.",
    "m.panel": "§ Equazioni Fondamentali",
    "m.eq.sch": "— Equazione di Schrödinger",
    "m.eq.ein": "— Equazione di Campo di Einstein",
    "m.eq.heis": "— Indeterminazione di Heisenberg",
    "m.eq.higgs": "— Potenziale di Higgs (Cappello Messicano)",
    "m.eq.vn": "— Entropia di Von Neumann",
    "m.note":
      '"Dio non gioca a dadi" — ma la meccanica quantistica dimostra il contrario. L\'incertezza è al cuore stesso della realtà fisica.',
    "hg.label": "Fisica di Higgs",
    "hg.h2a": "Cappello",
    "hg.h2b": "Messicano",
    "hg.desc":
      "Il potenziale V(φ) = −μ²φ² + λφ⁴ del campo di Higgs è il cuore matematico della rottura di simmetria dell'universo. Il vero vuoto non sta a φ = 0 ma a ±v — questa rottura è la fonte di tutta la massa.",
    "hg.q1":
      '"Come disse Ibn Rushd: La conoscenza inizia con l\'osservazione e matura con la ragione."',
    "hg.qc": "— Filosofia di Ricerca Quantro",
    "f.role": "Fondatore · Ricercatore Principale",
    "f.bio":
      "Un centro R&amp;S indipendente che conduce ricerche teoriche originali all'intersezione tra meccanica quantistica e astrofisica. Lavori dedicati alla comprensione della struttura fondamentale dell'universo.",
    "f.d1": "Meccanica Quantistica",
    "f.d2": "Astrofisica &amp; Cosmologia",
    "f.d3": "Fisica di Higgs",
    "f.d4": "Fisica Matematica",
    "f.label": "Visione",
    "f.h2a": "Ricerca",
    "f.h2b": "Oltre i",
    "f.h2c": "Confini",
    "f.desc":
      "Quantro è stato fondato per concentrarsi sulle domande di fisica più fondamentali, libero da vincoli istituzionali. Colmare le lacune teoriche ignorate dai grandi laboratori, sviluppare quadri matematici originali e far avanzare la nostra comprensione dell'universo è la nostra missione essenziale.",
    "f.q1":
      '"Come disse Ibn Khaldun: Chi vuole costruire il futuro deve prima chiarire la propria visione."',
    "f.qc": "— Filosofia di Ricerca Quantro",
    "b.label": "Blog di Ricerca",
    "b.h2a": "Ultimi",
    "b.h2b": "Articoli",
    "b.loading": "Caricamento articoli...",
    "b.desc": "Appunti su meccanica quantistica, astrofisica e ricerca in corso.",
    "b.btn": "✎ Vai al Blog →",
    "b.back": "← Tutti gli Articoli",
    "b.failed": "Impossibile caricare gli articoli.",
    "b.none": "Nessun articolo per ora.",
    "b.min": "min",
    "b.read": "min di lettura",
    "b.like": "Mi piace",
    "b.comments": "Commenti",
    "b.commentForm": "Lascia un commento",
    "b.name": "Il tuo nome *",
    "b.email": "Email (opzionale)",
    "b.commentPh": "Il tuo commento... *",
    "b.send": "Invia",
    "b.noComments": "Nessun commento. Sii il primo!",
    "b.loadingC": "Caricamento commenti...",
    "b.failedC": "Impossibile caricare i commenti.",
    "b.okC": "✓ Commento ricevuto, verrà pubblicato dopo l'approvazione.",
    "b.errC": "Invio non riuscito. Riprova.",
    "b.rateC": "Troppo veloce! Riprova tra 15 minuti.",
    "b.errName": "Inserisci nome e un commento di almeno 3 caratteri.",
    "b.reply": "Rispondi",
    "ach.label": "Traguardi",
    "ach.h2a": "Prima",
    "ach.h2b": "in Turchia",
    "ach.proof.h": "I fatti su cui si basano queste affermazioni vengono verificati",
    "ach.proof.sub":
      "Le prove qui sotto vengono riverificate ogni notte. Nota: nessun organismo registra ufficialmente un «primo»: queste prove verificano i fatti, non la precedenza.",
    "ach.proof.stamp": "{d}/{t} affermazioni documentate",
    "ach.proof.load": "Caricamento prove…",
    "ach.proof.fail": "Impossibile caricare l'elenco delle prove.",
    "ach.1": "Primo kit turco open source (MIT) multi-strumento quantistico + astrofisico.",
    "ach.2":
      "Primo motore turco di casualità quantistica dal vivo — collegato alla sorgente quantistica fisica dell'ANU.",
    "ach.3": "Primo kit quantistico in 8 lingue (TR / EN / FR / ES / IT / RU / KO / AR).",
    "lc.badge": "Kit quantistico open source (MIT) · 13 strumenti",
    "lc.h2a": "Prova il",
    "lc.h2b": "Quantro Lab",
    "lc.desc":
      "Motore di casualità quantistica, simulatore di circuiti, calcolatore dell'età dell'universo e altro.",
    "lc.btn": "⚗ Vai al Lab →",
    "c.label": "Contatti",
    "c.h2a": "Esploriamo",
    "c.h2b": "Insieme",
    "c.sub":
      "Contattaci per collaborazioni di ricerca, discussioni teoriche o conversazioni sulla natura dell'universo.",
    "c.name": "Il Tuo Nome",
    "c.email": "La Tua Email",
    "c.msg": "Il tuo messaggio...",
    "c.submit": "Invia Messaggio",
    "c.fill": "Per favore, compila tutti i campi.",
    "c.sending": "Invio in corso...",
    "c.ok": "Il tuo messaggio è stato inviato. Grazie.",
    "c.err": "Si è verificato un errore. Riprova.",
    "c.net": "Errore di connessione. Riprova.",
    "cg.center": "Sede",
    "cg.center.val": "Kayseri / Turchia",
    "cg.activity": "Attività",
    "cg.activity.val": "R&amp;S",
    "cg.insta": "Instagram",
    "ft.copy": "© 2025 Centro R&amp;S Quantro",
    "ft.bug": "Segnala un problema / Suggerisci un'idea →",
  },
  ru: {
    "qc.title": "Настройка файлов cookie",
    "qc.body":
      "Мы уважаем вашу конфиденциальность. Файлы cookie Google Analytics (для отслеживания) могут использоваться для статистики посещений; требуется ваше согласие. При согласии загружаются только файлы cookie отслеживания.",
    "qc.accept": "Принять",
    "qc.reject": "Отклонить",
    "qc.info": "Подробнее",
    skip: "Перейти к содержанию",
    "nav.about": "О нас",
    "nav.science": "Глоссарий",
    "nav.docs": "Docs",
    "nav.research": "Исследования",
    "nav.method": "Методология",
    "nav.blog": "Блог",
    "nav.vision": "Видение",
    "nav.lab": "Лаб ⚗",
    "nav.grid": "GRID",
    "nav.sim": "Симуляция",
    "nav.contact": "Контакты",
    "nav.achievements": "Достижения",
    "hero.eyebrow": "Quantro · НИР Квантовая и астрофизика · Осн. 2025",
    "hero.h1a": "Ткань",
    "hero.h1b": "Вселенной",
    "hero.h1c": "Вибрация",
    "hero.desc":
      "От нарушения симметрии квантовых полей до структур галактического масштаба — мы исследуем глубочайшие слои Вселенной.",
    "hero.b1": "Области исследований",
    "hero.b2": "Методология",
    "hero.scroll": "Листать",
    "m.planck": "Планковская длина · м",
    "m.age": "Возраст Вселенной",
    "m.heis": "Предел Гейзенберга",
    "m.higgs": "Масса бозона Хиггса",
    "e.label": "Исследуйте",
    "e.h2a": "С",
    "e.h2b": "Чего Начать?",
    "e.r.t": "Области исследований",
    "e.r.d":
      "Шесть фундаментальных дисциплин: квантовая механика, общая теория относительности, поле Хиггса, космология, тёмная материя и квантовая термодинамика.",
    "e.s.t": "Живая симуляция",
    "e.s.d":
      "Наблюдайте колебания волновой функции — плотность вероятности и фазовый множитель в реальном времени.",
    "e.h.t": "О нас",
    "e.h.d": "Миссия, видение и философия независимого центра НИР.",
    "e.go": "Исследовать →",
    "a.label": "О нас",
    "a.h2a": "Независимая",
    "a.h2b": "Научная база",
    "a.desc":
      "Quantro — независимый центр НИР, ведущий глубокие исследования в квантовой механике и астрофизике. Работы охватывают широкий спектр — от планковского масштаба до космологического горизонта.",
    "a.p1t": "Квантовые исследования",
    "a.p1d":
      "Теоретические исследования волновых функций, квантовой запутанности и проблем измерения.",
    "a.p2t": "Астрофизическое моделирование",
    "a.p2d":
      "Формирование космических структур, тёмная материя и модели Вселенной в больших масштабах.",
    "a.p3t": "Теория и анализ",
    "a.p3d": "Разработка оригинальных теоретических рамок на основе математической физики.",
    "d.label": "Области исследований",
    "d.h2a": "Шесть",
    "d.h2b": "дисциплин",
    "d.sub":
      "Оригинальные теоретические работы и моделирование в шести областях исследований — от квантов до космоса.",
    "d.qm.t": "Квантовая механика",
    "d.qm.d": "Корпускулярно-волновой дуализм, туннельный эффект и теория квантового измерения.",
    "d.t.sup": "Суперпозиция",
    "d.t.ent": "Запутанность",
    "d.gr.t": "Общая теория относительности",
    "d.gr.d": "Кривизна пространства-времени, физика чёрных дыр и гравитационные волны.",
    "d.t.st": "Пространство-время",
    "d.t.gw": "Физика ГВ",
    "d.t.bh": "Чёрные дыры",
    "d.higgs.t": "Поле Хиггса",
    "d.higgs.d": "Нарушение симметрии, механизм возникновения массы и динамика скалярных полей.",
    "d.t.sb": "Нарушение симметрии",
    "d.t.vac": "Вакуум",
    "d.t.sc": "Скалярное поле",
    "d.cosmo.t": "Космология",
    "d.cosmo.d": "Большой взрыв, CMB и моделирование крупномасштабной структуры Вселенной.",
    "d.t.inf": "Инфляция",
    "d.t.de": "Тёмная энергия",
    "d.dm.t": "Тёмная материя",
    "d.dm.d": "Кривые вращения галактик, кандидаты WIMP и модели гало.",
    "d.t.ax": "Аксион",
    "d.qtd.t": "Квантовая термодинамика",
    "d.qtd.d": "Энтропия фон Неймана, теория информации и тепловые процессы на квантовом пределе.",
    "d.t.entr": "Энтропия",
    "d.t.inf2": "Информация",
    "v.label": "Живая симуляция",
    "v.h2a": "Визуализатор",
    "v.h2b": "волновой функции",
    "v.wf": "Волновая функция",
    "v.prob": "Плотность вероятности",
    "v.energy": "Квантовая энергия",
    "v.phase": "Фазовый множитель",
    "m.label": "Методология",
    "m.h2a": "Процесс",
    "m.h2b": "исследования",
    "m1.t": "Определение проблемы",
    "m1.d":
      "Каждый цикл исследования начинается с точной формулировки наблюдательной аномалии или теоретического противоречия.",
    "m2.t": "Математическое оформление",
    "m2.d":
      "Проблема переформулируется в терминах дифференциальных уравнений, топологии или алгебры операторов.",
    "m3.t": "Аналитический и численный анализ",
    "m3.d":
      "Ищутся решения в замкнутой форме; когда аналитический подход недостаточен, подключается численное моделирование.",
    "m4.t": "Синтез результатов",
    "m4.d":
      "Результаты сравниваются с существующей литературой, анализируются противоречия и уточняется оригинальный вклад.",
    "m.panel": "§ Основные уравнения",
    "m.eq.sch": "— Уравнение Шрёдингера",
    "m.eq.ein": "— Уравнение поля Эйнштейна",
    "m.eq.heis": "— Принцип неопределённости Гейзенберга",
    "m.eq.higgs": "— Потенциал Хиггса (Мексиканская шляпа)",
    "m.eq.vn": "— Энтропия фон Неймана",
    "m.note":
      '"Бог не играет в кости" — однако квантовая механика показывает обратное. Неопределённость лежит в самой основе физической реальности.',
    "hg.label": "Физика Хиггса",
    "hg.h2a": "Мексиканская",
    "hg.h2b": "шляпа",
    "hg.desc":
      "Потенциал V(φ) = −μ²φ² + λφ⁴ поля Хиггса — математическое сердце нарушения симметрии Вселенной. Истинный вакуум находится не при φ = 0, а при ±v — это нарушение и есть источник всей массы.",
    "hg.q1": '"Как сказал Ибн Рушд: Знание начинается с наблюдения и созревает с разумом."',
    "hg.qc": "— Исследовательская философия Quantro",
    "f.role": "Основатель · Главный исследователь",
    "f.bio":
      "Независимый центр НИР, ведущий оригинальные теоретические исследования на стыке квантовой механики и астрофизики. Работы, посвящённые пониманию фундаментальной структуры Вселенной.",
    "f.d1": "Квантовая механика",
    "f.d2": "Астрофизика и космология",
    "f.d3": "Физика Хиггса",
    "f.d4": "Математическая физика",
    "f.label": "Видение",
    "f.h2a": "Наука",
    "f.h2b": "на",
    "f.h2c": "пределе",
    "f.desc":
      "Quantro был основан, чтобы сосредоточиться на самых фундаментальных вопросах физики, свободных от институциональных ограничений. Закрыть теоретические пробелы, которые игнорируют большие лаборатории, разрабатывать оригинальные математические рамки и продвигать наше понимание Вселенной — наша главная миссия.",
    "f.q1":
      '"Как сказал Ибн Халдун: Те, кто хочет построить будущее, должны сначала прояснить своё видение."',
    "f.qc": "— Исследовательская философия Quantro",
    "b.label": "Исследовательский блог",
    "b.h2a": "Последние",
    "b.h2b": "записи",
    "b.loading": "Загрузка записей...",
    "b.desc": "Заметки по квантовой механике, астрофизике и текущим исследованиям.",
    "b.btn": "✎ К блогу →",
    "b.back": "← Все записи",
    "b.failed": "Не удалось загрузить записи.",
    "b.none": "Пока нет записей.",
    "b.min": "мин",
    "b.read": "мин чтения",
    "b.like": "Нравится",
    "b.comments": "Комментарии",
    "b.commentForm": "Оставить комментарий",
    "b.name": "Ваше имя *",
    "b.email": "Эл. почта (необязательно)",
    "b.commentPh": "Ваш комментарий... *",
    "b.send": "Отправить",
    "b.noComments": "Комментариев пока нет. Будьте первым!",
    "b.loadingC": "Загрузка комментариев...",
    "b.failedC": "Не удалось загрузить комментарии.",
    "b.okC": "✓ Комментарий получен, появится после модерации.",
    "b.errC": "Не удалось отправить. Попробуйте ещё раз.",
    "b.rateC": "Слишком быстро! Попробуйте через 15 минут.",
    "b.errName": "Введите имя и комментарий минимум из 3 символов.",
    "b.reply": "Ответить",
    "ach.label": "Достижения",
    "ach.h2a": "Первый",
    "ach.h2b": "в Турции",
    "ach.proof.h": "Проверяются факты, на которых основаны эти утверждения",
    "ach.proof.sub":
      "Приведённые ниже доказательства перепроверяются каждую ночь. Примечание: «первым» официально не регистрирует ни один орган — доказательства подтверждают факты, а не первенство.",
    "ach.proof.stamp": "подтверждено {d}/{t}",
    "ach.proof.load": "Загрузка доказательств…",
    "ach.proof.fail": "Не удалось загрузить список доказательств.",
    "ach.1":
      "Первый турецкий набор с открытым исходным кодом (MIT) с несколькими инструментами: квантовый + астрофизический.",
    "ach.2":
      "Первый турецкий живой генератор квантовой случайности — подключён к физическому квантовому источнику ANU.",
    "ach.3": "Первый квантовый набор и блог на 8 языках (TR / EN / FR / ES / IT / RU / KO / AR).",
    "lc.badge": "Квантовый набор с открытым кодом (MIT) · 13 инструментов",
    "lc.h2a": "Попробуйте",
    "lc.h2b": "Quantro Lab",
    "lc.desc":
      "Генератор квантовой случайности, симулятор схем, калькулятор возраста Вселенной и многое другое.",
    "lc.btn": "⚗ Перейти в Лаб →",
    "c.label": "Контакты",
    "c.h2a": "Исследуем",
    "c.h2b": "вместе",
    "c.sub":
      "Свяжитесь с нами для исследовательских коллабораций, теоретических дискуссий или бесед о природе Вселенной.",
    "c.name": "Ваше имя",
    "c.email": "Ваш email",
    "c.msg": "Ваше сообщение...",
    "c.submit": "Отправить сообщение",
    "c.fill": "Пожалуйста, заполните все поля.",
    "c.sending": "Отправка...",
    "c.ok": "Ваше сообщение отправлено. Спасибо.",
    "c.err": "Произошла ошибка. Попробуйте ещё раз.",
    "c.net": "Ошибка соединения. Попробуйте ещё раз.",
    "cg.center": "Центр",
    "cg.center.val": "Кайсери / Турция",
    "cg.activity": "Деятельность",
    "cg.activity.val": "НИР",
    "cg.insta": "Instagram",
    "ft.copy": "© 2025 Центр НИР Quantro",
    "ft.bug": "Сообщить о проблеме / Предложить идею →",
  },
  ko: {
    "qc.title": "쿠키 기본 설정",
    "qc.body":
      "저희는 귀하의 개인정보를 존중합니다. 방문 통계를 위해 Google Analytics 쿠키(추적)가 사용될 수 있으며 이에 대한 동의가 필요합니다. 동의하시면 추적 쿠키만 로드됩니다.",
    "qc.accept": "동의",
    "qc.reject": "거부",
    "qc.info": "자세히",
    skip: "본문으로 건너뛰기",
    "nav.about": "소개",
    "nav.science": "용어집",
    "nav.docs": "Docs",
    "nav.research": "연구",
    "nav.method": "방법론",
    "nav.blog": "블로그",
    "nav.vision": "비전",
    "nav.lab": "랩 ⚗",
    "nav.grid": "GRID",
    "nav.sim": "시뮬레이션",
    "nav.contact": "문의",
    "nav.achievements": "성과",
    "hero.eyebrow": "Quantro · 양자 및 천체물리 연구개발 · 설립 2025",
    "hero.h1a": "우주의",
    "hero.h1b": "구조가",
    "hero.h1c": "진동한다",
    "hero.desc":
      "양자장의 대칭성 붕괴부터 은하 규모의 구조까지 — 우리는 우주의 가장 깊은 층을 탐구합니다.",
    "hero.b1": "연구 분야",
    "hero.b2": "방법론",
    "hero.scroll": "아래로",
    "m.planck": "플랑크 길이 · m",
    "m.age": "우주 나이",
    "m.heis": "하이젠베르크 한계",
    "m.higgs": "힉스 보손 질량",
    "e.label": "탐색",
    "e.h2a": "어디서",
    "e.h2b": "시작할까요?",
    "e.r.t": "연구 분야",
    "e.r.d":
      "여섯 가지 핵심 학문: 양자역학, 일반상대성이론, 힉스 장, 우주론, 암흑물질 및 양자 열역학.",
    "e.s.t": "실시간 시뮬레이션",
    "e.s.d": "파동함수의 진동, 확률 밀도와 위상 인자를 실시간으로 관찰하세요.",
    "e.h.t": "소개",
    "e.h.d": "독립적인 연구개발 센터의 사명, 비전과 설립 철학.",
    "e.go": "탐색 →",
    "a.label": "소개",
    "a.h2a": "독립적인",
    "a.h2b": "과학 연구소",
    "a.desc":
      "Quantro는 양자역학과 천체물리학 분야에서 깊이 있는 연구를 수행하는 독립적인 연구개발 센터입니다. 플랑크 척도부터 우주론적 지평까지 광범위한 연구를 진행합니다.",
    "a.p1t": "양자 연구",
    "a.p1d": "파동함수, 양자 얽힘 및 측정 문제에 대한 이론적 연구.",
    "a.p2t": "천체물리 모델링",
    "a.p2d": "우주 구조의 형성, 암흑물질 및 대규모 우주 모델.",
    "a.p3t": "이론 및 분석",
    "a.p3d": "수리물리학 기반의 독창적인 이론 프레임워크 개발.",
    "d.label": "연구 분야",
    "d.h2a": "여섯 가지",
    "d.h2b": "학문",
    "d.sub": "양자에서 우주까지 여섯 가지 연구 분야에서 독창적인 이론 연구와 모델링.",
    "d.qm.t": "양자역학",
    "d.qm.d": "파동-입자 이중성, 터널 효과 및 양자 측정 이론.",
    "d.t.sup": "중첩",
    "d.t.ent": "얽힘",
    "d.gr.t": "일반상대성이론",
    "d.gr.d": "시공간 곡률, 블랙홀 물리 및 중력파.",
    "d.t.st": "시공간",
    "d.t.gw": "중력파 물리",
    "d.t.bh": "블랙홀",
    "d.higgs.t": "힉스 장",
    "d.higgs.d": "대칭성 붕괴, 질량 생성 메커니즘 및 스칼라장 동역학.",
    "d.t.sb": "대칭성 붕괴",
    "d.t.vac": "진공",
    "d.t.sc": "스칼라장",
    "d.cosmo.t": "우주론",
    "d.cosmo.d": "빅뱅, CMB 및 우주의 대규모 구조 모델링.",
    "d.t.inf": "인플레이션",
    "d.t.de": "암흑에너지",
    "d.dm.t": "암흑물질",
    "d.dm.d": "은하 회전 곡선, WIMP 후보 및 헤일로 모델.",
    "d.t.ax": "액시온",
    "d.qtd.t": "양자 열역학",
    "d.qtd.d": "폰 노이만 엔트로피, 정보 이론 및 양자 한계에서의 열 과정.",
    "d.t.entr": "엔트로피",
    "d.t.inf2": "정보",
    "v.label": "실시간 시뮬레이션",
    "v.h2a": "파동함수",
    "v.h2b": "시각화",
    "v.wf": "파동함수",
    "v.prob": "확률 밀도",
    "v.energy": "양자 에너지",
    "v.phase": "위상 인자",
    "m.label": "방법론",
    "m.h2a": "연구",
    "m.h2b": "과정",
    "m1.t": "문제 정의",
    "m1.d":
      "모든 연구 주기는 관측 이상 징후나 이론적 불일치를 정확히 공식화하는 것으로 시작됩니다.",
    "m2.t": "수학적 틀",
    "m2.d": "문제는 미분방정식, 위상수학 또는 연산자 대수로 재표현됩니다.",
    "m3.t": "해석 및 수치 분석",
    "m3.d": "닫힌 형태의 해를 찾고, 해석적 접근이 부족할 때 수치 시뮬레이션이 투입됩니다.",
    "m4.t": "결과 종합",
    "m4.d": "결과는 기존 문헌과 비교되고, 불일치가 검토되며, 독창적 기여가 명확해집니다.",
    "m.panel": "§ 핵심 방정식",
    "m.eq.sch": "— 슈뢰딩거 방정식",
    "m.eq.ein": "— 아인슈타인 장 방정식",
    "m.eq.heis": "— 하이젠베르크 불확정성",
    "m.eq.higgs": "— 힉스 퍼텐셜 (멕시칸햇)",
    "m.eq.vn": "— 폰 노이만 엔트로피",
    "m.note":
      '"신은 주사위를 던지지 않는다" — 그러나 양자역학은 반대를 보여줍니다. 불확정성은 물리적 실재의 핵심에 있습니다.',
    "hg.label": "힉스 물리학",
    "hg.h2a": "멕시칸햇",
    "hg.h2b": "퍼텐셜",
    "hg.desc":
      "힉스 장의 V(φ) = −μ²φ² + λφ⁴ 퍼텐셜은 우주 대칭성 붕괴의 수학적 핵심입니다. 진짜 진공은 φ = 0이 아니라 ±v에 있습니다 — 이 붕괴가 모든 질량의 원천입니다.",
    "hg.q1": '"이븐 루슈드의 말처럼: 지식은 관찰에서 시작되어 이성으로 성숙한다."',
    "hg.qc": "— Quantro 연구 철학",
    "f.role": "설립자 · 수석 연구원",
    "f.bio":
      "양자역학과 천체물리학의 경계에서 독창적인 이론 연구를 수행하는 독립적인 연구개발 센터. 우주의 근본 구조를 이해하는 데 헌신합니다.",
    "f.d1": "양자역학",
    "f.d2": "천체물리학 및 우주론",
    "f.d3": "힉스 물리학",
    "f.d4": "수리물리학",
    "f.label": "비전",
    "f.h2a": "경계를",
    "f.h2b": "넘는",
    "f.h2c": "연구",
    "f.desc":
      "Quantro는 제도적 제약 없이 가장 근본적인 물리학 질문에 집중하기 위해 설립되었습니다. 대형 연구소가 무시하는 이론적 공백을 메우고, 독창적인 수학적 프레임워크를 개발하며, 우주에 대한 이해를 발전시키는 것이 핵심 사명입니다.",
    "f.q1": '"이븐 할둔의 말처럼: 미래를 건설하려는 자는 먼저 비전을 명확히 해야 한다."',
    "f.qc": "— Quantro 연구 철학",
    "b.label": "연구 블로그",
    "b.h2a": "최신",
    "b.h2b": "글",
    "b.loading": "글을 불러오는 중...",
    "b.desc": "양자역학, 천체물리학 및 진행 중인 연구에 대한 노트.",
    "b.btn": "✎ 블로그로 →",
    "b.back": "← 모든 글",
    "b.failed": "글을 불러오지 못했습니다.",
    "b.none": "아직 글이 없습니다.",
    "b.min": "분",
    "b.read": "분 읽기",
    "b.like": "좋아요",
    "b.comments": "댓글",
    "b.commentForm": "댓글 작성",
    "b.name": "이름 *",
    "b.email": "이메일 (선택)",
    "b.commentPh": "댓글... *",
    "b.send": "보내기",
    "b.noComments": "아직 댓글이 없습니다. 첫 댓글을 남겨보세요!",
    "b.loadingC": "댓글 불러오는 중...",
    "b.failedC": "댓글을 불러오지 못했습니다.",
    "b.okC": "✓ 댓글이 접수되었으며 승인 후 게시됩니다.",
    "b.errC": "전송하지 못했습니다. 다시 시도하세요.",
    "b.rateC": "너무 빠릅니다! 15분 후 다시 시도하세요.",
    "b.errName": "이름과 최소 3자 이상의 댓글을 입력하세요.",
    "b.reply": "답글",
    "ach.label": "업적",
    "ach.h2a": "터키",
    "ach.h2b": "최초",
    "ach.proof.h": "이 주장들이 근거로 삼는 사실들이 검증되고 있습니다",
    "ach.proof.sub":
      "아래 근거는 매일 밤 자동으로 재검증됩니다. 참고: '최초'를 공식 등록하는 기관은 없습니다 — 이 근거는 주장의 사실만을 확인하며, 선행 여부는 아닙니다.",
    "ach.proof.stamp": "{d}/{t}개 주장 확인",
    "ach.proof.load": "근거 불러오는 중…",
    "ach.proof.fail": "근거 목록을 불러오지 못했습니다.",
    "ach.1": "터키 최초의 오픈소스(MIT) 다중 도구 양자 + 천체물리 툴킷.",
    "ach.2": "터키 최초의 실시간 양자 난수 엔진 — ANU의 실제 물리 양자 소스에 연결됩니다.",
    "ach.3": "최초의 8개국어 양자 툴킷 및 블로그 (TR / EN / FR / ES / IT / RU / KO / AR).",
    "lc.badge": "오픈소스(MIT) 양자 툴킷 · 13개 도구",
    "lc.h2a": "양자랩을",
    "lc.h2b": "체험하세요",
    "lc.desc": "양자 난수 생성기, 회로 시뮬레이터, 우주 나이 계산기 등.",
    "lc.btn": "⚗ 랩 가기 →",
    "c.label": "문의",
    "c.h2a": "함께",
    "c.h2b": "탐구하자",
    "c.sub": "연구 협업, 이론 토론 또는 우주의 본질에 관한 대화를 위해 연락하세요.",
    "c.name": "이름",
    "c.email": "이메일",
    "c.msg": "메시지...",
    "c.submit": "메시지 보내기",
    "c.fill": "모든 필드를 입력해 주세요.",
    "c.sending": "전송 중...",
    "c.ok": "메시지가 전송되었습니다. 감사합니다.",
    "c.err": "오류가 발생했습니다. 다시 시도해 주세요.",
    "c.net": "연결 오류입니다. 다시 시도해 주세요.",
    "cg.center": "본부",
    "cg.center.val": "카이세리 / 터키",
    "cg.activity": "활동",
    "cg.activity.val": "연구개발",
    "cg.insta": "인스타그램",
    "ft.copy": "© 2025 Quantro 연구개발 센터",
    "ft.bug": "문제 신고 / 아이디어 제안 →",
  },
  ar: {
    "qc.title": "تفضيلات ملفات تعريف الارتباط",
    "qc.body":
      "نحن نحترم خصوصيتك. قد تُستخدم ملفات تعريف ارتباط Google Analytics (التتبع) لإحصاءات الزيارة؛ ونطلب موافقتك. عند الموافقة، تُحمَّل ملفات التتبع فقط.",
    "qc.accept": "موافق",
    "qc.reject": "رفض",
    "qc.info": "التفاصيل",
    skip: "تخطى إلى المحتوى",
    "nav.about": "من نحن",
    "nav.science": "معجم",
    "nav.docs": "Docs",
    "nav.research": "البحوث",
    "nav.method": "المنهجية",
    "nav.blog": "المدونة",
    "nav.vision": "الرؤية",
    "nav.lab": "المختبر ⚗",
    "nav.grid": "GRID",
    "nav.sim": "المحاكاة",
    "nav.contact": "اتصل بنا",
    "nav.achievements": "إنجازاتنا",
    "hero.eyebrow": "Quantro · البحث والتطوير في الكم والفيزياء الفلكية · تأسست 2025",
    "hero.h1a": "نسيج",
    "hero.h1b": "الكون",
    "hero.h1c": "يهتز",
    "hero.desc":
      "من كسر تناظر الحقول الكمومية إلى البنى على المقاييس المجرية — نستكشف أعمق طبقات الكون.",
    "hero.b1": "مجالات البحث",
    "hero.b2": "المنهجية",
    "hero.scroll": "مرر",
    "m.planck": "طول بلانك · م",
    "m.age": "العمر الكوني",
    "m.heis": "حد هايزنبرغ",
    "m.higgs": "كتلة بوزون هيغز",
    "e.label": "استكشف",
    "e.h2a": "من",
    "e.h2b": "أين تبدأ؟",
    "e.r.t": "مجالات البحث",
    "e.r.d":
      "ستة تخصصات أساسية: ميكانيكا الكم، النسبية العامة، حقل هيغز، علم الكون، المادة المظلمة والديناميكا الحرارية الكمومية.",
    "e.s.t": "محاكاة مباشرة",
    "e.s.d": "راقب اهتزاز الدالة الموجية — كثافة الاحتمال وعامل الطور في الوقت الفعلي.",
    "e.h.t": "من نحن",
    "e.h.d": "رسالة ورؤية وفلسفة تأسيس مركز بحث وتطوير مستقل.",
    "e.go": "استكشف ←",
    "a.label": "من نحن",
    "a.h2a": "قاعدة",
    "a.h2b": "علمية مستقلة",
    "a.desc":
      "Quantro مركز بحث وتطوير مستقل يجري أبحاثاً معمقة في ميكانيكا الكم والفيزياء الفلكية. تغطي الأعمال طيفاً واسعاً من مقياس بلانك إلى الأفق الكوني.",
    "a.p1t": "البحوث الكمومية",
    "a.p1d": "دراسات نظرية حول الدوال الموجية والتشابك الكمومي ومسائل القياس.",
    "a.p2t": "النمذجة الفيزيائية الفلكية",
    "a.p2d": "تكوين البنى الكونية والمادة المظلمة ونماذج الكون واسع النطاق.",
    "a.p3t": "النظرية والتحليل",
    "a.p3d": "تطوير أطر نظرية أصيلة مبنية على الفيزياء الرياضية.",
    "d.label": "مجالات البحث",
    "d.h2a": "ستة",
    "d.h2b": "تخصصات",
    "d.sub": "أعمال نظرية أصيلة ونمذجة في ستة مجالات بحثية تمتد من الكم إلى الكون.",
    "d.qm.t": "ميكانيكا الكم",
    "d.qm.d": "ازدواجية الموجة والجسيم، تأثير النفق، ونظرية القياس الكمومي.",
    "d.t.sup": "التراكب",
    "d.t.ent": "التشابك",
    "d.gr.t": "النسبية العامة",
    "d.gr.d": "انحناء الزمكان، فيزياء الثقوب السوداء والموجات الثقالية.",
    "d.t.st": "الزمكان",
    "d.t.gw": "فيزياء الموجات الثقالية",
    "d.t.bh": "الثقوب السوداء",
    "d.higgs.t": "حقل هيغز",
    "d.higgs.d": "كسر التناظر، آلية توليد الكتلة، وديناميكا الحقول العددية.",
    "d.t.sb": "كسر التناظر",
    "d.t.vac": "الفراغ",
    "d.t.sc": "حقل عددي",
    "d.cosmo.t": "علم الكون",
    "d.cosmo.d": "الانفجار العظيم، إشعاع الخلفية الكونية ونمذجة البنية واسعة النطاق.",
    "d.t.inf": "التضخم",
    "d.t.de": "الطاقة المظلمة",
    "d.dm.t": "المادة المظلمة",
    "d.dm.d": "منحنيات دوران المجرات، مرشحو WIMP ونماذج الهالة.",
    "d.t.ax": "أكسيون",
    "d.qtd.t": "الديناميكا الحرارية الكمومية",
    "d.qtd.d": "إنتروبيا فون نيومان، نظرية المعلومات والعمليات الحرارية عند الحد الكمومي.",
    "d.t.entr": "إنتروبيا",
    "d.t.inf2": "المعلومات",
    "v.label": "محاكاة مباشرة",
    "v.h2a": "مرئي",
    "v.h2b": "الدالة الموجية",
    "v.wf": "الدالة الموجية",
    "v.prob": "كثافة الاحتمال",
    "v.energy": "الطاقة الكمومية",
    "v.phase": "عامل الطور",
    "m.label": "المنهجية",
    "m.h2a": "عملية",
    "m.h2b": "البحث",
    "m1.t": "تحديد المشكلة",
    "m1.d": "تبدأ كل دورة بحثية بصياغة دقيقة لشذوذ رصدي أو تناقض نظري.",
    "m2.t": "التأطير الرياضي",
    "m2.d": "يُعاد التعبير عن المشكلة في المعادلات التفاضلية أو الطوبولوجيا أو جبر المؤثرات.",
    "m3.t": "التحليل التحليلي والعددي",
    "m3.d": "تُبحث الحلول المغلقة؛ وعندما لا يكفي النهج التحليلي، تدخل المحاكاة العددية.",
    "m4.t": "توليف النتائج",
    "m4.d": "تُقارن النتائج بالأدبيات الموجودة، وتُفحص التناقضات، ويتضح الإسهام الأصيل.",
    "m.panel": "§ المعادلات الأساسية",
    "m.eq.sch": "— معادلة شرودنغر",
    "m.eq.ein": "— معادلة حقل أينشتاين",
    "m.eq.heis": "— عدم يقين هايزنبرغ",
    "m.eq.higgs": "— جهد هيغز (القبعة المكسيكية)",
    "m.eq.vn": "— إنتروبيا فون نيومان",
    "m.note":
      '"الله لا يلعب بالنرد" — لكن ميكانيكا الكم تثبت عكس ذلك. عدم اليقين في صميم الواقع الفيزيائي.',
    "hg.label": "فيزياء هيغز",
    "hg.h2a": "القبعة",
    "hg.h2b": "المكسيكية",
    "hg.desc":
      "جهد V(φ) = −μ²φ² + λφ⁴ لحقل هيغز هو القلب الرياضي لكسر التناظر في الكون. الفراغ الحقيقي ليس عند φ = 0 بل عند ±v — وهذا الكسر هو مصدر كل كتلة.",
    "hg.q1": '"كما قال ابن رشد: المعرفة تبدأ بالملاحظة وتنضج بالعقل."',
    "hg.qc": "— فلسفة Quantro البحثية",
    "f.role": "المؤسس · كبير الباحثين",
    "f.bio":
      "مركز بحث وتطوير مستقل يجري أبحاثاً نظرية أصيلة عند تقاطع ميكانيكا الكم والفيزياء الفلكية. أعمال مكرسة لفهم البنية الأساسية للكون.",
    "f.d1": "ميكانيكا الكم",
    "f.d2": "الفيزياء الفلكية وعلم الكون",
    "f.d3": "فيزياء هيغز",
    "f.d4": "الفيزياء الرياضية",
    "f.label": "الرؤية",
    "f.h2a": "بحث",
    "f.h2b": "يتجاوز",
    "f.h2c": "الحدود",
    "f.desc":
      "تأسس Quantro للتركيز على أسئلة الفيزياء الأساسية بعيداً عن القيود المؤسسية. سد الثغرات النظرية التي تتجاهلها المختبرات الكبرى، وتطوير أطر رياضية أصيلة، والارتقاء بفهمنا للكون هي مهمتنا الأساسية.",
    "f.q1": '"كما قال ابن خلدون: من يريد بناء المستقبل عليه أولاً أن يصفي رؤيته."',
    "f.qc": "— فلسفة Quantro البحثية",
    "b.label": "مدونة البحث",
    "b.h2a": "أحدث",
    "b.h2b": "المقالات",
    "b.loading": "جارٍ تحميل المقالات...",
    "b.desc": "ملاحظات حول ميكانيكا الكم والفيزياء الفلكية والأبحاث الجارية.",
    "b.btn": "✎ إلى المدونة ←",
    "b.back": "← كل المقالات",
    "b.failed": "تعذر تحميل المقالات.",
    "b.none": "لا توجد مقالات بعد.",
    "b.min": "د",
    "b.read": "د قراءة",
    "b.like": "أعجبني",
    "b.comments": "التعليقات",
    "b.commentForm": "اترك تعليقًا",
    "b.name": "اسمك *",
    "b.email": "البريد الإلكتروني (اختياري)",
    "b.commentPh": "تعليقك... *",
    "b.send": "إرسال",
    "b.noComments": "لا توجد تعليقات بعد. كن الأول!",
    "b.loadingC": "جارٍ تحميل التعليقات...",
    "b.failedC": "تعذر تحميل التعليقات.",
    "b.okC": "✓ تم استلام تعليقك وسيُنشر بعد الموافقة.",
    "b.errC": "تعذر الإرسال. حاول مرة أخرى.",
    "b.rateC": "سريع جدًا! حاول بعد 15 دقيقة.",
    "b.errName": "أدخل اسمك وتعليقًا من 3 أحرف على الأقل.",
    "b.reply": "رد",
    "ach.label": "الإنجازات",
    "ach.h2a": "الأول",
    "ach.h2b": "في تركيا",
    "ach.proof.h": "يتم التحقق من الحقائق التي تستند إليها هذه الادعاءات",
    "ach.proof.sub":
      "يُعاد التحقق من الأدلة أدناه كل ليلة. ملاحظة: لا تسجّل أي جهة رسميًا «الأول» — هذه الأدلة تتحقق من الوقائع لا من الأسبقية.",
    "ach.proof.stamp": "{d}/{t} ادعاء مدعوم",
    "ach.proof.load": "جارٍ تحميل الأدلة…",
    "ach.proof.fail": "تعذّر تحميل قائمة الأدلة.",
    "ach.1": "أول مجموعة أدوات تركية مفتوحة المصدر (MIT) متعددة الأدوات في الكم والفيزياء الفلكية.",
    "ach.2": "أول محرك تركي للعشوائية الكمية الحية — متصل بالمصدر الكمي الفيزيائي لـ ANU.",
    "ach.3": "أول مجموعة أدوات ومدونة كمية بـ 8 لغات (TR / EN / FR / ES / IT / RU / KO / AR).",
    "lc.badge": "مجموعة أدوات كمية مفتوحة المصدر (MIT) · 13 أداة",
    "lc.h2a": "جرّب",
    "lc.h2b": "مختبر Quantro",
    "lc.desc": "مولّد العشوائية الكمومية، محاكي الدوائر، حاسبة عمر الكون والمزيد.",
    "lc.btn": "⚗ اذهب إلى المختبر ←",
    "c.label": "اتصل بنا",
    "c.h2a": "لنستكشف",
    "c.h2b": "معاً",
    "c.sub": "تواصل معنا للتعاون البحثي أو النقاشات النظرية أو الحديث عن طبيعة الكون.",
    "c.name": "اسمك",
    "c.email": "بريدك الإلكتروني",
    "c.msg": "رسالتك...",
    "c.submit": "إرسال الرسالة",
    "c.fill": "يرجى ملء جميع الحقول.",
    "c.sending": "جارٍ الإرسال...",
    "c.ok": "تم إرسال رسالتك. شكراً لك.",
    "c.err": "حدث خطأ. يرجى المحاولة مجدداً.",
    "c.net": "خطأ في الاتصال. يرجى المحاولة مجدداً.",
    "cg.center": "المقر",
    "cg.center.val": "قيصري / تركيا",
    "cg.activity": "النشاط",
    "cg.activity.val": "بحث وتطوير",
    "cg.insta": "إنستغرام",
    "ft.copy": "© 2025 مركز Quantro للبحث والتطوير",
    "ft.bug": "أبلغ عن مشكلة / اقترح فكرة →",
  },
};
const LOCALE_MAP = {
  tr: "tr-TR",
  en: "en-US",
  fr: "fr-FR",
  es: "es-ES",
  it: "it-IT",
  ru: "ru-RU",
  ko: "ko-KR",
  ar: "ar-SA",
};
const _u = new URLSearchParams(location.search).get("lang");
let LANG =
  _u && I18N[_u]
    ? _u
    : localStorage.getItem("qlang") && I18N[localStorage.getItem("qlang")]
      ? localStorage.getItem("qlang")
      : "tr";
/* 100-puan sprint genişletmeleri: SSS · istatistikler · bülten · güven (kesintisiz çeviri bloğu) */
const EXT = {
  tr: {
    "faq.label": "Sık Sorulan Sorular",
    "faq.h2a": "Merak",
    "faq.h2b": "Edilenler",
    "faq.q1": "Quantro nedir?",
    "faq.a1":
      "Quantro; kuantum mekaniği ve astrofiziğin kesişiminde bağımsız araştırma yürüten bir ARGE merkezidir. Site, açık kaynak (MIT) araçlar, araştırma notları ve kaynağa bağlı rastgelelik deneyleri sunar.",
    "faq.q2": "Kuantum rastgelelik motoru gerçek mi?",
    "faq.a2":
      "Evet. API, Avustralya Ulusal Üniversitesi'nin (ANU) fiziksel kuantum kaynağına bağlanır; tahmin edilemeyen ölçüm belirsizliğinden gerçek rastgele bayt üretir.",
    "faq.q3": "Araçlar ücretsiz mi?",
    "faq.a3":
      "Evet; tüm araçlar ücretsiz ve MIT lisansıyla açık kaynaktır. Kuantum rastgelelik, devre simülatörü ve 13 interaktif modül içerir.",
    "faq.q4": "Hangi diller destekleniyor?",
    "faq.a4":
      "TR/EN gezinme ve seçili başlıklar için dil desteği vardır; sekiz dil için sözlük dosyaları bulunur. Tüm ekranların ve içeriklerin eşit çeviri kapsamı garanti edilmez.",
    "stat.title": "Topluluk &amp; Kanıt",
    "stat.loading": "Canlı göstergeler yükleniyor…",
    "stat.off": "Canlı göstergeye şu an ulaşılamadı.",
    "stat.stars": "GitHub Yıldızı",
    "stat.forks": "Fork",
    "stat.downloads": "Aylık İndirme (npm)",
    "stat.blog": "Blog Yazısı",
    "nl.title": "Bülten",
    "nl.desc": "Araştırma güncellemelerinde ilk siz olun. Ödünsüz paylaşım; spam yok.",
    "nl.ph": "E-posta adresiniz",
    "nl.btn": "Abone Ol",
    "nl.ok": "✓ Bülten listesine eklendiniz.",
    "nl.processing": "Kaydediliyor…",
    "nl.bad": "Geçerli bir e-posta adresi girin.",
    "nl.err": "Abonelik işlenemedi, lütfen tekrar deneyin.",
    "c.resp": "Yanıt süresi ortalama 48 saat — tüm mesajlar okunur ve değerlendirilir.",
    "ft.ai":
      "İçerik üretiminde yapay zekâ destekli araçlar kullanılabilir; teknik içerik kaynaklarla doğrulanır.",
  },
  en: {
    "faq.label": "FAQ",
    "faq.h2a": "Frequently",
    "faq.h2b": "Asked",
    "faq.q1": "What is Quantro?",
    "faq.a1":
      "Quantro is an independent R&amp;D center at the intersection of quantum mechanics and astrophysics. It offers MIT-licensed tools, research notes and source-dependent randomness experiments.",
    "faq.q2": "Is the quantum randomness engine real?",
    "faq.a2":
      "Yes. The API connects to the Australian National University's (ANU) physical quantum source, producing genuine random bytes from measurement uncertainty.",
    "faq.q3": "Are the tools free?",
    "faq.a3":
      "Yes; all tools are free and open-source (MIT): quantum randomness, circuit simulator and 13 interactive modules.",
    "faq.q4": "Which languages are supported?",
    "faq.a4":
      "TR/EN navigation and selected headings are localized; dictionary files exist for eight languages. Equal translation coverage across all screens and content is not guaranteed.",
    "stat.title": "Community &amp; Proof",
    "stat.loading": "Loading live stats…",
    "stat.off": "Live stats unavailable right now.",
    "stat.stars": "GitHub Stars",
    "stat.forks": "Forks",
    "stat.downloads": "Monthly Downloads (npm)",
    "stat.blog": "Blog Posts",
    "nl.title": "Newsletter",
    "nl.desc": "Be first to research updates. No spam — unsubscribe anytime.",
    "nl.ph": "Your email address",
    "nl.btn": "Subscribe",
    "nl.ok": "✓ You joined the newsletter list.",
    "nl.processing": "Saving…",
    "nl.bad": "Please enter a valid email address.",
    "nl.err": "Could not process subscription, please try again.",
    "c.resp": "Average response time is 48 hours — every message is read and evaluated.",
    "ft.ai":
      "AI-assisted tools may be used in content production; technical content is verified against sources.",
  },
  fr: {
    "faq.label": "FAQ",
    "faq.h2a": "Souvent",
    "faq.h2b": "Demandé",
    "faq.q1": "Qu'est-ce que Quantro ?",
    "faq.a1":
      "Quantro est un centre de R&amp;D indépendant à la croisée de la mécanique quantique et de l'astrophysique : outils libres (MIT), blog en 8 langues et moteur quantique temps réel.",
    "faq.q2": "Le moteur quantique est-il réel ?",
    "faq.a2":
      "Oui. L'API se connecte à la source quantique physique de l'ANU, produisant des octets réellement aléatoires.",
    "faq.q3": "Les outils sont-ils gratuits ?",
    "faq.a3":
      "Oui, tous les outils sont gratuits et open-source (MIT) : hasard quantique, simulateur de circuits et 13 modules.",
    "faq.q4": "Quelles langues ?",
    "faq.a4": "Interface et blog disponibles en 8 langues : TR, EN, FR, ES, IT, RU, KO, AR.",
    "stat.title": "Communauté &amp; Preuve",
    "stat.loading": "Chargement…",
    "stat.off": "Indicateurs indisponibles pour l'instant.",
    "stat.stars": "Étoiles GitHub",
    "stat.forks": "Forks",
    "stat.downloads": "Téléchargements (npm)",
    "stat.blog": "Articles",
    "nl.title": "Newsletter",
    "nl.desc": "Les mises à jour de recherche en avant-première, sans spam.",
    "nl.ph": "Votre adresse e-mail",
    "nl.btn": "S'abonner",
    "nl.ok": "✓ Vous êtes inscrit.",
    "nl.processing": "Enregistrement…",
    "nl.bad": "Veuillez saisir un e-mail valide.",
    "nl.err": "Abonnement impossible, réessayez.",
    "c.resp": "Délai de réponse moyen : 48 h — chaque message est lu.",
    "ft.ai":
      "Des outils d'IA peuvent aider la production de contenu ; le contenu technique est vérifié sur sources.",
  },
  es: {
    "faq.label": "Preguntas Frecuentes",
    "faq.h2a": "Lo Más",
    "faq.h2b": "Preguntado",
    "faq.q1": "¿Qué es Quantro?",
    "faq.a1":
      "Quantro es un centro de I+D independiente entre mecánica cuántica y astrofísica, con herramientas de código abierto (MIT), blog en 8 idiomas y un motor cuántico en vivo.",
    "faq.q2": "¿El motor cuántico es real?",
    "faq.a2":
      "Sí. La API se conecta a la fuente cuántica física de la ANU, generando bytes realmente aleatorios.",
    "faq.q3": "¿Las herramientas son gratis?",
    "faq.a3":
      "Sí, todas son gratuitas y de código abierto: aleatoriedad cuántica, simulador de circuitos y 13 módulos.",
    "faq.q4": "¿Qué idiomas se admiten?",
    "faq.a4": "Interfaz y blog en 8 idiomas: TR, EN, FR, ES, IT, RU, KO, AR.",
    "stat.title": "Comunidad y Prueba",
    "stat.loading": "Cargando…",
    "stat.off": "Indicadores no disponibles.",
    "stat.stars": "Estrellas GitHub",
    "stat.forks": "Forks",
    "stat.downloads": "Descargas (npm)",
    "stat.blog": "Artículos",
    "nl.title": "Boletín",
    "nl.desc": "Novedades de investigación primero, sin spam.",
    "nl.ph": "Tu correo electrónico",
    "nl.btn": "Suscribirse",
    "nl.ok": "✓ Suscrito al boletín.",
    "nl.processing": "Guardando…",
    "nl.bad": "Introduce un correo válido.",
    "nl.err": "No se pudo procesar, inténtalo de nuevo.",
    "c.resp": "Respuesta media en 48 h — cada mensaje se lee.",
    "ft.ai":
      "Pueden usarse herramientas de IA en la producción de contenido; el contenido técnico se verifica con fuentes.",
  },
  it: {
    "faq.label": "FAQ",
    "faq.h2a": "Domande",
    "faq.h2b": "Frequenti",
    "faq.q1": "Cos'è Quantro?",
    "faq.a1":
      "Quantro è un centro di ricerca indipendente tra meccanica quantistica e astrofisica: strumenti open-source (MIT), blog in 8 lingue e un motore quantistico live.",
    "faq.q2": "Il motore quantistico è reale?",
    "faq.a2":
      "Sì. L'API si collega alla sorgente quantistica fisica dell'ANU, generando byte realmente casuali.",
    "faq.q3": "Gli strumenti sono gratuiti?",
    "faq.a3":
      "Sì, tutti gratuiti e open source: casualità quantistica, simulatore di circuiti e 13 moduli.",
    "faq.q4": "Quali lingue?",
    "faq.a4": "Interfaccia e blog in 8 lingue: TR, EN, FR, ES, IT, RU, KO, AR.",
    "stat.title": "Comunità e Prova",
    "stat.loading": "Caricamento…",
    "stat.off": "Indicatori non disponibili.",
    "stat.stars": "Stelle GitHub",
    "stat.forks": "Fork",
    "stat.downloads": "Download (npm)",
    "stat.blog": "Articoli",
    "nl.title": "Newsletter",
    "nl.desc": "Aggiornamenti di ricerca in anteprima, senza spam.",
    "nl.ph": "La tua email",
    "nl.btn": "Iscriviti",
    "nl.ok": "✓ Iscrizione completata.",
    "nl.processing": "Salvataggio…",
    "nl.bad": "Inserisci un'email valida.",
    "nl.err": "Impossibile elaborare, riprova.",
    "c.resp": "Risposta media in 48 ore — ogni messaggio viene letto.",
    "ft.ai":
      "Possibile uso di strumenti IA nella produzione; i contenuti tecnici sono verificati su fonti.",
  },
  ru: {
    "faq.label": "Частые вопросы",
    "faq.h2a": "Часто",
    "faq.h2b": "Спрашивают",
    "faq.q1": "Что такое Quantro?",
    "faq.a1":
      "Quantro — независимый исследовательский центр на стыке квантовой механики и астрофизики: открытые инструменты (MIT), блог на 8 языках и живой квантовый генератор.",
    "faq.q2": "Генератор случаен по-настоящему?",
    "faq.a2":
      "Да. API подключается к физическому квантовому источнику ANU и выдаёт настоящие случайные байты.",
    "faq.q3": "Инструменты бесплатны?",
    "faq.a3":
      "Да, все бесплатны и открыты (MIT): квантовая случайность, симулятор схем и 13 модулей.",
    "faq.q4": "Какие языки?",
    "faq.a4": "Интерфейс и блог на 8 языках: TR, EN, FR, ES, IT, RU, KO, AR.",
    "stat.title": "Сообщество и Доказательства",
    "stat.loading": "Загрузка…",
    "stat.off": "Индикаторы недоступны.",
    "stat.stars": "Звёзды GitHub",
    "stat.forks": "Форки",
    "stat.downloads": "Загрузки (npm)",
    "stat.blog": "Статьи",
    "nl.title": "Рассылка",
    "nl.desc": "Актуальные исследования первыми, без спама.",
    "nl.ph": "Ваш e-mail",
    "nl.btn": "Подписаться",
    "nl.ok": "✓ Вы подписаны.",
    "nl.processing": "Сохранение…",
    "nl.bad": "Укажите корректный e-mail.",
    "nl.err": "Не удалось обработать, попробуйте ещё раз.",
    "c.resp": "Средний ответ — 48 часов; каждое сообщение читается.",
    "ft.ai":
      "В создании контента могут использоваться ИИ-инструменты; технический контент проверяется по источникам.",
  },
  ko: {
    "faq.label": "자주 묻는 질문",
    "faq.h2a": "자주",
    "faq.h2b": "묻는",
    "faq.q1": "Quantro란 무엇인가요?",
    "faq.a1":
      "Quantro는 양자역학과 천체물리학을 잇는 독립 연구 센터로, 오픈소스(MIT) 도구, 8개 언어 블로그, 실시간 양자 난수 엔진을 제공합니다.",
    "faq.q2": "양자 난수 생성은 진짜인가요?",
    "faq.a2": "네. ANU의 물리적 양자 소스에 연결되어 측정 불확실성으로부터 진짜 난수를 생성합니다.",
    "faq.q3": "도구는 무료인가요?",
    "faq.a3": "네, 모두 무료이며 오픈소스입니다: 양자 난수, 회로 시뮬레이터, 13개 모듈.",
    "faq.q4": "지원 언어는?",
    "faq.a4": "인터페이스와 블로그: TR, EN, FR, ES, IT, RU, KO, AR 8개 언어.",
    "stat.title": "커뮤니티와 증거",
    "stat.loading": "불러오는 중…",
    "stat.off": "현재 라이브 통계를 사용할 수 없습니다.",
    "stat.stars": "GitHub 스타",
    "stat.forks": "포크",
    "stat.downloads": "다운로드 (npm)",
    "stat.blog": "블로그 글",
    "nl.title": "뉴스레터",
    "nl.desc": "연구 소식을 가장 먼저 받아보세요. 스팸 없음.",
    "nl.ph": "이메일 주소",
    "nl.btn": "구독",
    "nl.ok": "✓ 구독되었습니다.",
    "nl.processing": "저장 중…",
    "nl.bad": "올바른 이메일을 입력하세요.",
    "nl.err": "처리할 수 없습니다. 다시 시도하세요.",
    "c.resp": "평균 48시간 내 응답 — 모든 메시지를 읽습니다.",
    "ft.ai": "콘텐츠 제작에 AI 도구가 사용될 수 있습니다. 기술 콘텐츠는 출처로 검증됩니다.",
  },
  ar: {
    "faq.label": "الأسئلة الشائعة",
    "faq.h2a": "الأسئلة",
    "faq.h2b": "الشائعة",
    "faq.q1": "ما هو Quantro؟",
    "faq.a1":
      "Quantro مركز أبحاث مستقل عند تقاطع ميكانيكا الكم والفيزياء الفلكية: أدوات مفتوحة المصدر (MIT)، مدونة بثماني لغات، ومولّد عشوائية كمّية حيّ.",
    "faq.q2": "هل المولّد الكمّي حقيقي؟",
    "faq.a2": "نعم، يتصل بمصدر ANU الكمّي الفيزيائي وينتج بايتات عشوائية حقيقية.",
    "faq.q3": "هل الأدوات مجانية؟",
    "faq.a3": "نعم، جميعها مجانية ومفتوحة المصدر: عشوائية كمّية، محاكي دوائر، و13 وحدة.",
    "faq.q4": "ما اللغات المدعومة؟",
    "faq.a4": "الواجهة والمدونة بثماني لغات: TR, EN, FR, ES, IT, RU, KO, AR.",
    "stat.title": "المجتمع والإثبات",
    "stat.loading": "جارٍ التحميل…",
    "stat.off": "المؤشرات غير متاحة حالياً.",
    "stat.stars": "نجوم GitHub",
    "stat.forks": "التفريعات",
    "stat.downloads": "التنزيلات (npm)",
    "stat.blog": "المقالات",
    "nl.title": "النشرة البريدية",
    "nl.desc": "مستجدات الأبحاث أولاً، دون إزعاج.",
    "nl.ph": "بريدك الإلكتروني",
    "nl.btn": "اشترك",
    "nl.ok": "✓ تم الاشتراك.",
    "nl.processing": "جارٍ الحفظ…",
    "nl.bad": "أدخل بريداً صحيحاً.",
    "nl.err": "تعذّرت المعالجة، حاول مجدداً.",
    "c.resp": "متوسط الرد 48 ساعة — تُقرأ كل الرسائل.",
    "ft.ai":
      "قد تُستخدم أدوات الذكاء الاصطناعي في إنتاج المحتوى؛ يُتحقق من المحتوى التقني بالمصادر.",
  },
};
function t(k, ...a) {
  let s = (I18N[LANG] && I18N[LANG][k]) || (EXT[LANG] && EXT[LANG][k]) || I18N.tr[k] || k;
  if (a.length) for (let i = 0; i < a.length; i++) s = s.split("{" + i + "}").join(a[i]);
  return s;
}
function applyLang() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === "ar" ? "rtl" : "ltr";
  const uxTitle = document.body?.dataset.uxTitleKey;
  if (uxTitle) document.title = t(uxTitle);
  const btn = document.getElementById("langbtn");
  if (btn) btn.textContent = LANG === "tr" ? "TR" : LANG.toUpperCase();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  document.querySelectorAll("[data-i18n-text]").forEach((el) => {
    el.textContent = t(el.dataset.i18nText);
  });
  document.querySelectorAll("[data-lang-toggle]").forEach((el) => {
    el.textContent = LANG === "tr" ? "TR" : LANG.toUpperCase();
  });
  document.querySelectorAll(".qtr-lang-btn").forEach((el) => {
    const code = (el.dataset.lang || el.textContent || "").trim().toLowerCase();
    el.classList.toggle("active", code === LANG);
    el.setAttribute("aria-pressed", String(code === LANG));
  });
  const qc = document.getElementById("qc-banner");
  if (qc) {
    const s = qc.querySelector(".qc-text");
    if (s) s.innerHTML = "<strong>" + t("qc.title") + "</strong> — " + t("qc.body");
    const acc = qc.querySelector(".qc-accept");
    if (acc) acc.textContent = t("qc.accept");
    const rej = qc.querySelector(".qc-reject");
    if (rej) rej.textContent = t("qc.reject");
  }
  document.dispatchEvent(new CustomEvent("quantro:language-change", { detail: { lang: LANG } }));
}
function toggleLang() {
  LANG = LANGS_ORDER[(LANGS_ORDER.indexOf(LANG) + 1) % LANGS_ORDER.length];
  localStorage.setItem("qlang", LANG);
  applyLang();
}
function setLang(l) {
  const code = String(l || "").toLowerCase();
  if (!I18N[code]) return;
  LANG = code;
  try {
    localStorage.setItem("qlang", LANG);
  } catch (e) {}
  applyLang();
}
window.setLang = setLang;
applyLang();

/* ══ NAV + MOBILE MENU + REVEAL ══ */
(function () {
  const burger = document.getElementById("burger");
  if (burger) {
    /* ── Dairesel menü: tek kaynaktan (js/nav-data.js) üretilir ── */
    const NAV = window.QUANTRO_NAV || [];
    const ring = document.createElement("div");
    ring.className = "radial";
    ring.id = "radial";
    ring.setAttribute("role", "dialog");
    ring.setAttribute("aria-modal", "true");
    ring.setAttribute("aria-label", "Site menüsü");
    const N = NAV.length;
    NAV.forEach((it, n) => {
      const a = (360 / N) * n - 90;
      const el = document.createElement("a");
      el.className = "ri";
      el.href = it.href;
      el.style.setProperty("--a", a + "deg");
      el.style.setProperty("--i", n);
      el.setAttribute("aria-label", it.t2 || it.t);
      const ic = document.createElement("i");
      ic.textContent = it.i;
      const lb = document.createElement("span");
      lb.textContent = it.t;
      if (it.k) lb.dataset.i18nText = it.k;
      el.append(ic, lb);
      ring.appendChild(el);
    });
    const core = document.createElement("button");
    core.className = "radial-core";
    core.setAttribute("aria-label", "Menüyü kapat");
    core.innerHTML =
      '<svg viewBox="0 0 24 24"><path d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3 6.3-6.3z"/></svg>';
    const holder = document.createElement("div");
    holder.className = "radial-ring";
    holder.append(core);
    const hint = document.createElement("p");
    hint.className = "radial-hint";
    hint.textContent = "Kapatmak için ESC veya ortadaki düğme";
    const bar = document.createElement("div");
    bar.className = "radial-bar";
    const home = document.createElement("a");
    home.className = "rb";
    home.href = "index.html";
    home.textContent = "← Ana Sayfa";
    const lang = document.createElement("button");
    lang.className = "rb";
    lang.dataset.langToggle = "1";
    lang.setAttribute("aria-label", "Dili değiştir");
    lang.textContent = "TR";
    bar.append(home, lang);
    ring.append(holder, hint, bar);
    document.body.appendChild(ring);

    let open = false;
    const setMenu = (on) => {
      open = on;
      ring.classList.toggle("open", on);
      burger.setAttribute("aria-expanded", on ? "true" : "false");
      document.body.style.overflow = on ? "hidden" : "";
      if (on) {
        const f = ring.querySelector(".ri");
        if (f) f.focus();
      } else {
        burger.focus();
      }
    };
    burger.addEventListener("click", () => setMenu(!open));
    core.addEventListener("click", () => setMenu(false));
    lang.addEventListener("click", () => {
      toggleLang();
      setMenu(false);
    });
    ring.addEventListener("click", (e) => {
      if (e.target === ring) setMenu(false);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && open) setMenu(false);
    });
  }

  /* ── Tubelight: üzerine gelinen/aktif öğeye kayan ışık ── */
  const tube = document.getElementById("tubelight");
  const glow = document.getElementById("tlglow");
  if (tube && glow) {
    const items = [...tube.querySelectorAll(".nb, .nav-cta")];
    const place = (el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      const b = tube.getBoundingClientRect();
      glow.style.width = r.width + "px";
      glow.style.transform = "translateX(" + (r.left - b.left - 5) + "px)";
      glow.style.opacity = "1";
    };
    const home = () => place(tube.querySelector(".on") || items[0]);
    items.forEach((el) => {
      el.addEventListener("mouseenter", () => place(el));
      el.addEventListener("focus", () => place(el));
    });
    tube.addEventListener("mouseleave", home);
    /* Açık sayfayı işaretle */
    const cur = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    const act = items.find((e) => (e.getAttribute("href") || "").toLowerCase() === cur);
    if (act) {
      items.forEach((e) => e.classList.remove("on"));
      act.classList.add("on");
    }
    requestAnimationFrame(home);
    addEventListener("resize", home);
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("vis");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
  );
  document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
})();

/* ══ Footer yılı + Başa dön ══ */
(function () {
  var y = document.getElementById("fyear");
  if (y) y.textContent = new Date().getFullYear();
})();
(function () {
  var b = document.getElementById("btt");
  if (!b) return;
  window.addEventListener(
    "scroll",
    function () {
      b.classList.toggle("show", scrollY > 600);
    },
    { passive: true },
  );
  b.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();

/* ══ Çerez Onayı (KVKK 6698) ══ */
(function () {
  var d = window.__qc || {};
  if (d.c && d.c.a !== undefined) return;
  var b = document.createElement("div");
  b.className = "qc-cookie";
  b.id = "qc-banner";
  b.innerHTML =
    '<div class="qc-inner"><div class="qc-text"><strong>' +
    t("qc.title") +
    "</strong> — " +
    t("qc.body") +
    '</div><div class="qc-btns"><button class="qc-btn qc-accept">' +
    t("qc.accept") +
    '</button><button class="qc-btn qc-reject">' +
    t("qc.reject") +
    "</button></div></div>";
  document.body.appendChild(b);
  requestAnimationFrame(function () {
    b.classList.add("show");
  });
  function set(a) {
    try {
      localStorage.setItem("qc_consent", JSON.stringify({ a: a, d: Date.now() }));
    } catch (e) {}
    d.c = { a: a };
    if (a) {
      if (!document.getElementById("qgtag")) {
        var s = document.createElement("script");
        s.id = "qgtag";
        s.async = true;
        s.src = "https://www.googletagmanager.com/gtag/js?id=G-HR4Z4E0JLK";
        document.head.appendChild(s);
      }
      gtag("js", new Date());
      gtag("config", "G-HR4Z4E0JLK");
    }
    b.classList.remove("show");
    setTimeout(function () {
      b.remove();
    }, 300);
  }
  b.querySelector(".qc-accept").onclick = function () {
    set(true);
  };
  b.querySelector(".qc-reject").onclick = function () {
    set(false);
  };
  window.__qcInfo = function () {};
})();

/* ══ Hata raporlama (opsiyonel; arıza olursa sessiz) ══ */
(function () {
  var muteUntil = 0;
  function send(msg, stack) {
    var now = Date.now();
    if (now < muteUntil) return;
    muteUntil = now + 10000; /* en fazla 1 rapor / 10 sn */
    try {
      fetch("/api/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: msg,
          stack: stack,
          page: location.pathname || "",
          lang: (document.documentElement && document.documentElement.lang) || "tr",
        }),
      }).catch(function () {});
    } catch (e) {}
  }
  window.addEventListener("error", function (e) {
    send(e.message || "error", (e.error && e.error.stack) || "");
  });
  window.addEventListener("unhandledrejection", function (e) {
    send(
      "unhandledrejection:" + String((e.reason && e.reason.message) || e.reason || ""),
      (e.reason && e.reason.stack) || "",
    );
  });
})();
