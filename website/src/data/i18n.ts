import { captures } from "./captures";
export type Locale = "en" | "tr";

export const copy = {
  en: {
    language: "English",
    nav: { home: "Home", features: "Features", education: "For Education", screenshots: "Screenshots", about: "About", github: "GitHub", openMenu: "Open navigation menu", closeMenu: "Close navigation menu", language: "Language" },
    footer: { explore: "Explore", project: "Project", source: "Source on GitHub ↗", summary: "An independent open-source project exploring a better classroom Linux experience.", disclaimer: "Independent project · Not affiliated with Ubuntu or any education service" },
    home: {
      title: "AtlasOS", description: "AtlasOS is an Ubuntu-based Linux research release for interactive classroom boards, with Atlas Shell and education tools.",
      heroEyebrow: "An independent classroom Linux project", heroTitle: "A calmer Linux experience for the classroom.", heroText: "AtlasOS brings lesson materials, desktop tools and device controls together. This release is frozen for controlled research evaluation.", explore: "Explore AtlasOS", source: "View source on GitHub ↗", scroll: "Scroll to explore",
      revealEyebrow: "A clear place to begin", revealTitle: "Meet the AtlasOS desktop.", revealText: "The working desktop of the school research image.", desktopAlt: "AtlasOS Classic desktop and classroom navigation running in QEMU", desktopTitle: "AtlasOS desktop", desktopCaption: "AtlasOS · QEMU/OVMF virtual session.",
      storyLabel: "The AtlasOS desktop experience", storyPhotoLabel: "AtlasOS installed desktop", storyVersion: "AtlasOS · QEMU/OVMF", story: [
        { eyebrow: "01 · Made for the room", title: "Built around the classroom.", text: "A home screen brings lesson tools and system information into a familiar starting place." },
        { eyebrow: "02 · The everyday tools", title: "Teaching tools, close at hand.", text: "Shortcuts for common classroom tasks sit beside access to the wider Linux desktop." },
        { eyebrow: "03 · Room to focus", title: "Less searching. More teaching.", text: "AtlasOS explores a clearer way to find the next useful action on a shared classroom screen." },
      ],
      classroomEyebrow: "Designed with interactive classrooms in mind", classroomTitle: "A bigger screen deserves a clearer rhythm.", classroomText: "AtlasOS is designed around readable layouts, direct navigation, and touch-friendly thinking. Device support is still being evaluated.", classroomPoints: ["Clear paths to lesson tools", "Visible sound, network, and display state", "A familiar Linux desktop underneath"], classroomAlt: "The real AtlasOS desktop displayed in a presentation frame", classroomCaption: "Decorative frame around a genuine virtual machine capture",
      bootEyebrow: "Before the desktop", bootTitle: "A boot experience built for AtlasOS.", bootText: "Atlas Boot presents UEFI startup choices. The startup screen shown here is from the final school research image.", bootLink: "See the product captures →", bootAlt: "AtlasOS branded Plymouth startup screen", bootCaption: "AtlasOS Plymouth startup screen · captured in QEMU.",
      principlesEyebrow: "A few guiding ideas", principlesTitle: "Technology should make the lesson feel simpler.", principles: [
        { title: "Education first", text: "Start with the routines and tools that make up a classroom day." },
        { title: "Focused interface", text: "Make common actions easier to find, while keeping the desktop flexible." },
        { title: "Open source", text: "Share public documentation, code history and license notices for review." },
        { title: "Designed for large displays", text: "Think about readability and touch from the start; validate support device by device." },
      ],
      openEyebrow: "Built in the open", openTitle: "See how AtlasOS is taking shape.", openText: "Read the public documentation and earlier implementation to understand the project and its current limits.",
      finalEyebrow: "AtlasOS", finalTitle: "The classroom deserves software built with it in mind.", finalText: "Explore the verified captures and documentation for the frozen research release.", finalGallery: "View archived product captures",
    },
    features: {
      title: "Features", description: "Explore Atlas Shell, UEFI and Calamares installation, update recovery, and diagnostic ZIP export in AtlasOS.", eyebrow: "The Atlas experience", heroTitle: "A Linux environment shaped around the lesson.", heroText: "AtlasOS includes the classroom desktop, a Live session and a Calamares Ext4/UEFI installer. Hardware compatibility is evaluated per device.",
      rows: [
        { eyebrow: "01 · Before class begins", title: "Atlas Shell on the classroom screen.", text: "The Qt/QML desktop puts a lesson dashboard, app launcher, dock, file browser, PDF viewer, and whiteboard next to sound, network, and display controls. It also has a display mode for interactive boards.", link: "View the actual desktop capture →", imageAlt: "Real AtlasOS installed desktop with classroom navigation, resources, lesson tools, and system status", imageTitle: "AtlasOS installed desktop", caption: "AtlasOS · QEMU/OVMF.", image: "/AtlasOS/images/product/atlasos/desktop.webp" },
        { eyebrow: "02 · A distinct boot identity", title: "UEFI startup and disk installation.", text: "Atlas Boot Manager uses Rust and hands off to GRUB. The AtlasOS Calamares profile targets UEFI and Ext4, with disk and EFI System Partition checks before installation.", link: "View the Plymouth startup capture →", imageAlt: "AtlasOS Plymouth startup", imageTitle: "AtlasOS · Plymouth", caption: "AtlasOS Plymouth startup screen · QEMU/OVMF.", image: "/AtlasOS/images/product/atlasos/startup.webp" },
      ], boundaryEyebrow: "Update recovery and diagnostics", boundary: "AtlasOS separates signed AtlasOS application updates from a restricted set of approved Ubuntu updates. Applying an update requires technical authorization. Automatic kernel and boot updates are outside this release scope.",
    },
    education: {
      title: "For Education", description: "Explore the Education Browser, Materials Center for grades 9–12, and school account roles in AtlasOS.", eyebrow: "For the people in the room", heroTitle: "Built around the classroom day.", heroText: "The AtlasOS desktop is designed around the teacher, student and technical roles.",
      sectionEyebrow: "A classroom-minded direction", sectionTitle: "Three roles in the school profile.", sectionText: "The installed test profile assigns classroom tools and maintenance actions according to the session role.", principles: [
        { title: "Teacher", text: "Opens lesson tools, classroom resources, files, and presentation apps." },
        { title: "Student", text: "Opens learning tools and materials in a restricted session. Maintenance actions require technical authorization." },
        { title: "Atlas Teknik", text: "Reviews update and recovery status, authorizes supported maintenance actions, and exports diagnostic ZIPs." },
      ],
      imageAlt: "AtlasOS Materials Center with grade and subject navigation", imageTitle: "AtlasOS Materials Center", imageCaption: "AtlasOS · QEMU/OVMF capture.",
      nextEyebrow: "Classroom resources", nextTitle: "Classroom applications", nextText1: "Atlas Browser opens education resources and can direct selected links to Chrome when installed. The Materials Center organizes resources by grade and subject.", nextText2: "Atlas Paper opens PDFs in a lesson view. Atlas Media plays supported local files. Atlas Kalem, based on Pardus Kalem, adds a whiteboard and transparent annotation. Comparative study results are pending.", ctaTitle: "Follow the work in the open.", ctaText: "Read the roadmap and source to see how the project is progressing.", cta: "View the roadmap ↗",
    },
    screenshots: {
      title: "Screenshots", description: "Authentic AtlasOS product captures from its desktop and UEFI boot experience.", eyebrow: "AtlasOS capture archive", heroTitle: "AtlasOS in use.", heroText: "Real AtlasOS captures. Captions identify the virtual environment and any special QA entry point.",
      captures: captures.en, footnote: "All current captures are from QEMU/OVMF. Virtual screenshots do not establish physical board compatibility.",
    },
    about: {
      title: "About", description: "Learn about the goals, principles, and technology behind the independent AtlasOS project.", eyebrow: "An independent open project", heroTitle: "About AtlasOS.", heroText: "AtlasOS is an independent Ubuntu-based Linux project for interactive classroom boards. The frozen research release includes Live USB sessions and a Calamares Ext4/UEFI installation profile.",
      goalEyebrow: "Our goal", goalTitle: "Make classroom computing feel more focused.", goal1: "AtlasOS brings lesson tools, educational resources, system controls, and technical support into one classroom desktop.", goal2: "Atlas Shell uses Qt 6, QML, and PySide6. Atlas Boot Manager is a Rust UEFI application. Atlas Kalem is based on Pardus Kalem and is included in AtlasOS.", goalLink: "Explore the source ↗", independent: "Independent project", aside: "Built around a simple idea: make classroom computing feel more focused.",
      stackEyebrow: "Technology stack", stackTitle: "Built on familiar foundations.", stackText: "AtlasOS combines open-source desktop, boot, and installation components.", stack: ["Ubuntu Live", "Calamares", "Qt 6 / QML", "Python / PySide6", "Rust UEFI app", "GRUB backend", "Plymouth", "XFCE session"],
      openEyebrow: "Open and transparent", openTitle: "Built in the open, with clear limits.", openText: "The public AtlasOS project files covered by the root MIT license retain it. Atlas Kalem (Pardus Kalem) is GPL-3.0-or-later. Ubuntu and other components retain their own terms.", benefitTitle: "Frozen research release", benefitText: "The research release is frozen. Public documentation identifies tested behavior and open limitations.", benefitLink: "See the roadmap →",
    },
    download: {
      title: "Availability", description: "Public download and controlled evaluation status for AtlasOS.", eyebrow: "Release status", heroTitle: "AtlasOS", heroText: "The frozen research release is used for controlled evaluation. No public ISO is available.",
      statusEyebrow: "Public downloads", statusTitle: "Public ISO download unavailable", statusText: "The public repository hosts documentation, website sources and historical implementation. The build inputs and the evaluation image are maintained separately.", source: "Open the public repository ↗", releaseRecord: "Read the technical release record ↗", note: "The technical record identifies the final image, its SHA-256 and the scope of acceptance.", nextEyebrow: "Research release", nextTitle: "What is available for review", nextText: "The gallery shows AtlasOS running in QEMU/OVMF. The project operator also verified branding, whiteboard colors, startup, shutdown and general operation on one Lenovo test computer. Physical multi-touch acceptance for Atlas Paper is pending.",
    },
    community: {
      title: "Community", description: "Join the open AtlasOS project on GitHub, explore its code, and report reproducible issues.", eyebrow: "The project is open", heroTitle: "Be part of the work.", heroText: "Use the public project repository for documentation and reproducible issue reports. Do not attach device IDs, credentials or school records.",
      cards: [
        { title: "GitHub repository ↗", text: "Browse AtlasOS source code, project documentation, and development history.", key: "repo" },
        { title: "Report an issue ↗", text: "Share a reproducible bug report or suggest a focused improvement.", key: "issues" },
        { title: "Project roadmap ↗", text: "Read what is implemented, what is being explored, and what remains planned.", key: "roadmap" },
      ], helpful: "Helpful reports", helpfulTitle: "Details make feedback actionable.", helpfulText: "Include the AtlasOS version, ISO checksum if known, device model, boot mode, display resolution, Live or installed state, and steps to reproduce. Review diagnostic ZIP contents before attaching them and remove private identifiers or student information.", ctaTitle: "Start with the code.", ctaText: "AtlasOS is an independent project. Its public documentation and historical code are on GitHub.", cta: "Open AtlasOS on GitHub ↗",
    },
    notFound: { title: "Page not found", description: "The page you requested could not be found on AtlasOS.", heading: "This page wandered off.", text: "The page may have moved or the link may be out of date. Let’s get you back to the AtlasOS home page.", home: "Go to home" },
  },
  tr: {
    language: "Türkçe",
    nav: { home: "Ana sayfa", features: "Özellikler", education: "Eğitim için", screenshots: "Ekran görüntüleri", about: "Hakkında", github: "GitHub", openMenu: "Gezinme menüsünü aç", closeMenu: "Gezinme menüsünü kapat", language: "Dil" },
    footer: { explore: "Keşfet", project: "Proje", source: "GitHub kaynak kodu ↗", summary: "Sınıflar için daha iyi bir Linux deneyimini araştıran bağımsız, açık kaynaklı bir proje.", disclaimer: "Bağımsız proje · Ubuntu veya herhangi bir eğitim hizmetiyle bağlantılı değildir" },
    home: {
      title: "AtlasOS", description: "AtlasOS, etkileşimli tahtalar için Atlas Shell ve ders araçları içeren Ubuntu tabanlı bir Linux araştırma sürümüdür.",
      heroEyebrow: "Bağımsız bir sınıf Linux projesi", heroTitle: "Sınıflar için daha sade bir Linux deneyimi.", heroText: "AtlasOS ders materyallerini, masaüstü araçlarını ve aygıt kontrollerini bir araya getirir. Bu sürüm kontrollü araştırma için donduruldu.", explore: "AtlasOS’u keşfet", source: "GitHub’da kaynak kodu ↗", scroll: "Keşfetmek için kaydır",
      revealEyebrow: "Güne başlamak için açık bir alan", revealTitle: "AtlasOS masaüstüyle tanışın.", revealText: "Okul araştırma görüntüsünün çalışan masaüstü.", desktopAlt: "QEMU’da çalışan AtlasOS Classic masaüstü ve sınıf gezinmesi", desktopTitle: "AtlasOS masaüstü", desktopCaption: "AtlasOS · QEMU/OVMF sanal oturumu.",
      storyLabel: "AtlasOS masaüstü deneyimi", storyPhotoLabel: "Kurulu AtlasOS masaüstü", storyVersion: "AtlasOS · QEMU/OVMF", story: [
        { eyebrow: "01 · Sınıf için", title: "Sınıf düzenine göre tasarlandı.", text: "Ders araçları ve sistem bilgileri, güne alışıldık bir başlangıç ekranıyla başlamanızı sağlar." },
        { eyebrow: "02 · Günlük araçlar", title: "Ders araçları elinizin altında.", text: "Sık kullanılan sınıf işleri için kısayollar, Linux masaüstüne erişimle yan yana durur." },
        { eyebrow: "03 · Derse odaklanın", title: "Daha az arayın, daha çok öğretin.", text: "AtlasOS, ortak kullanılan sınıf ekranında sıradaki işe daha kolay ulaşmanın yollarını araştırıyor." },
      ],
      classroomEyebrow: "Etkileşimli sınıflar düşünülerek tasarlanıyor", classroomTitle: "Büyük ekranlar için daha anlaşılır bir düzen.", classroomText: "AtlasOS okunaklı yerleşimleri, doğrudan gezinmeyi ve dokunmatik kullanımı gözetiyor. Cihaz uyumluluğu değerlendirilmeye devam ediyor.", classroomPoints: ["Ders araçlarına açık erişim", "Ses, ağ ve ekran durumunun görünürlüğü", "Alışıldık Linux masaüstü temeli"], classroomAlt: "Sunum çerçevesindeki gerçek AtlasOS masaüstü", classroomCaption: "Gerçek sanal makine görüntüsünün etrafındaki dekoratif çerçeve",
      bootEyebrow: "Masaüstünden önce", bootTitle: "AtlasOS için tasarlanmış bir açılış deneyimi.", bootText: "Atlas Boot UEFI başlatma seçeneklerini sunar. Buradaki açılış ekranı nihai okul araştırma görüntüsünden alındı.", bootLink: "Ürün görüntülerini inceleyin →", bootAlt: "AtlasOS Plymouth açılış ekranı", bootCaption: "AtlasOS Plymouth açılış ekranı · QEMU görüntüsü.",
      principlesEyebrow: "Birkaç temel yaklaşım", principlesTitle: "Teknoloji, dersi daha anlaşılır kılmalı.", principles: [
        { title: "Önce eğitim", text: "Sınıf gününü oluşturan rutinlerden ve araçlardan başlayın." },
        { title: "Odaklı arayüz", text: "Masaüstünün esnekliğini korurken sık kullanılan işleri kolay bulunur kılın." },
        { title: "Açık kaynak", text: "Kamusal belgeleri, kod geçmişini ve lisans bildirimlerini incelemeye açık tutun." },
        { title: "Büyük ekranlara uygun", text: "Okunabilirliği ve dokunmatik kullanımı en baştan düşünün; uyumluluğu her cihazda ayrı doğrulayın." },
      ],
      openEyebrow: "Açık geliştirme", openTitle: "AtlasOS’un gelişimini takip edin.", openText: "Projenin durumunu ve sınırlarını kamuya açık belgelerden ve önceki uygulama kodundan inceleyin.",
      finalEyebrow: "AtlasOS", finalTitle: "Sınıflar, ihtiyaçları düşünülerek geliştirilmiş yazılımları hak ediyor.", finalText: "Araştırma görüntüsünün gerçek ekran görüntülerini ve belgelerini inceleyin.", finalGallery: "Arşivdeki ürün görüntüleri",
    },
    features: {
      title: "Özellikler", description: "AtlasOS’ta Atlas Shell, UEFI ve Calamares kurulumu, güncelleme kurtarma ve tanılama ZIP’i.", eyebrow: "Atlas deneyimi", heroTitle: "Dersin akışına göre şekillenen bir Linux ortamı.", heroText: "AtlasOS sınıf masaüstünü, Live oturumu ve Calamares Ext4/UEFI kurulumunu içerir. Donanım uyumluluğu cihaz bazında değerlendiriliyor.",
      rows: [
        { eyebrow: "01 · Ders başlamadan önce", title: "Sınıf ekranında Atlas Shell.", text: "Qt/QML masaüstü ders panosunu, uygulama başlatıcıyı, dock’u, dosya yöneticisini, PDF görüntüleyiciyi ve beyaz tahtayı ses, ağ ve ekran denetimleriyle bir araya getiriyor. Etkileşimli tahtalar için bir ekran modu da bulunuyor.", link: "Gerçek masaüstü görüntüsünü inceleyin →", imageAlt: "Sınıf gezinmesini, kaynakları, ders araçlarını ve sistem durumunu gösteren gerçek kurulu AtlasOS masaüstü", imageTitle: "Kurulu AtlasOS masaüstü", caption: "QEMU/OVMF üzerinde çalışan AtlasOS’tan gerçek görüntü.", image: "/AtlasOS/images/product/atlasos/desktop.webp" },
        { eyebrow: "02 · Kendine özgü açılış", title: "UEFI açılışı ve diske kurulum.", text: "Rust ile geliştirilen Atlas Boot Manager, açılışı GRUB’a devrediyor. AtlasOS Calamares kurulum profili UEFI ve Ext4’ü hedefliyor. Kurulumdan önce hedef disk ve EFI Sistem Bölümü denetleniyor.", link: "Plymouth açılış görüntüsünü inceleyin →", imageAlt: "AtlasOS Plymouth açılışı", imageTitle: "AtlasOS · Plymouth", caption: "AtlasOS Plymouth açılış ekranı · QEMU/OVMF.", image: "/AtlasOS/images/product/atlasos/startup.webp" },
      ], boundaryEyebrow: "Güncelleme, kurtarma ve tanılama", boundary: "AtlasOS, imzalı AtlasOS uygulama güncellemelerini onaylanmış ve sınırlı Ubuntu güncellemelerinden ayrı yönetir. Uygulama için Atlas Teknik onayı gerekir. Kernel ve açılış düzeyi güncellemeler otomatik kapsama girmez.",
    },
    education: {
      title: "Eğitim için", description: "AtlasOS’ta Eğitim Tarayıcısı, 9–12. sınıf Materyal Merkezi ve okul hesabı rolleri.", eyebrow: "Sınıftaki herkes için", heroTitle: "Sınıf gününün akışına göre geliştiriliyor.", heroText: "AtlasOS masaüstü öğretmen, öğrenci ve Atlas Teknik rollerini destekler.",
      sectionEyebrow: "Sınıfı gözeten bir yaklaşım", sectionTitle: "Okul profilinde üç kullanıcı rolü.", sectionText: "Kurulu test profilinde ders araçlarına ve bakım işlemlerine erişim oturum rolüne göre belirleniyor.", principles: [
        { title: "Öğretmen", text: "Ders araçlarına, sınıf kaynaklarına, dosyalara ve sunum uygulamalarına erişir." },
        { title: "Öğrenci", text: "Öğrenme araçlarına ve materyallere kısıtlı bir oturumdan erişir. Bakım işlemleri teknik yetki gerektirir." },
        { title: "Atlas Teknik", text: "Güncelleme ve kurtarma durumunu inceler, desteklenen bakım işlemlerini onaylar ve tanılama ZIP’i dışa aktarır." },
      ],
      imageAlt: "Sınıf düzeyi ve ders gezinmesiyle AtlasOS Materyal Merkezi", imageTitle: "AtlasOS Materyal Merkezi", imageCaption: "AtlasOS · QEMU/OVMF görüntüsü.",
      nextEyebrow: "Ders kaynakları", nextTitle: "Sınıfta kullanılan uygulamalar", nextText1: "Atlas Browser eğitim kaynaklarını açar ve kuruluysa seçili bağlantıları Chrome’a yönlendirebilir. Materyal Merkezi kaynakları sınıfa ve derse göre düzenler.", nextText2: "Atlas Paper PDF’leri ders görünümünde açar. Atlas Media desteklenen yerel dosyaları oynatır. Pardus Kalem tabanlı Atlas Kalem beyaz tahta ve saydam çizim sunar. Karşılaştırmalı araştırma sonuçları henüz tamamlanmadı.", ctaTitle: "Geliştirmeyi açıkça takip edin.", ctaText: "Projenin ilerleyişini yol haritasından ve kaynak kodundan inceleyin.", cta: "Yol haritası ↗",
    },
    screenshots: {
      title: "Ekran görüntüleri", description: "AtlasOS masaüstü ve UEFI açılış deneyiminden gerçek ürün görüntüleri.", eyebrow: "AtlasOS görüntü arşivi", heroTitle: "AtlasOS kullanımda.", heroText: "Çalışan AtlasOS görüntüleri. Açıklamalarda sanal ortam ve varsa özel kontrollü test başlatma yöntemi belirtilir.",
      captures: captures.tr, footnote: "Güncel görüntüler QEMU/OVMF oturumlarından alındı. Fiziksel tahta uyumluluğu bu görüntülerle doğrulanmaz.",
    },
    about: {
      title: "Hakkında", description: "Bağımsız AtlasOS projesinin amaçlarını, ilkelerini ve kullandığı teknolojileri öğrenin.", eyebrow: "Bağımsız ve açık bir proje", heroTitle: "AtlasOS hakkında.", heroText: "AtlasOS, etkileşimli tahtalar için geliştirilen bağımsız, Ubuntu tabanlı bir Linux projesidir. Dondurulmuş araştırma sürümü Live USB oturumu ve Calamares Ext4/UEFI kurulum profili içerir.",
      goalEyebrow: "Amacımız", goalTitle: "Sınıfta bilgisayar kullanımını daha odaklı hâle getirmek.", goal1: "AtlasOS, ders araçlarını, eğitim kaynaklarını, sistem denetimlerini ve teknik destek araçlarını tek sınıf masaüstünde topluyor.", goal2: "Atlas Shell, Qt 6, QML ve PySide6 kullanır. Atlas Boot Manager, Rust ile geliştirilen bir UEFI uygulamasıdır. Pardus Kalem tabanlı Atlas Kalem, AtlasOS ile birlikte gelir.", goalLink: "Kaynak kodunu inceleyin ↗", independent: "Bağımsız proje", aside: "Sınıfta bilgisayar kullanımını daha odaklı hâle getirme fikriyle geliştiriliyor.",
      stackEyebrow: "Teknoloji altyapısı", stackTitle: "Tanıdık temeller üzerinde.", stackText: "AtlasOS, açık kaynak masaüstü, açılış ve kurulum bileşenlerini bir araya getirir.", stack: ["Ubuntu Live", "Calamares", "Qt 6 / QML", "Python / PySide6", "Rust UEFI uygulaması", "GRUB arka ucu", "Plymouth", "XFCE oturumu"],
      openEyebrow: "Açık ve şeffaf", openTitle: "Geliştirme açık, sınırlar net.", openText: "Kök MIT lisansı kapsamındaki kamusal AtlasOS dosyaları bu lisansı korur. Pardus Kalem tabanlı Atlas Kalem GPL-3.0-or-later kapsamındadır. Ubuntu ve diğer bileşenler kendi koşullarını korur.", benefitTitle: "Dondurulmuş araştırma sürümü", benefitText: "Araştırma sürümü donduruldu. Kamuya açık belgeler test edilen davranışları ve açık sınırlamaları kaydeder.", benefitLink: "Yol haritasına göz atın →",
    },
    download: {
      title: "Erişim durumu", description: "AtlasOS indirme ve kontrollü değerlendirme durumu.", eyebrow: "Sürüm durumu", heroTitle: "AtlasOS", heroText: "Dondurulmuş araştırma sürümü kontrollü değerlendirme için kullanılıyor. Herkese açık ISO indirmesi bulunmuyor.",
      statusEyebrow: "Herkese açık indirmeler", statusTitle: "Herkese açık ISO indirmesi yok", statusText: "Kamusal depo belgeleri, web sitesi kaynaklarını ve önceki uygulama kodunu barındırır. Derleme girdileri ve değerlendirme ISO’su ayrı tutulur.", source: "Kamusal depoyu açın ↗", releaseRecord: "Teknik sürüm kaydını okuyun ↗", note: "Teknik kayıtta nihai ISO’nun kimliği, SHA-256 değeri ve kabul kapsamı yer alıyor.", nextEyebrow: "Araştırma sürümü", nextTitle: "İncelenebilecek kanıtlar", nextText: "Galeri, QEMU/OVMF üzerinde çalışan AtlasOS’u gösteriyor. Proje operatörü bir Lenovo test bilgisayarında markalamayı, beyaz tahta renklerini, açılışı, kapanışı ve genel işleyişi doğruladı. Atlas Paper’ın fiziksel çoklu dokunmatik kabulü bekliyor.",
    },
    community: {
      title: "Topluluk", description: "Açık AtlasOS projesine GitHub üzerinden katılın, kodu inceleyin ve tekrarlanabilir sorunları bildirin.", eyebrow: "Proje herkese açık", heroTitle: "Geliştirmeye katılın.", heroText: "Belgelere ve tekrarlanabilir hata bildirimlerine kamusal depodan ulaşın. Cihaz kimliği, kimlik bilgisi veya okul kaydı eklemeyin.",
      cards: [
        { title: "GitHub deposu ↗", text: "AtlasOS kaynak koduna, proje belgelerine ve geliştirme geçmişine göz atın.", key: "repo" },
        { title: "Sorun bildirin ↗", text: "Tekrarlanabilir hata bildirin veya belirli bir iyileştirme önerin.", key: "issues" },
        { title: "Proje yol haritası ↗", text: "Nelerin hazır olduğunu, nelerin araştırıldığını ve nelerin planlandığını görün.", key: "roadmap" },
      ], helpful: "Yararlı bildirimler", helpfulTitle: "Ayrıntılar geri bildirimi işe yarar kılar.", helpfulText: "Sürümü, biliniyorsa ISO özetini, cihaz modelini, açılış modunu, ekran çözünürlüğünü, Live veya kurulu sistem durumunu ve tekrarlama adımlarını paylaşın. Tanılama ZIP’ini eklemeden önce içeriğini inceleyip özel tanımlayıcıları ve öğrenci bilgilerini çıkarın.", ctaTitle: "Kodla başlayın.", ctaText: "AtlasOS, GitHub’da açık biçimde geliştirilen bağımsız bir projedir.", cta: "AtlasOS’u GitHub’da açın ↗",
    },
    notFound: { title: "Sayfa bulunamadı", description: "İstenen AtlasOS sayfası bulunamadı.", heading: "Bu sayfa yerini kaybetmiş.", text: "Sayfa taşınmış veya bağlantı güncelliğini yitirmiş olabilir. AtlasOS ana sayfasına dönelim.", home: "Ana sayfaya dön" },
  },
} as const;

export function localeFromPath(pathname: string): Locale {
  return /(?:^|\/)tr(?:\/|$)/.test(pathname.replace(/^\/AtlasOS/, "")) ? "tr" : "en";
}

export function localizedPath(pathname: string, target: Locale): string {
  const path = pathname.replace(/^\/AtlasOS/, "") || "/";
  if (path === "/404.html" || path === "/404/" || path === "/tr/404/" || path === "/tr/404") return target === "tr" ? "/AtlasOS/tr/404/" : "/AtlasOS/404.html";
  const englishPath = path.replace(/^\/tr(?=\/|$)/, "") || "/";
  if (target === "en") return `/AtlasOS${englishPath}`;
  return `/AtlasOS/tr${englishPath === "/" ? "/" : englishPath}`;
}
