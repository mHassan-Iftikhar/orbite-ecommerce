"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { accountDict } from "./i18n-account";

export const LANGS = [
  { code: "en", label: "English", short: "En" },
  { code: "fr", label: "Français", short: "Fr" },
  { code: "de", label: "Deutsch", short: "De" },
  { code: "es", label: "Español", short: "Es" },
  { code: "it", label: "Italiano", short: "It" },
  { code: "ja", label: "日本語", short: "日本" },
] as const;
export type Lang = (typeof LANGS)[number]["code"];

const en = {
  Men: "Men",
  Woman: "Woman",
  Wishlist: "Wishlist",
  Blog: "Blog",
  Back: "Back",
  Search: "Search",
  searchPlaceholder: "Search shoes, bags, clothing…",
  searchHint: "Type to search the whole store",
  noMatch: "No products match",
  seeAll: "See all results",
  Accessories: "Accessories",
  Bag: "Bag",
  Clothing: "Clothing",
  Shoes: "Shoes",
  All: "All",
  Sneakers: "Sneakers",
  Running: "Running",
  Slides: "Slides",
  Jackets: "Jackets",
  Hoodies: "Hoodies",
  Pants: "Pants",
  Crossbody: "Crossbody",
  Shoulder: "Shoulder",
  Duffels: "Duffels",
  Backpacks: "Backpacks",
  Caps: "Caps",
  Hats: "Hats",
  Socks: "Socks",
  results: "results for",
  result: "result for",
  seeMore: "See more",
  nothingHere: "Nothing here",
  emptySelection: "No products in this selection yet.",
  showEverything: "Show everything",
  addToCart: "Add to cart",
  Size: "Size",
  oneSize: "One size",
  Details: "Details",
  delivery: "Free Delivery and Returns",
  deliveryText: "Free express delivery on every order. Returns are free within 30 days.",
  Reviews: "Reviews",
  alsoLike: "You may also like",
  bag: "Bag",
  Close: "Close",
  bagEmpty: "Your bag is empty.",
  Qty: "Qty",
  Remove: "Remove",
  Total: "Total",
  Checkout: "Checkout",
  saved: "Saved",
  items: "items",
  wishEmpty: "Nothing saved yet. Tap the heart on any product to keep it here.",
  browse: "Browse products",
  Journal: "Journal",
  Stories: "Stories",
  shopStory: "Shop the story",
  Language: "Language",
  checkoutTitle: "Checkout",
  contact: "Contact",
  fullName: "Full name",
  email: "Email",
  phone: "Phone",
  shippingAddress: "Delivery address",
  address: "Street and number",
  city: "City",
  postal: "Postal code",
  country: "Country",
  deliveryMethod: "Delivery",
  standard: "Standard · 3–5 days",
  express: "Express · 1–2 days",
  free: "Free",
  payment: "Payment",
  cod: "Cash on delivery",
  cardOnDelivery: "Card on delivery",
  subtotal: "Subtotal",
  shipping: "Shipping",
  proceed: "Proceed to checkout",
  placing: "Placing order…",
  orderPlaced: "Order placed",
  orderBody: "Thanks {name}! Order {id} is confirmed. A receipt is on its way to {email}.",
  backToBag: "Back to bag",
};
type Key = keyof typeof en;

const dict: Record<Lang, Record<Key, string>> = {
  en,
  fr: {
    Men: "Homme", Woman: "Femme", Wishlist: "Favoris", Blog: "Blog", Back: "Retour", Search: "Rechercher",
    searchPlaceholder: "Chaussures, sacs, vêtements…", searchHint: "Tapez pour chercher dans toute la boutique",
    noMatch: "Aucun produit pour", seeAll: "Voir tous les résultats",
    Accessories: "Accessoires", Bag: "Sacs", Clothing: "Vêtements", Shoes: "Chaussures", All: "Tout",
    Sneakers: "Baskets", Running: "Course", Slides: "Claquettes", Jackets: "Vestes", Hoodies: "Sweats à capuche",
    Pants: "Pantalons", Crossbody: "Bandoulière", Shoulder: "Sacs d'épaule", Duffels: "Sacs de sport",
    Backpacks: "Sacs à dos", Caps: "Casquettes", Hats: "Chapeaux", Socks: "Chaussettes",
    results: "résultats pour", result: "résultat pour", seeMore: "Voir plus", nothingHere: "Rien ici",
    emptySelection: "Aucun produit dans cette sélection.", showEverything: "Tout afficher",
    addToCart: "Ajouter au panier", Size: "Taille", oneSize: "Taille unique", Details: "Détails",
    delivery: "Livraison et retours gratuits",
    deliveryText: "Livraison express offerte sur chaque commande. Retours gratuits sous 30 jours.",
    Reviews: "Avis", alsoLike: "Vous aimerez aussi", bag: "Panier", Close: "Fermer", bagEmpty: "Votre panier est vide.",
    Qty: "Qté", Remove: "Retirer", Total: "Total", Checkout: "Commander", saved: "Enregistrés", items: "articles",
    wishEmpty: "Rien d'enregistré. Touchez le cœur d'un produit pour le garder ici.", browse: "Voir les produits",
    Journal: "Journal", Stories: "Histoires", shopStory: "Acheter l'article", Language: "Langue",
    checkoutTitle: "Paiement", contact: "Contact", fullName: "Nom complet", email: "E-mail", phone: "Téléphone",
    shippingAddress: "Adresse de livraison", address: "Rue et numéro", city: "Ville", postal: "Code postal", country: "Pays",
    deliveryMethod: "Livraison", standard: "Standard · 3–5 jours", express: "Express · 1–2 jours", free: "Gratuit",
    payment: "Paiement", cod: "Paiement à la livraison", cardOnDelivery: "Carte à la livraison", subtotal: "Sous-total",
    shipping: "Livraison", proceed: "Valider la commande", placing: "Commande en cours…", orderPlaced: "Commande validée",
    orderBody: "Merci {name} ! La commande {id} est confirmée. Un reçu a été envoyé à {email}.", backToBag: "Retour au panier",
  },
  de: {
    Men: "Herren", Woman: "Damen", Wishlist: "Merkliste", Blog: "Blog", Back: "Zurück", Search: "Suche",
    searchPlaceholder: "Schuhe, Taschen, Kleidung suchen…", searchHint: "Tippen, um den ganzen Shop zu durchsuchen",
    noMatch: "Keine Produkte für", seeAll: "Alle Ergebnisse",
    Accessories: "Accessoires", Bag: "Taschen", Clothing: "Kleidung", Shoes: "Schuhe", All: "Alle",
    Sneakers: "Sneaker", Running: "Laufen", Slides: "Slides", Jackets: "Jacken", Hoodies: "Hoodies", Pants: "Hosen",
    Crossbody: "Umhängetaschen", Shoulder: "Schultertaschen", Duffels: "Sporttaschen", Backpacks: "Rucksäcke",
    Caps: "Caps", Hats: "Hüte", Socks: "Socken",
    results: "Ergebnisse für", result: "Ergebnis für", seeMore: "Mehr sehen", nothingHere: "Nichts gefunden",
    emptySelection: "In dieser Auswahl gibt es noch keine Produkte.", showEverything: "Alles anzeigen",
    addToCart: "In den Warenkorb", Size: "Größe", oneSize: "Einheitsgröße", Details: "Details",
    delivery: "Kostenloser Versand und Rückversand",
    deliveryText: "Kostenloser Expressversand für jede Bestellung. Rücksendungen sind 30 Tage lang kostenlos.",
    Reviews: "Bewertungen", alsoLike: "Das könnte dir auch gefallen", bag: "Warenkorb", Close: "Schließen",
    bagEmpty: "Dein Warenkorb ist leer.", Qty: "Menge", Remove: "Entfernen", Total: "Gesamt", Checkout: "Zur Kasse",
    saved: "Gespeichert", items: "Artikel", wishEmpty: "Noch nichts gespeichert. Tippe auf das Herz eines Produkts.",
    browse: "Produkte ansehen", Journal: "Journal", Stories: "Geschichten", shopStory: "Zum Artikel shoppen",
    Language: "Sprache",
    checkoutTitle: "Kasse", contact: "Kontakt", fullName: "Vollständiger Name", email: "E-Mail", phone: "Telefon",
    shippingAddress: "Lieferadresse", address: "Straße und Hausnummer", city: "Stadt", postal: "Postleitzahl", country: "Land",
    deliveryMethod: "Versand", standard: "Standard · 3–5 Tage", express: "Express · 1–2 Tage", free: "Kostenlos",
    payment: "Zahlung", cod: "Barzahlung bei Lieferung", cardOnDelivery: "Kartenzahlung bei Lieferung",
    subtotal: "Zwischensumme", shipping: "Versand", proceed: "Zur Kasse gehen", placing: "Bestellung läuft…",
    orderPlaced: "Bestellung aufgegeben",
    orderBody: "Danke {name}! Bestellung {id} ist bestätigt. Die Quittung geht an {email}.", backToBag: "Zurück zum Warenkorb",
  },
  es: {
    Men: "Hombre", Woman: "Mujer", Wishlist: "Favoritos", Blog: "Blog", Back: "Volver", Search: "Buscar",
    searchPlaceholder: "Busca zapatillas, bolsos, ropa…", searchHint: "Escribe para buscar en toda la tienda",
    noMatch: "No hay productos para", seeAll: "Ver todos los resultados",
    Accessories: "Accesorios", Bag: "Bolsos", Clothing: "Ropa", Shoes: "Calzado", All: "Todo",
    Sneakers: "Zapatillas", Running: "Running", Slides: "Chanclas", Jackets: "Chaquetas", Hoodies: "Sudaderas",
    Pants: "Pantalones", Crossbody: "Bandolera", Shoulder: "Bolsos de hombro", Duffels: "Bolsas de deporte",
    Backpacks: "Mochilas", Caps: "Gorras", Hats: "Sombreros", Socks: "Calcetines",
    results: "resultados para", result: "resultado para", seeMore: "Ver más", nothingHere: "Nada por aquí",
    emptySelection: "Todavía no hay productos en esta selección.", showEverything: "Mostrar todo",
    addToCart: "Añadir a la cesta", Size: "Talla", oneSize: "Talla única", Details: "Detalles",
    delivery: "Envío y devoluciones gratis",
    deliveryText: "Envío exprés gratis en todos los pedidos. Devoluciones gratis durante 30 días.",
    Reviews: "Opiniones", alsoLike: "También te puede gustar", bag: "Cesta", Close: "Cerrar",
    bagEmpty: "Tu cesta está vacía.", Qty: "Cant.", Remove: "Quitar", Total: "Total", Checkout: "Pagar",
    saved: "Guardados", items: "artículos", wishEmpty: "Aún no has guardado nada. Toca el corazón de un producto.",
    browse: "Ver productos", Journal: "Diario", Stories: "Historias", shopStory: "Compra el artículo",
    Language: "Idioma",
    checkoutTitle: "Pago", contact: "Contacto", fullName: "Nombre completo", email: "Correo", phone: "Teléfono",
    shippingAddress: "Dirección de entrega", address: "Calle y número", city: "Ciudad", postal: "Código postal", country: "País",
    deliveryMethod: "Envío", standard: "Estándar · 3–5 días", express: "Exprés · 1–2 días", free: "Gratis",
    payment: "Pago", cod: "Pago contra reembolso", cardOnDelivery: "Tarjeta en la entrega", subtotal: "Subtotal",
    shipping: "Envío", proceed: "Finalizar compra", placing: "Procesando pedido…", orderPlaced: "Pedido realizado",
    orderBody: "¡Gracias {name}! El pedido {id} está confirmado. Hemos enviado el recibo a {email}.",
    backToBag: "Volver a la cesta",
  },
  it: {
    Men: "Uomo", Woman: "Donna", Wishlist: "Preferiti", Blog: "Blog", Back: "Indietro", Search: "Cerca",
    searchPlaceholder: "Cerca scarpe, borse, abbigliamento…", searchHint: "Scrivi per cercare in tutto il negozio",
    noMatch: "Nessun prodotto per", seeAll: "Vedi tutti i risultati",
    Accessories: "Accessori", Bag: "Borse", Clothing: "Abbigliamento", Shoes: "Scarpe", All: "Tutto",
    Sneakers: "Sneakers", Running: "Running", Slides: "Ciabatte", Jackets: "Giacche", Hoodies: "Felpe",
    Pants: "Pantaloni", Crossbody: "A tracolla", Shoulder: "A spalla", Duffels: "Borsoni", Backpacks: "Zaini",
    Caps: "Cappellini", Hats: "Cappelli", Socks: "Calze",
    results: "risultati per", result: "risultato per", seeMore: "Scopri", nothingHere: "Niente qui",
    emptySelection: "Ancora nessun prodotto in questa selezione.", showEverything: "Mostra tutto",
    addToCart: "Aggiungi al carrello", Size: "Taglia", oneSize: "Taglia unica", Details: "Dettagli",
    delivery: "Spedizione e resi gratuiti",
    deliveryText: "Spedizione express gratuita su ogni ordine. Resi gratuiti entro 30 giorni.",
    Reviews: "Recensioni", alsoLike: "Potrebbe piacerti anche", bag: "Carrello", Close: "Chiudi",
    bagEmpty: "Il tuo carrello è vuoto.", Qty: "Qtà", Remove: "Rimuovi", Total: "Totale", Checkout: "Cassa",
    saved: "Salvati", items: "articoli", wishEmpty: "Niente di salvato. Tocca il cuore su un prodotto.",
    browse: "Sfoglia i prodotti", Journal: "Journal", Stories: "Storie", shopStory: "Acquista la storia",
    Language: "Lingua",
    checkoutTitle: "Cassa", contact: "Contatti", fullName: "Nome e cognome", email: "E-mail", phone: "Telefono",
    shippingAddress: "Indirizzo di consegna", address: "Via e numero", city: "Città", postal: "CAP", country: "Paese",
    deliveryMethod: "Spedizione", standard: "Standard · 3–5 giorni", express: "Express · 1–2 giorni", free: "Gratis",
    payment: "Pagamento", cod: "Contrassegno", cardOnDelivery: "Carta alla consegna", subtotal: "Subtotale",
    shipping: "Spedizione", proceed: "Procedi al pagamento", placing: "Invio ordine…", orderPlaced: "Ordine effettuato",
    orderBody: "Grazie {name}! L'ordine {id} è confermato. La ricevuta è stata inviata a {email}.",
    backToBag: "Torna al carrello",
  },
  ja: {
    Men: "メンズ", Woman: "ウィメンズ", Wishlist: "お気に入り", Blog: "ブログ", Back: "戻る", Search: "検索",
    searchPlaceholder: "シューズ、バッグ、ウェアを検索…", searchHint: "入力するとストア全体を検索します",
    noMatch: "該当する商品がありません：", seeAll: "すべての結果を見る",
    Accessories: "アクセサリー", Bag: "バッグ", Clothing: "ウェア", Shoes: "シューズ", All: "すべて",
    Sneakers: "スニーカー", Running: "ランニング", Slides: "サンダル", Jackets: "ジャケット", Hoodies: "パーカー",
    Pants: "パンツ", Crossbody: "ショルダー（斜め掛け）", Shoulder: "ショルダーバッグ", Duffels: "ダッフルバッグ",
    Backpacks: "バックパック", Caps: "キャップ", Hats: "ハット", Socks: "ソックス",
    results: "件の検索結果：", result: "件の検索結果：", seeMore: "詳しく見る", nothingHere: "該当なし",
    emptySelection: "この条件に合う商品はまだありません。", showEverything: "すべて表示",
    addToCart: "カートに追加", Size: "サイズ", oneSize: "フリーサイズ", Details: "詳細",
    delivery: "送料・返品無料",
    deliveryText: "すべてのご注文で速達配送が無料。30日以内の返品も無料です。",
    Reviews: "レビュー", alsoLike: "こちらもおすすめ", bag: "カート", Close: "閉じる",
    bagEmpty: "カートは空です。", Qty: "数量", Remove: "削除", Total: "合計", Checkout: "レジに進む",
    saved: "保存済み", items: "点", wishEmpty: "まだ保存した商品はありません。商品のハートをタップして保存しましょう。",
    browse: "商品を見る", Journal: "ジャーナル", Stories: "ストーリー", shopStory: "記事のアイテムを見る",
    Language: "言語",
    checkoutTitle: "ご購入手続き", contact: "連絡先", fullName: "氏名", email: "メールアドレス", phone: "電話番号",
    shippingAddress: "お届け先", address: "番地・建物名", city: "市区町村", postal: "郵便番号", country: "国",
    deliveryMethod: "配送方法", standard: "通常配送・3〜5日", express: "速達・1〜2日", free: "無料",
    payment: "お支払い方法", cod: "代金引換（現金）", cardOnDelivery: "代金引換（カード）", subtotal: "小計",
    shipping: "送料", proceed: "注文を確定する", placing: "注文処理中…", orderPlaced: "ご注文ありがとうございます",
    orderBody: "{name}様、ご注文 {id} を承りました。確認メールを {email} にお送りしました。",
    backToBag: "カートに戻る",
  },
};

type LangState = { lang: Lang; setLang: (l: Lang) => void; t: (k: string, vars?: Record<string, string>) => string };
const Ctx = createContext<LangState | null>(null);
const KEY = "orbite-lang";

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem(KEY) as Lang | null;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from storage
    if (saved && saved in dict) setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    localStorage.setItem(KEY, l);
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: (k: string, vars?: Record<string, string>) => {
        // Look up the store text, then the account text; fall back to English, then the key
        let s =
          (dict[lang] as Record<string, string>)[k] ??
          (accountDict[lang] as Record<string, string>)[k] ??
          (accountDict.en as Record<string, string>)[k] ??
          k;
        for (const [name, v] of Object.entries(vars ?? {})) s = s.replace(`{${name}}`, v);
        return s;
      },
    }),
    [lang, setLang],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useLang outside LangProvider");
  return c;
}

/** Translated text for use inside server components. */
export function T({ k }: { k: Key | string }) {
  return <>{useLang().t(k)}</>;
}
