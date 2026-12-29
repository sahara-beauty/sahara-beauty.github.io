{
const S = CONFIG.livraisonGratuite;
const viaWA = /^\d{10,15}$/.test(CONFIG.whatsapp);

const T = {
  fr: {
    annonce: `Livraison gratuite dès ${S} DH d'achat, partout au Maroc`,
    navPromos: "Promotions", navPacks: "Packs", navProduits: "Produits", panier: "Panier",
    titre: "Les trésors de beauté du Sahara marocain",
    intro: "Savon beldi, nila, eau de rose et huiles : tout pour votre rituel hammam, à la maison.",
    voirPromos: "Voir les promotions", voirPacks: "Découvrir les packs",
    hPromos: "Promotions du moment", sPromos: "Des petits prix pour une durée limitée.",
    dh: "DH", hLiv: "Et la livraison est offerte",
    sLiv: `Dépassez ${S} DH d'achat et nous livrons gratuitement. Votre panier vous dit combien il reste.`,
    hPacks: "Nos packs", sPacks: "À offrir, ou à garder pour soi.",
    hProduits: "Tous les produits",
    hGros: "Vous revendez ? Passez au prix de gros",
    sGros: "Commandes en gros à partir de 300 DH, avec livraison dans toutes les villes du Maroc.",
    bGros: "Demander les tarifs de gros",
    pied: "Produits de soin pour le corps et la peau, du Maroc.",
    hPanier: "Votre panier", fermer: "Fermer", total: "Total",
    promo: "Promotion", ajouter: "Ajouter", surDemande: "Prix sur demande",
    cats: { tous: "Tous", hammam: "Hammam", visage: "Visage", corps: "Corps", cheveux: "Cheveux", saveurs: "Saveurs" },
    vide: "Votre panier est vide. Commencez par une promotion !",
    reste: n => `Plus que ${n} DH pour la livraison gratuite`,
    gratuit: "Bravo, votre livraison est gratuite !",
    aConfirmer: "Les articles sans prix ne sont pas comptés dans le total. Nous vous confirmons leur prix par message.",
    commander: viaWA ? "Commander sur WhatsApp" : "Commander sur Instagram",
    aide: viaWA ? "WhatsApp s'ouvre avec votre commande déjà écrite." : "Votre commande est copiée : il suffit de la coller dans la conversation.",
    ajoute: "Ajouté au panier", copie: "Message copié. Collez-le dans la conversation Instagram.",
    echecCopie: "Écrivez-nous votre commande dans la conversation Instagram.",
    bonjour: "Bonjour Sahara Beauty, je souhaite commander :",
    msgGros: "Bonjour Sahara Beauty, je souhaite recevoir vos tarifs de gros.",
    livOk: "Livraison gratuite", moins: "Retirer un", plus: "Ajouter un",
  },
  ar: {
    annonce: `التوصيل مجاني ابتداءً من ${S} درهم، لجميع مدن المغرب`,
    navPromos: "العروض", navPacks: "الباكات", navProduits: "المنتوجات", panier: "السلة",
    titre: "كنوز الجمال من الصحراء المغربية",
    intro: "الصابون البلدي، النيلة، ماء الورد والزيوت: كل ما تحتاجينه لحمام مغربي فدارك.",
    voirPromos: "شوفي العروض", voirPacks: "اكتشفي الباكات",
    hPromos: "عروض خاصة", sPromos: "أثمنة مناسبة لفترة محدودة.",
    dh: "درهم", hLiv: "والتوصيل علينا",
    sLiv: `فوتي ${S} درهم فالمشتريات ديالك والتوصيل يكون مجاني. السلة كتبين ليك شحال بقى.`,
    hPacks: "الباكات ديالنا", sPacks: "هدية لغيرك، أو دلال لراسك.",
    hProduits: "جميع المنتوجات",
    hGros: "كتبيعي المنتوجات؟ استافدي من ثمن الجملة",
    sGros: "طلبات الجملة ابتداءً من 300 درهم، مع التوصيل لجميع مدن المغرب.",
    bGros: "طلب أثمنة الجملة",
    pied: "منتوجات للعناية بالجسم والبشرة، من المغرب.",
    hPanier: "السلة ديالك", fermer: "إغلاق", total: "المجموع",
    promo: "عرض خاص", ajouter: "أضيفي", surDemande: "الثمن عند الطلب",
    cats: { tous: "الكل", hammam: "الحمام", visage: "الوجه", corps: "الجسم", cheveux: "الشعر", saveurs: "نكهات" },
    vide: "السلة خاوية. بداي بشي عرض خاص!",
    reste: n => `بقى ليك ${n} درهم باش يكون التوصيل مجاني`,
    gratuit: "مبروك، التوصيل ديالك مجاني!",
    aConfirmer: "المنتوجات بلا ثمن ما محسوباش فالمجموع. غادي نأكدو ليك الثمن فالرسالة.",
    commander: viaWA ? "اطلبي عبر واتساب" : "اطلبي عبر إنستغرام",
    aide: viaWA ? "غادي يتحل واتساب والطلب ديالك مكتوب." : "الطلب ديالك كيتنسخ: غير لصقيه فالمحادثة.",
    ajoute: "تزاد للسلة", copie: "تنسخات الرسالة. لصقيها فمحادثة إنستغرام.",
    echecCopie: "كتبي لينا الطلب ديالك فمحادثة إنستغرام.",
    bonjour: "السلام عليكم Sahara Beauty، بغيت نطلب:",
    msgGros: "السلام عليكم Sahara Beauty، بغيت نعرف أثمنة الجملة.",
    livOk: "التوصيل مجاني", moins: "نقصي واحد", plus: "زيدي واحد",
  },
};

const $ = id => document.getElementById(id);
const lire = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const garder = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const parId = Object.fromEntries(PRODUITS.map(p => [p.id, p]));

let lang = lire("sb-lang", "fr") === "ar" ? "ar" : "fr";
let filtre = "tous";
// Ne garde du panier enregistré que les produits encore en vente
let panier = Object.fromEntries(Object.entries(lire("sb-panier", {})).filter(([id, q]) => parId[id] && q > 0));
let minuteur;

const t = () => T[lang];
const dh = n => `${n} ${t().dh}`;

const carte = p => `<article class="carte">
  <div class="photo"><img src="images/${p.img}" alt="${p[lang][0]}" loading="lazy" style="object-position:${p.pos || "50% 50%"}"></div>
  ${p.promo ? `<span class="etiquette">${t().promo}</span>` : ""}
  <h3>${p[lang][0]}</h3><p>${p[lang][1]}</p>
  <div class="bas">${p.prix == null ? `<span class="prix sd">${t().surDemande}</span>`
    : `<span class="prix">${dh(p.prix)}${p.ancien ? `<s>${dh(p.ancien)}</s>` : ""}</span>`}
  <button type="button" class="ajout" data-add="${p.id}" aria-label="${t().ajouter} : ${p[lang][0]}">${t().ajouter}</button></div>
</article>`;

function catalogue() {
  $("filtres").innerHTML = Object.entries(t().cats).map(([k, v]) =>
    `<button type="button" id="f-${k}" data-cat="${k}" aria-pressed="${k === filtre}">${v}</button>`).join("");
  $("g-produits").innerHTML = PRODUITS.filter(p => p.cat !== "pack" && (filtre === "tous" || p.cat === filtre))
    .sort((a, b) => !!a.promo - !!b.promo).map(carte).join("");
}

function calcul() {
  const l = Object.entries(panier).map(([id, q]) => ({ p: parId[id], q }));
  return { l, total: l.reduce((s, x) => s + (x.p.prix || 0) * x.q, 0), n: l.reduce((s, x) => s + x.q, 0), sansPrix: l.some(x => x.p.prix == null) };
}

function afficherPanier() {
  const { l, total, n, sansPrix } = calcul();
  $("compteur").textContent = n;
  $("btn-panier").setAttribute("aria-label", `${t().panier} (${n})`);
  $("lignes").innerHTML = l.map(({ p, q }) => `<li><img src="images/${p.img}" alt="" style="object-position:${p.pos || "50% 50%"}">
    <div><strong>${p[lang][0]}</strong><small>${p.prix == null ? t().surDemande : dh(p.prix * q)}</small></div>
    <div class="qte"><button type="button" data-moins="${p.id}" aria-label="${t().moins}">−</button><span>${q}</span><button type="button" data-plus="${p.id}" aria-label="${t().plus}">+</button></div></li>`).join("")
    || `<li class="vide">${t().vide}</li>`;
  $("j-texte").textContent = total >= S ? t().gratuit : t().reste(S - total);
  $("j-barre").style.width = Math.min(100, total / S * 100) + "%";
  $("total").textContent = dh(total);
  $("note").textContent = sansPrix ? t().aConfirmer : "";
  $("commander").textContent = t().commander;
  $("commander").disabled = !n;
  $("aide").textContent = n ? t().aide : "";
  garder("sb-panier", panier);
}

function afficher() {
  const h = document.documentElement;
  h.lang = lang; h.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach(e => { e.textContent = t()[e.dataset.t]; });
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("seuil").textContent = S;
  $("g-promos").innerHTML = PRODUITS.filter(p => p.promo).map(carte).join("");
  $("g-packs").innerHTML = PRODUITS.filter(p => p.cat === "pack").map(carte).join("");
  catalogue();
  afficherPanier();
}

function toast(m, duree = 1800) {
  $("toast").textContent = m; $("toast").classList.add("on");
  clearTimeout(minuteur); minuteur = setTimeout(() => $("toast").classList.remove("on"), duree);
}

async function envoyer(message) {
  if (viaWA) { window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener"); return; }
  // La copie démarre avant l'ouverture de l'onglet, qui prend le focus
  const copie = navigator.clipboard ? navigator.clipboard.writeText(message) : Promise.reject();
  let ok = true;
  try { await copie; } catch { ok = false; }
  $("tiroir").close();
  toast(ok ? t().copie : t().echecCopie, 6000);
  window.open(`https://ig.me/m/${CONFIG.instagram}`, "_blank", "noopener");
}

function messageCommande() {
  const { l, total } = calcul();
  return [t().bonjour, ...l.map(({ p, q }) => `- ${q} x ${p[lang][0]} (${p.prix == null ? t().surDemande : dh(p.prix * q)})`),
    `${t().total} : ${dh(total)}`, ...(total >= S ? [t().livOk] : [])].join("\n");
}

document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) { if (e.target === $("tiroir")) $("tiroir").close(); return; }
  const d = b.dataset;
  if (d.lang) { lang = d.lang; garder("sb-lang", lang); afficher(); }
  else if (d.cat) { filtre = d.cat; catalogue(); $("f-" + filtre).focus(); }
  else if (d.add) { panier[d.add] = (panier[d.add] || 0) + 1; afficherPanier(); toast(t().ajoute); }
  else if (d.plus) { panier[d.plus]++; afficherPanier(); document.querySelector(`[data-plus="${d.plus}"]`).focus(); }
  else if (d.moins) {
    if (--panier[d.moins] < 1) delete panier[d.moins];
    afficherPanier();
    (document.querySelector(`[data-moins="${d.moins}"]`) || $("fermer")).focus();
  }
  else if (b.id === "btn-panier") $("tiroir").showModal();
  else if (b.id === "fermer") $("tiroir").close();
  else if (b.id === "commander") envoyer(messageCommande());
  else if (b.id === "btn-gros") envoyer(t().msgGros);
});

afficher();
}
