/* ==========================================================================
   Dalton Eat's - all editable content lives in this file.
   SITE: contact + opening hours   PHOTOS: which photos exist
   MENU: dishes and prices         I18N: texts, each [English, Français, Deutsch]
   ========================================================================== */

window.DALTON = {

  SITE: {
    name: "Dalton Eat's",
    placeholder: false,
    phone: "",                                   // e.g. "+352 12 34 56 78": leave empty to hide the call button
    phoneHref: "",                               // digits only, e.g. "+35212345678"
    email: "",                                   // leave empty to hide
    address: ["53 Rue de la Libération", "L-4210 Esch-sur-Alzette"],
    mapQuery: "53 Rue de la Libération, 4210 Esch-sur-Alzette, Luxembourg",
    orderUrl: "https://www.ubereats.com/lu/store/dalton-eats-esch/2JWbXZLCVKCnZjtfXvHTeg",
    timezone: "Europe/Luxembourg",
    // 0 = Sunday ... 6 = Saturday. Use closed:true for a day off.
    hours: {
      1: { open: "11:00", close: "23:15" },
      2: { open: "11:00", close: "23:15" },
      3: { open: "11:00", close: "23:15" },
      4: { open: "11:00", close: "23:15" },
      5: { open: "11:00", close: "23:15" },
      6: { open: "11:00", close: "23:15" },
      0: { open: "11:00", close: "23:15" }
    }
  },

  /* Photos. menu: list of item ids that have a file img/menu/<id>.jpg
     gallery: number of files img/gallery/1.jpg ... N.jpg (0 hides the gallery section) */
  PHOTOS: { menu: [], gallery: 0 },
  /* Temporary: photos linked from the Wolt listing. Replace by files in img/menu/<id>.jpg + PHOTOS.menu */
  REMOTE_PHOTOS: {
    "sweet-rice": "https://imageproxy.wolt.com/assets/694bd07fd53021d6fc019da2",
    "spicy-rice": "https://imageproxy.wolt.com/assets/694bda5c88a4d8a18718a23f",
    "original-rice": "https://imageproxy.wolt.com/assets/694bd088d53021d6fc019da3",
    "box-du-peuple": "https://imageproxy.wolt.com/assets/694bda6ca473d9384b5174c4",
    "box-premium": "https://imageproxy.wolt.com/assets/694bda5888a4d8a18718a23d",
    "daltons": "https://imageproxy.wolt.com/assets/694e765f65adaf436de192d9",
    "smokey": "https://imageproxy.wolt.com/assets/694e7778946d6af9c193508c",
    "chicin": "https://imageproxy.wolt.com/assets/694e764b3f46dc35e6efc419",
    "chicin-supreme": "https://imageproxy.wolt.com/assets/694e760d2ad35e89cadbf7dd",
    "veggie": "https://imageproxy.wolt.com/assets/694e76413f46dc35e6efc418",
    "cheetos": "https://imageproxy.wolt.com/assets/6aaa9da13dafd31f4e882051",
    "smash-creamy": "https://imageproxy.wolt.com/assets/694e7770946d6af9c193508a",
    "winter-smash": "https://imageproxy.wolt.com/assets/694e777c946d6af9c193508d",
    "original-philly": "https://imageproxy.wolt.com/assets/694e775b3f46dc35e6efc41e",
    "dalton-philly": "https://imageproxy.wolt.com/assets/694e7647946d6af9c1935085",
    "chicin-philly": "https://imageproxy.wolt.com/assets/694e761d2ad35e89cadbf7de",
    "chicin-supreme-philly": "https://imageproxy.wolt.com/assets/694e764e946d6af9c1935086",
    "veggie-philly": "https://imageproxy.wolt.com/assets/694e7780946d6af9c193508e",
    "joe": "https://imageproxy.wolt.com/assets/694e77673f46dc35e6efc420",
    "jack": "https://imageproxy.wolt.com/assets/694e7746946d6af9c1935089",
    "william": "https://imageproxy.wolt.com/assets/694e774d3f46dc35e6efc41c",
    "avrelle": "https://imageproxy.wolt.com/assets/694e7774946d6af9c193508b",
    "tray-beef": "https://imageproxy.wolt.com/assets/694bdab0551d86bff8804e09",
    "tray-chicken": "https://imageproxy.wolt.com/assets/694bdad6551d86bff8804e14",
    "tray-veggie": "https://imageproxy.wolt.com/assets/694bdb2da473d9384b517515",
    "salad-season": "https://imageproxy.wolt.com/assets/673dc9f0a12ddd4b5f468911",
    "tenders-4": "https://imageproxy.wolt.com/assets/673dc9efa12ddd4b5f468909",
    "chicken-donuts": "https://imageproxy.wolt.com/assets/673dc9efa12ddd4b5f46890c",
    "smash-kids": "https://imageproxy.wolt.com/assets/6739fa107672b02cd07b9e98",
    "tarte": "https://imageproxy.wolt.com/assets/6b0efa8b5cda7231e4fe6e1b",
    "donuts": "https://imageproxy.wolt.com/assets/6739fa166160d2426a949067",
    "cheesecake": "https://imageproxy.wolt.com/assets/6b0efb8b211b07bfd05fc104",
    "shake-bueno": "https://imageproxy.wolt.com/assets/6a8ed769e896c0fee89fdb61",
    "shake-speculoos": "https://imageproxy.wolt.com/assets/6739fa1a6160d2426a949068"
  },

  /* Menu. id = photo file name, n = name, p = price (EUR), pm = price as a "menu" (with fries and a drink),
     d = [en, fr, de] description (optional), t = tags (fav, hot).
     Source: Uber Eats Esch prices where available, otherwise the Dalton Eat's listing on Wolt. */
  MENU: [
    { c: "rice", items: [
      { id: "sweet-rice", n: "Sweet Rice", p: 12, t: [], d: [
        "Crispy chicken with sweet chili sauce, crispy onions and house white sauce. Sweet and spicy.",
        "Poulet croustillant, sauce sweet chili, oignons croustillants et sauce blanche maison. Sucré-épicé.",
        "Knuspriges Hähnchen mit Sweet-Chili-Sauce, knusprigen Zwiebeln und weißer Haussauce. Süß und scharf."] },
      { id: "spicy-rice", n: "Spicy Rice", p: 12, t: ["hot"], d: [
        "Basmati rice with breaded chicken, house sauce and a spicy chili sauce.",
        "Riz basmati, poulet pané, sauce maison et sauce chili piquante.",
        "Basmatireis mit paniertem Hähnchen, Haussauce und scharfer Chilisauce."] },
      { id: "original-rice", n: "Original Rice", p: 14, t: [], d: [
        "Basmati rice with tender sliced beef, peppers and onions, topped with the house sauce.",
        "Riz basmati, bœuf tendre émincé, poivrons et oignons, nappé de sauce maison.",
        "Basmatireis mit zartem Rindfleisch in Streifen, Paprika und Zwiebeln, mit Haussauce."] }
    ]},
    { c: "boxes", items: [
      { id: "box-du-peuple", n: "Box du Peuple", p: 14, t: ["fav"], d: [
        "One beef burger and one chicken burger on potato buns, 2 tenders or 3 wings, a drink of your choice, fries and 2 sauces. Made to share.",
        "Un burger bœuf et un burger poulet (buns pomme de terre), 2 tenders ou 3 wings, une boisson au choix, des frites et 2 sauces. À partager.",
        "Ein Rindfleisch- und ein Hähnchenburger (Kartoffelbrötchen), 2 Tenders oder 3 Wings, ein Getränk nach Wahl, Pommes und 2 Saucen. Zum Teilen."] },
      { id: "box-premium", n: "Box Premium", p: 16, t: ["fav"], d: [
        "Golden, crispy fries and 2 sauces of your choice. A generous box, perfect to share.",
        "Frites dorées et croustillantes et 2 sauces au choix. Une box généreuse, idéale à partager.",
        "Goldene, knusprige Pommes und 2 Saucen nach Wahl. Eine großzügige Box, ideal zum Teilen."] }
    ]},
    { c: "burgers", note: "menu_hint", items: [
      { id: "daltons", n: "The Dalton's", p: 9, pm: 14.8, t: ["fav"] },
      { id: "smokey", n: "Smokey", p: 9, pm: 14, t: [] },
      { id: "chicin", n: "Chic'in", p: 9, pm: 15, t: [] },
      { id: "chicin-supreme", n: "Chic'in Suprême", p: 9.5, pm: 15, t: [] },
      { id: "veggie", n: "Veggie", p: 9.9, pm: 15, t: [] },
      { id: "cheetos", n: "Cheetos Flaming Hot", p: 9.9, pm: 13.8, t: ["hot"] },
      { id: "smash-creamy", n: "Smash Very Creamy", p: 10.5, pm: 15, t: [] },
      { id: "winter-smash", n: "Winter Smash Burger", p: 10.5, pm: 15, t: [] },
      { id: "smash-burger", n: "Smash Burger", p: 7, t: [] }
    ]},
    { c: "philly", note: "menu_hint", items: [
      { id: "original-philly", n: "The Original Philly's", p: 12.9, pm: 17, t: [], d: [
        "Long potato bun, sliced beef, cooked onion, caramelised bell pepper, mature cheddar, lettuce and Philadelphia cream cheese.",
        "Pain long pomme de terre, bœuf émincé, oignon cuit, poivron caramélisé, cheddar affiné, salade et Philadelphia.",
        "Langes Kartoffelbrötchen, Rindfleisch in Streifen, gegarte Zwiebeln, karamellisierte Paprika, gereifter Cheddar, Salat und Philadelphia."] },
      { id: "dalton-philly", n: "The Dalton Philly's", p: 13, pm: 16.8, t: [] },
      { id: "chicin-philly", n: "The Chic'in Philly's", p: 13, pm: 15.8, t: [] },
      { id: "chicin-supreme-philly", n: "The Chic'in Supreme", p: 13, pm: 17, t: [] },
      { id: "veggie-philly", n: "Veggie Philly's", p: 13, t: [] }
    ]},
    { c: "saveurs", items: [
      { id: "joe", n: "Joe", p: 10, t: [] },
      { id: "jack", n: "Jack", p: 10, t: [] },
      { id: "william", n: "William", p: 10, pm: 15, t: [] },
      { id: "avrelle", n: "Avrelle", p: 10, t: [] }
    ]},
    { c: "trays", items: [
      { id: "tray-beef", n: "Tray Beef", p: 16.9, t: [] },
      { id: "tray-chicken", n: "Tray Chicken", p: 17.9, t: [] },
      { id: "tray-veggie", n: "Tray Veggie", p: 17.9, t: [] }
    ]},
    { c: "snacks", items: [
      { id: "tacos-tenders", n: "Tacos Tenders", p: 9, t: [] },
      { id: "tenders-4", n: "4 Tenders", p: 6.9, t: ["fav"] },
      { id: "chicken-donuts", n: "4 Chicken Donuts", p: 6.9, t: [] },
      { id: "frite-cheddar-bacon", n: "Frite Cheddar Bacon", p: 5.9, t: [] },
      { id: "salad-season", n: "Salad Season", p: 12.9, t: [] },
      { id: "smash-kids", n: "Smash Burger Kids", p: 6, t: [] }
    ]},
    { c: "sweet", items: [
      { id: "tarte", n: "Tarte", p: 4, t: [] },
      { id: "donuts", n: "Donuts", p: 3, t: [] },
      { id: "cheesecake", n: "Cheesecake", p: 4, t: [] },
      { id: "shake-bueno", n: "Milkshake Bueno", p: 7.9, t: [] },
      { id: "shake-speculoos", n: "Milkshake Speculoos", p: 7.9, t: [] }
    ]},
    { c: "drinks", drinks: [
      ["Cristaline", 2], ["Coca-Cola", 3], ["Coca-Cola Zero", 3], ["Coca-Cola Cherry", 3],
      ["Fanta Orange", 3], ["Fanta Exotic", 3], ["Fanta Strawberry & Kiwi", 3], ["Sprite", 3], ["Tropico", 3]
    ]}
  ],

  I18N: {
    skip:        ["Skip to content", "Aller au contenu", "Zum Inhalt springen"],
    nav_menu:    ["Menu", "La carte", "Speisekarte"],
    nav_gallery: ["Gallery", "Galerie", "Galerie"],
    nav_visit:   ["Visit", "Venir", "Besuch"],
    nav_order:   ["Order", "Commander", "Bestellen"],
    nav_toggle:  ["Open menu", "Ouvrir le menu", "Menü öffnen"],

    hero_halal:  ["100% Halal", "100 % Halal", "100 % Halal"],
    hero_kicker: ["Western-style kitchen", "Cuisine à l'ambiance western", "Küche mit Western-Flair"],
    hero_t1:     ["Big flavours.", "De grosses saveurs.", "Große Aromen."],
    hero_t2:     ["Wild attitude.", "Esprit sauvage.", "Wilde Attitüde."],
    hero_lead:   ["Smash burgers, Philly's, crispy rice bowls and sharing boxes, served in Esch-sur-Alzette.",
                  "Smash burgers, Philly's, riz crousty et box à partager, servis à Esch-sur-Alzette.",
                  "Smash Burger, Philly's, knuspriger Reis und Sharing-Boxen in Esch-sur-Alzette."],
    cta_order:   ["Order on Uber Eats", "Commander sur Uber Eats", "Bei Uber Eats bestellen"],
    cta_menu:    ["See the menu", "Voir la carte", "Zur Speisekarte"],

    m1: ["100% Halal", "100 % Halal", "100 % Halal"],
    m2: ["Smash burgers", "Smash burgers", "Smash Burger"],
    m3: ["Philly's", "Philly's", "Philly's"],
    m4: ["Crousty rice", "Riz crousty", "Crousty Reis"],
    m5: ["Sharing boxes", "Box à partager", "Sharing-Boxen"],

    about_eyebrow: ["Our story", "Notre esprit", "Unser Spirit"],
    about_title:   ["Pull up a chair, partner.", "Prenez place, partenaire.", "Setzt euch, Partner."],
    about_text:    ["Dalton Eat's brings a western-style kitchen to Esch-sur-Alzette: smash burgers, Philly's, crispy rice bowls and generous boxes made for sharing. Come hungry, leave happy.",
                    "Dalton Eat's apporte une cuisine à l'ambiance western à Esch-sur-Alzette : smash burgers, Philly's, riz crousty et box généreuses à partager. Venez avec l'appétit, repartez le sourire aux lèvres.",
                    "Dalton Eat's bringt eine Küche mit Western-Flair nach Esch-sur-Alzette: Smash Burger, Philly's, knuspriger Reis und großzügige Boxen zum Teilen. Kommt hungrig, geht glücklich."],
    f1t: ["Halal kitchen", "Cuisine halal", "Halal-Küche"],
    f1d: ["Our whole menu is halal, for everyone to enjoy.", "Toute notre carte est halal, pour que chacun en profite.", "Unsere gesamte Karte ist halal, für alle zum Genießen."],
    f2t: ["Smashed & stacked", "Smashé et bien garni", "Gesmasht & hoch gestapelt"],
    f2d: ["Smash burgers and Philly's on soft potato buns.", "Smash burgers et Philly's dans des buns moelleux à la pomme de terre.", "Smash Burger und Philly's auf weichen Kartoffelbrötchen."],
    f3t: ["Made to share", "Fait pour partager", "Zum Teilen gemacht"],
    f3d: ["Boxes and trays loaded for the whole table.", "Des box et plateaux bien remplis pour toute la tablée.", "Boxen und Trays für den ganzen Tisch."],

    menu_eyebrow: ["The menu", "La carte", "Die Karte"],
    menu_title:   ["Grub worth riding for", "Des plats pour lesquels on chevauche", "Essen, für das man reitet"],
    menu_note:    ["Prices in euros. Please ask our team about allergens.", "Prix en euros. Demandez à notre équipe pour les allergènes.", "Preise in Euro. Bitte fragen Sie unser Team nach Allergenen."],
    menu_more:    ["Full menu and delivery", "Carte complète et livraison", "Komplette Karte und Lieferung"],
    cat_rice:     ["Crousty Rice", "Riz Crousty", "Crousty Reis"],
    cat_boxes:    ["Boxes", "Box", "Boxen"],
    cat_burgers:  ["Burgers", "Burgers", "Burger"],
    cat_philly:   ["Philly's", "Philly's", "Philly's"],
    cat_saveurs:  ["Les Saveurs Dalton", "Les Saveurs Dalton", "Les Saveurs Dalton"],
    cat_trays:    ["Trays", "Plateaux", "Trays"],
    cat_snacks:   ["Snacks & kids", "Snacks & enfants", "Snacks & Kinder"],
    cat_sweet:    ["Desserts & shakes", "Desserts & milkshakes", "Desserts & Shakes"],
    menu_hint:    ["Menu = with fries and a drink.", "Menu = avec frites et boisson.", "Menü = mit Pommes und Getränk."],
    menu_word:    ["Menu", "Menu", "Menü"],
    cat_drinks:   ["Drinks", "Boissons", "Getränke"],
    tag_hot:      ["Spicy", "Épicé", "Scharf"],
    tag_fav:      ["Fan favourite", "Coup de cœur", "Beliebt"],

    gal_eyebrow: ["Gallery", "Galerie", "Galerie"],
    gal_title:   ["A taste of the ranch", "Un avant-goût du ranch", "Ein Vorgeschmack auf die Ranch"],
    lb_close: ["Close", "Fermer", "Schließen"],

    visit_eyebrow: ["Visit us", "Venez nous voir", "Besuchen Sie uns"],
    visit_title:   ["Saddle up and come on over", "En selle, venez nous voir", "Aufsatteln und vorbeikommen"],
    hours_title:   ["Opening hours", "Horaires d'ouverture", "Öffnungszeiten"],
    addr_title:    ["Find us", "Adresse", "Adresse"],
    contact_title: ["Say howdy", "Contact", "Kontakt"],
    closed_day:    ["Closed", "Fermé", "Geschlossen"],
    open_now:      ["Open now, until {t}", "Ouvert, jusqu'à {t}", "Jetzt geöffnet, bis {t}"],
    closed_now:    ["Closed right now", "Actuellement fermé", "Derzeit geschlossen"],
    btn_call:      ["Call us", "Appeler", "Anrufen"],
    btn_dir:       ["Get directions", "Itinéraire", "Route planen"],
    btn_mail:      ["Email us", "Écrire", "E-Mail senden"],
    btn_order:     ["Order on Uber Eats", "Commander sur Uber Eats", "Bei Uber Eats bestellen"],
    footer_rights: ["All rights reserved.", "Tous droits réservés.", "Alle Rechte vorbehalten."],
    footer_top:    ["Back to top", "Haut de page", "Nach oben"]
  }
};
