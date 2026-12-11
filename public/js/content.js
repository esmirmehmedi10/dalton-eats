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

  /* Menu. id = photo file name, n = name, p = price (EUR), d = [en, fr, de] or omitted, t = tags (fav, hot) */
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
      { id: "box-premium", n: "Box Premium", p: 16, t: [], d: [
        "Golden, crispy fries and 2 sauces of your choice. A generous box, perfect to share.",
        "Frites dorées et croustillantes et 2 sauces au choix. Une box généreuse, idéale à partager.",
        "Goldene, knusprige Pommes und 2 Saucen nach Wahl. Eine großzügige Box, ideal zum Teilen."] }
    ]},
    { c: "burgers", items: [
      { id: "smash-burger", n: "Smash Burger", p: 7, t: [] },
      { id: "daltons-menu", n: "The Dalton's Menu", p: 14.8, t: [] },
      { id: "smokey-menu", n: "The Smokey Menu", p: 14, t: [] },
      { id: "william-menu", n: "William Menu", p: 15, t: [] },
      { id: "joe", n: "Joe", p: 10, t: [] }
    ]},
    { c: "philly", items: [
      { id: "original-philly", n: "The Original Philly's", p: 12.9, t: ["fav"], d: [
        "Long potato bun, sliced beef, cooked onion, caramelised bell pepper, mature cheddar, lettuce and Philadelphia cream cheese.",
        "Pain long pomme de terre, bœuf émincé, oignon cuit, poivron caramélisé, cheddar affiné, salade et Philadelphia.",
        "Langes Kartoffelbrötchen, Rindfleisch in Streifen, gegarte Zwiebeln, karamellisierte Paprika, gereifter Cheddar, Salat und Philadelphia."] },
      { id: "chicin-philly", n: "The Chic'in Philly's", p: 15.8, t: [] },
      { id: "dalton-philly", n: "The Dalton Philly's", p: 16.8, t: [] }
    ]},
    { c: "more", items: [
      { id: "tacos-tenders", n: "Tacos Tenders", p: 9, t: [] },
      { id: "tray-beef", n: "Tray Beef", p: 16.9, t: [] },
      { id: "tenders-4", n: "4 Tenders", p: 6.9, t: [] },
      { id: "frite-cheddar-bacon", n: "Frite Cheddar Bacon", p: 5.9, t: [] }
    ]},
    { c: "drinks", drinks: ["Cristaline", "Coca-Cola", "Coca-Cola Zero", "Coca-Cola Cherry", "Fanta Orange"] }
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
    cat_more:     ["Tacos & snacks", "Tacos & snacks", "Tacos & Snacks"],
    cat_drinks:   ["Drinks", "Boissons", "Getränke"],
    drinks_note:  ["Soft drinks and water. Ask our team for today's selection.", "Sodas et eau. Demandez la sélection du jour à notre équipe.", "Softdrinks und Wasser. Fragen Sie unser Team nach der Tagesauswahl."],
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
