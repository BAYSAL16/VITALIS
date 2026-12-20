// VITALIS ortak veri katmanı — Web, Mobil ve 3D modülleri aynı kimlikleri kullanır.
export interface BodySystem {
  id: string;
  name: string;
  description: string;
  organIds: string[];
}

export interface Organ {
  id: string;
  name: string;
  system: string;
  model: string;
  description: string;
  anatomyParts: string[];
  animationLabel: string;
}

export interface BodyRegion {
  id: string;
  name: string;
  side: "front" | "back";
  possibleCauses: string[];
  relatedOrganId?: string;
  redFlag?: boolean;
}

export interface Article {
  id: string;
  title: string;
  category: string;
  summary: string;
  source: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
}

export const BODY_SYSTEMS: BodySystem[] = [
  {
    id: "cardiovascular",
    name: "Dolaşım Sistemi",
    description: "Kanın, oksijenin ve besinlerin tüm vücuda taşınmasını sağlar.",
    organIds: ["heart"],
  },
  {
    id: "respiratory",
    name: "Solunum Sistemi",
    description: "Oksijenin alınıp karbondioksitin dışarı atılmasını yönetir.",
    organIds: ["lungs"],
  },
  {
    id: "nervous",
    name: "Sinir Sistemi",
    description: "Duyusal algı, hareket ve düşünce süreçlerini koordine eder.",
    organIds: ["brain"],
  },
  {
    id: "musculoskeletal",
    name: "İskelet ve Kas Sistemi",
    description: "Vücut desteği, hareket ve iç organların korunmasını sağlar.",
    organIds: ["knee_joint"],
  },
];

export const ORGANS: Organ[] = [
  {
    id: "heart",
    name: "Kalp",
    system: "cardiovascular",
    model: "heart.glb",
    description: "Kalp, kanı dolaşım sistemine pompalayan kaslı organdır.",
    anatomyParts: ["right_atrium", "left_atrium", "right_ventricle", "left_ventricle"],
    animationLabel: "Kalp Atışı Simülasyonu (72 bpm)",
  },
  {
    id: "lungs",
    name: "Akciğerler",
    system: "respiratory",
    model: "lungs.glb",
    description: "Oksijen ve karbondioksit gaz değişiminin gerçekleştiği solunum organlarıdır.",
    anatomyParts: ["right_lung", "left_lung", "trachea", "bronchi"],
    animationLabel: "Solunum Döngüsü (14 nefes/dk)",
  },
  {
    id: "brain",
    name: "Beyin",
    system: "nervous",
    model: "brain.glb",
    description: "Merkezi sinir sisteminin yönetim merkezidir; hareket, hafıza ve algıyı kontrol eder.",
    anatomyParts: ["frontal_lobe", "parietal_lobe", "cerebellum", "brainstem"],
    animationLabel: "Sinirsel İleti Görünümü",
  },
  {
    id: "knee_joint",
    name: "Diz Eklemi",
    system: "musculoskeletal",
    model: "knee.glb",
    description: "Vücut ağırlığını taşıyan ve bacağın bükülüp açılmasını sağlayan karmaşık eklemdir.",
    anatomyParts: ["patella", "meniscus", "acl_ligament", "femur"],
    animationLabel: "Eklem Hareket Açısı",
  },
];

export const BODY_REGIONS: BodyRegion[] = [
  {
    id: "chest_left",
    name: "Sol Göğüs",
    side: "front",
    relatedOrganId: "heart",
    redFlag: true,
    possibleCauses: [
      "Kas zorlanması (bilgilendirme amaçlı)",
      "Solunum veya dolaşım kaynaklı durumlar — ani baskı, nefes darlığı veya kola yayılan ağrıda acil yardım alın.",
    ],
  },
  {
    id: "knee_left",
    name: "Sol Diz",
    side: "front",
    relatedOrganId: "knee_joint",
    possibleCauses: [
      "Aşırı yüklenme veya tekrarlı hareketlere bağlı hassasiyet",
      "Eklem çevresi yumuşak doku zorlanmaları",
      "Uzun süreli şişlik veya hareket kısıtlılığında sağlık uzmanına başvurun.",
    ],
  },
  {
    id: "head",
    name: "Baş",
    side: "front",
    relatedOrganId: "brain",
    possibleCauses: [
      "Gerginlik tipi baş ağrısı veya ekran yorgunluğu",
      "Susuzluk ve uyku düzensizliği",
    ],
  },
  {
    id: "upper_back",
    name: "Sırt (Üst)",
    side: "back",
    relatedOrganId: "lungs",
    possibleCauses: [
      "Duruş bozukluğu kaynaklı kas gerginliği",
      "Uzun süreli masa başı çalışma",
    ],
  },
  {
    id: "lower_back",
    name: "Bel Bölgesi",
    side: "back",
    possibleCauses: [
      "Günlük yüklenme veya ergonomik olmayan oturma",
      "Bel çevresi kas spazmı",
    ],
  },
];

export const ARTICLES: Article[] = [
  {
    id: "a1",
    title: "Kalbin Dört Odacıklı Yapısı",
    category: "Dolaşım",
    summary: "Sağ ve sol kulakçıklar ile karıncıkların kan pompalama döngüsündeki görevleri.",
    source: "Eğitim amaçlı özet içerik",
  },
  {
    id: "a2",
    title: "Solunum Mekaniği ve Diyafram",
    category: "Solunum",
    summary: "Nefes alma ve verme sırasında göğüs kafesi hacminin nasıl değiştiği.",
    source: "Eğitim amaçlı özet içerik",
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    question: "Oksijenli kanı vücuda pompalayan kalp bölümü hangisidir?",
    options: ["Sağ kulakçık", "Sol karıncık", "Sağ karıncık", "Trakea"],
    answerIndex: 1,
  },
  {
    id: "q2",
    question: "Aşağıdakilerden hangisi solunum sistemine aittir?",
    options: ["Akciğerler", "Patella", "Serebellum", "Menisküs"],
    answerIndex: 0,
  },
];
