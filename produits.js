/* =====================================================================
   SAHARA BEAUTY : tout ce qui se modifie facilement est dans ce fichier.
   ===================================================================== */

const CONFIG = {
  // Numéro WhatsApp au format international, sans + ni espaces. Exemple : "2126XXXXXXXX"
  // Tant qu'il est vide, les commandes partent vers les messages Instagram.
  whatsapp: "",
  instagram: "sahara.beauty_ma",
  livraisonGratuite: 300, // en dirhams
};

/* Un produit :
   id     : nom unique (sans espaces)
   img    : photo dans le dossier images/
   prix   : en dirhams, ou null pour afficher « Prix sur demande »
   promo  : true pour l'étiquette « Promotion » et la première rangée
   ancien : (facultatif) ancien prix, affiché barré
   cat    : hammam | visage | corps | cheveux | saveurs | pack            */
const PRODUITS = [
  // --- Promotions ---
  { id: "savon-nila", img: "savon-nila.webp", prix: 20, promo: true, cat: "hammam",
    fr: ["Savon beldi à la nila", "Le savon noir du hammam, à la nila du Sahara."],
    ar: ["صابون بلدي بالنيلة", "صابون الحمام البلدي بالنيلة الصحراوية."] },
  { id: "savon-aker", img: "savon-aker.webp", prix: 20, promo: true, cat: "hammam",
    fr: ["Savon beldi à l'aker fassi", "Prépare la peau au gommage avec le gant kessa."],
    ar: ["صابون بلدي بالعكر الفاسي", "كيوجد البشرة للتقشير بالكيس المغربي."] },
  { id: "masque-escargot", img: "masque-escargot.webp", prix: 25, promo: true, cat: "visage", pos: "30% 50%",
    fr: ["Masque escargot et wadaa", "Masque visage, pot de 200 g."],
    ar: ["قناع الودعة والحلزون", "قناع للوجه، علبة 200 غرام."] },
  { id: "serum", img: "serum.webp", prix: 40, promo: true, cat: "visage", pos: "30% 50%",
    fr: ["Sérum visage", "Au choix : encens ou bave d'escargot."],
    ar: ["سيروم للوجه", "على حساب اختيارك: اللبان أو الحلزون."] },

  // --- Packs ---
  { id: "pack-royal", img: "pack-royal.webp", prix: null, cat: "pack",
    fr: ["Pack Soins Royal", "Masque escargot et wadaa, sérum et gel nettoyant au coquillage."],
    ar: ["باقة العناية الملكية", "قناع الودعة والحلزون، سيروم وجل منظف بالودعة."] },
  { id: "pack-rose", img: "pack-rose.webp", prix: null, cat: "pack",
    fr: ["Pack Rose", "Gel nettoyant à la rose et déodorant, en coffret."],
    ar: ["باك الورد", "جل منظف بالورد ومزيل العرق، فعلبة هدية."] },
  { id: "pack-nila", img: "pack-nila.webp", prix: null, cat: "pack",
    fr: ["Pack Hammam Nila", "Tabrima, savon beldi et gommage, tous à la nila."],
    ar: ["باك الحمام بالنيلة", "تبريمة، صابون بلدي ومقشر، كلهم بالنيلة."] },

  // --- Catalogue ---
  { id: "nila", img: "nila.webp", prix: 25, cat: "visage", pos: "8% 50%",
    fr: ["Nila marocaine", "Poudre bleue pour vos masques visage et corps."],
    ar: ["النيلة المغربية", "بودرة زرقاء لأقنعة الوجه والجسم."] },
  { id: "huile-rose", img: "huile-rose.webp", prix: 22, cat: "corps",
    fr: ["Huile de rose", "En spray, au parfum doux et apaisant."],
    ar: ["زيت الورد", "بخاخ برائحة زكية ومهدئة."] },
  { id: "coco", img: "coco.webp", prix: 35, cat: "cheveux",
    fr: ["Huile de coco", "Nourrit les cheveux et adoucit la peau."],
    ar: ["زيت جوز الهند", "تغذية للشعر ونعومة للبشرة."] },
  { id: "savonnette-nila", img: "savonnette-nila.webp", prix: 15, cat: "corps",
    fr: ["Savonnette à la nila bleue", "Le pain de savon pour tous les jours."],
    ar: ["صابون النيلة الزرقاء", "قطعة صابون للاستعمال اليومي."] },
  { id: "creme-rose", img: "creme-rose.webp", prix: null, cat: "corps",
    fr: ["Crème hydratante à la rose", "Une crème onctueuse pour une peau douce."],
    ar: ["كريم مرطب بالورد", "كريم ناعم لبشرة رطبة."] },
  { id: "savon-herbes", img: "savon-herbes.webp", prix: null, cat: "hammam", pos: "50% 90%",
    fr: ["Savon beldi aux herbes", "À associer à la tabrima aux herbes."],
    ar: ["صابون بلدي بالأعشاب", "كيجي مزيان مع التبريمة بالأعشاب."] },
  { id: "eau-rose", img: "eau-rose.webp", prix: null, cat: "visage", pos: "50% 75%",
    fr: ["Eau de rose distillée", "La touche fraîcheur du matin et du soir."],
    ar: ["ماء الورد المقطر", "لمسة منعشة فالصباح والعشية."] },
  { id: "elixir-rose", img: "elixir-rose.webp", prix: null, cat: "visage", pos: "50% 70%",
    fr: ["Huile de soin à la rose", "Flacon doré avec vaporisateur."],
    ar: ["زيت العناية بالورد", "قارورة ذهبية ببخاخ."] },
  { id: "marzouga", img: "marzouga.webp", prix: null, cat: "cheveux",
    fr: ["Marzouga, 10 huiles", "Argan, ricin, nigelle, coco… pour les cheveux."],
    ar: ["مرزوكة، 10 زيوت", "أركان، خروع، حبة سوداء، كوك… للشعر."] },
  { id: "henne", img: "henne.webp", prix: null, cat: "cheveux", pos: "50% 40%",
    fr: ["Henné pour cheveux", "Henné en poudre."],
    ar: ["حناء للشعر", "حناء بودرة."] },
  { id: "gel-douche", img: "gel-douche.webp", prix: null, cat: "corps",
    fr: ["Gel douche", "Au choix : rose ou fruits."],
    ar: ["جيل دوش", "على حساب اختيارك: الورد أو الفواكه."] },
  { id: "mokhmaria", img: "mokhmaria.webp", prix: null, cat: "corps",
    fr: ["Mokhmaria à la grenade", "Le parfum en crème, chaud et fruité."],
    ar: ["مخمرية الرمان", "عطر كريمي برائحة الرمان."] },
  { id: "khol", img: "khol.webp", prix: null, cat: "visage",
    fr: ["Khôl Al Madina", "Khôl noir ithmid."],
    ar: ["كحل المدينة", "إثمد أسود."] },
  { id: "blanchit", img: "blanchit.webp", prix: null, cat: "visage", pos: "50% 25%",
    fr: ["Blanchit dent", "Poudre pour les dents, charbon et clou de girofle."],
    ar: ["مبيض الأسنان", "بالفحم والقرنفل."] },
  { id: "tahlaout", img: "tahlaout.webp", prix: null, cat: "saveurs", pos: "50% 60%",
    fr: ["Tahlaout", "Sirop de dattes, avec du lait ou du pain."],
    ar: ["تحلاوت", "دبس التمر، مع الحليب أو الخبز."] },
  { id: "the", img: "the.webp", prix: null, cat: "saveurs", pos: "60% 50%",
    fr: ["Thé Nesma sahraoui", "Le thé du désert, à partager."],
    ar: ["شاي النسمة الصحراوي", "نكهة أصيلة من قلب الصحراء."] },
];
