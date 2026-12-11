/* ==========================================================================
   Dalton Eat's - all editable content lives in this file.
   Change SITE (contact, hours), MENU (dishes, prices) and I18N (texts).
   Every translated text is [English, Français, Deutsch].
   ========================================================================== */

window.DALTON = {

  SITE: {
    name: "Dalton Eat's",
    placeholder: true,                       // set to false once real details are filled in
    phone: "+352 00 00 00 00",               // PLACEHOLDER
    phoneHref: "+3520000000",                // PLACEHOLDER (digits only)
    email: "hello@example.com",              // PLACEHOLDER
    address: ["Rue de l'Exemple 1", "L-0000 Luxembourg"],   // PLACEHOLDER
    mapQuery: "Luxembourg City",             // what the map shows: use the full address
    timezone: "Europe/Luxembourg",
    // 0 = Sunday ... 6 = Saturday. Use closed:true for a day off.
    hours: {
      1: { closed: true },
      2: { open: "11:30", close: "22:00" },
      3: { open: "11:30", close: "22:00" },
      4: { open: "11:30", close: "22:00" },
      5: { open: "11:30", close: "23:00" },
      6: { open: "11:30", close: "23:00" },
      0: { open: "12:00", close: "21:00" }
    },
    gallery: 8                               // photos expected: img/gallery/1.jpg ... 8.jpg
  },

  /* Menu categories, in display order. Items: n = name, p = price (EUR),
     d = [en, fr, de] description, t = tags (veg, hot, fav) */
  MENU: [
    { c: "starters", items: [
      { n: "Crispy Onion Rings", p: 6.5, t: ["veg"], d: [
        "Beer-battered, golden and crunchy, with smoky dip.",
        "En pâte à la bière, dorés et croustillants, sauce fumée.",
        "Im Bierteig, goldbraun und knusprig, mit Rauch-Dip."] },
      { n: "Loaded Nachos", p: 9.5, t: ["veg"], d: [
        "Melted cheese, jalapeños, pico de gallo and sour cream.",
        "Fromage fondu, jalapeños, pico de gallo et crème aigre.",
        "Geschmolzener Käse, Jalapeños, Pico de Gallo und saure Sahne."] },
      { n: "Buffalo Wings", p: 9, t: ["hot"], d: [
        "Eight wings in a spicy glaze, with ranch dressing.",
        "Huit ailes de poulet au glaçage épicé, sauce ranch.",
        "Acht Wings mit scharfer Glasur und Ranch-Dressing."] },
      { n: "Chili Cheese Fries", p: 8, t: [], d: [
        "Crispy fries under beef chili and cheddar.",
        "Frites croustillantes, chili de bœuf et cheddar.",
        "Knusprige Pommes mit Rinder-Chili und Cheddar."] }
    ]},
    { c: "burgers", items: [
      { n: "The Outlaw", p: 15.5, t: ["fav"], d: [
        "Beef patty, cheddar, crispy bacon, pickles and BBQ sauce.",
        "Steak de bœuf, cheddar, bacon croustillant, cornichons et sauce BBQ.",
        "Rindfleisch-Patty, Cheddar, knuspriger Speck, Gurken und BBQ-Sauce."] },
      { n: "The Sheriff", p: 14.5, t: [], d: [
        "Beef patty, Swiss cheese, caramelised onions and mustard mayo.",
        "Steak de bœuf, emmental, oignons caramélisés et mayo moutarde.",
        "Rindfleisch-Patty, Schweizer Käse, karamellisierte Zwiebeln, Senf-Mayo."] },
      { n: "Pulled Pork Burger", p: 14, t: [], d: [
        "Slow-smoked pulled pork, crunchy coleslaw, BBQ glaze.",
        "Effiloché de porc fumé lentement, coleslaw croquant, glaçage BBQ.",
        "Langsam geräuchertes Pulled Pork, knackiger Krautsalat, BBQ-Glasur."] },
      { n: "Prairie Veggie", p: 13.5, t: ["veg"], d: [
        "Plant-based patty, avocado, tomato and chipotle mayo.",
        "Steak végétal, avocat, tomate et mayo chipotle.",
        "Pflanzliches Patty, Avocado, Tomate und Chipotle-Mayo."] }
    ]},
    { c: "wraps", items: [
      { n: "The Baguette", p: 8.5, t: [], d: [
        "Crusty baguette with ham, cheese, rocket, red onion and tomato.",
        "Baguette croustillante, jambon, fromage, roquette, oignon rouge et tomate.",
        "Knuspriges Baguette mit Schinken, Käse, Rucola, roten Zwiebeln und Tomate."] },
      { n: "Crispy Chicken Sandwich", p: 9.5, t: ["fav"], d: [
        "Crispy chicken, lettuce, tomato, pickles and house sauce.",
        "Poulet croustillant, salade, tomate, cornichons et sauce maison.",
        "Knuspriges Hähnchen, Salat, Tomate, Gurken und Haussauce."] },
      { n: "Grilled Wrap", p: 8.5, t: [], d: [
        "Warm grilled wrap with seasoned meat, fries, salad and garlic sauce.",
        "Wrap grillé avec viande épicée, frites, salade et sauce à l'ail.",
        "Warmer gegrillter Wrap mit gewürztem Fleisch, Pommes, Salat und Knoblauchsauce."] },
      { n: "Wings & Salad Box", p: 12, t: ["hot"], d: [
        "Crispy chicken wings on a fresh salad with avocado and tomato.",
        "Ailes de poulet croustillantes sur salade fraîche, avocat et tomate.",
        "Knusprige Hähnchenflügel auf frischem Salat mit Avocado und Tomate."] }
    ]},
    { c: "sides", items: [
      { n: "Fries", p: 4.5, t: ["veg"], d: [
        "Crispy and salted.", "Croustillantes et salées.", "Knusprig und gesalzen."] },
      { n: "Coleslaw", p: 4, t: ["veg"], d: [
        "Creamy and crunchy.", "Crémeux et croquant.", "Cremig und knackig."] },
      { n: "Mac & Cheese", p: 6, t: ["veg"], d: [
        "Baked with a golden cheese crust.", "Gratiné, avec une croûte de fromage dorée.", "Überbacken mit goldener Käsekruste."] },
      { n: "Corn on the Cob", p: 4.5, t: ["veg"], d: [
        "Grilled with butter and herbs.", "Grillé, beurre et herbes.", "Gegrillt, mit Butter und Kräutern."] }
    ]},
    { c: "desserts", items: [
      { n: "Apple Pie", p: 6.5, t: ["veg"], d: [
        "Warm, with a scoop of vanilla ice cream.", "Chaude, avec une boule de glace vanille.", "Warm, mit einer Kugel Vanilleeis."] },
      { n: "Chocolate Brownie", p: 7, t: ["veg"], d: [
        "Fudgy, served warm with whipped cream.", "Fondant, servi tiède avec de la chantilly.", "Saftig, warm serviert mit Schlagsahne."] },
      { n: "New York Cheesecake", p: 6.5, t: ["veg"], d: [
        "Creamy, on a buttery biscuit base.", "Crémeux, sur un sablé au beurre.", "Cremig, auf Butterkeksboden."] },
      { n: "Ice Cream Sundae", p: 5.5, t: ["veg"], d: [
        "Three scoops, sauce and nuts.", "Trois boules, sauce et noix.", "Drei Kugeln, Sauce und Nüsse."] }
    ]},
    { c: "drinks", items: [
      { n: "Homemade Iced Tea", p: 4.5, t: ["veg"], d: [
        "Peach or lemon.", "Pêche ou citron.", "Pfirsich oder Zitrone."] },
      { n: "Craft Beer (33 cl)", p: 5.5, t: [], d: [
        "Ask for today's selection.", "Demandez la sélection du jour.", "Fragen Sie nach der Tagesauswahl."] },
      { n: "Whiskey Sour", p: 10, t: [], d: [
        "Bourbon, lemon, a touch of sugar.", "Bourbon, citron, une touche de sucre.", "Bourbon, Zitrone, ein Hauch Zucker."] },
      { n: "Coffee", p: 3, t: ["veg"], d: [
        "Strong, black and honest.", "Fort, noir et sincère.", "Stark, schwarz und ehrlich."] }
    ]}
  ],

  I18N: {
    skip:        ["Skip to content", "Aller au contenu", "Zum Inhalt springen"],
    nav_menu:    ["Menu", "La carte", "Speisekarte"],
    nav_gallery: ["Gallery", "Galerie", "Galerie"],
    nav_visit:   ["Visit", "Venir", "Besuch"],
    nav_toggle:  ["Open menu", "Ouvrir le menu", "Menü öffnen"],

    hero_kicker: ["Burgers, sandwiches & wraps", "Burgers, sandwichs & wraps", "Burger, Sandwiches & Wraps"],
    hero_lead:   ["Big flavours, generous portions and a pinch of Wild West attitude. Made fresh, served fast.",
                  "De grosses saveurs, des portions généreuses et une pincée d'esprit Far West. Préparé frais, servi vite.",
                  "Große Aromen, großzügige Portionen und eine Prise Wildwest-Attitüde. Frisch zubereitet, schnell serviert."],
    cta_menu:    ["See the menu", "Voir la carte", "Zur Speisekarte"],
    cta_visit:   ["Find us", "Nous trouver", "So finden Sie uns"],
    wanted_1:    ["Wanted", "Recherchés", "Gesucht"],
    wanted_2:    ["Hungry outlaws", "Affamés en cavale", "Hungrige Outlaws"],
    wanted_3:    ["Reward: one unforgettable meal", "Récompense : un repas inoubliable", "Belohnung: ein unvergessliches Essen"],

    m1: ["Burgers", "Burgers", "Burger"],
    m2: ["Sandwiches", "Sandwichs", "Sandwiches"],
    m3: ["Wraps", "Wraps", "Wraps"],
    m4: ["Crispy wings", "Ailes croustillantes", "Knusprige Wings"],

    about_eyebrow: ["Our story", "Notre esprit", "Unser Spirit"],
    about_title:   ["Pull up a chair, partner.", "Prenez place, partenaire.", "Setzt euch, Partner."],
    about_text:    ["Dalton Eat's is where good food meets a little frontier mischief. Our burgers are built to order, our sandwiches and wraps are packed generously, and everything is made fresh. Come hungry, leave happy.",
                    "Chez Dalton Eat's, la bonne cuisine rencontre un brin de malice du Far West. Nos burgers sont préparés à la commande, nos sandwichs et wraps sont généreusement garnis et tout est fait frais. Venez avec l'appétit, repartez le sourire aux lèvres.",
                    "Bei Dalton Eat's trifft gutes Essen auf einen Hauch Pioniergeist. Unsere Burger entstehen auf Bestellung, Sandwiches und Wraps sind großzügig belegt und alles ist frisch zubereitet. Kommt hungrig, geht glücklich."],
    f1t: ["Made fresh", "Préparé frais", "Frisch zubereitet"],
    f1d: ["Fresh ingredients, prepared when you order.", "Des produits frais, préparés à la commande.", "Frische Zutaten, zubereitet auf Bestellung."],
    f2t: ["Burgers to order", "Burgers à la commande", "Burger auf Bestellung"],
    f2d: ["Juicy, stacked high and grilled when you order.", "Juteux, bien garnis et grillés au moment de la commande.", "Saftig, hoch gestapelt und frisch gegrillt."],
    f3t: ["Saloon spirit", "Esprit saloon", "Saloon-Spirit"],
    f3d: ["Warm welcome, big plates, good company.", "Accueil chaleureux, grandes assiettes, bonne ambiance.", "Herzlicher Empfang, große Teller, gute Gesellschaft."],

    menu_eyebrow: ["The menu", "La carte", "Die Karte"],
    menu_title:   ["Grub worth riding for", "Des plats pour lesquels on chevauche", "Essen, für das man reitet"],
    menu_note:    ["Prices in euros. Please ask our team about allergens.", "Prix en euros. Demandez à notre équipe pour les allergènes.", "Preise in Euro. Bitte fragen Sie unser Team nach Allergenen."],
    cat_starters: ["Starters", "Entrées", "Vorspeisen"],
    cat_burgers:  ["Burgers", "Burgers", "Burger"],
    cat_wraps:    ["Sandwiches & wraps", "Sandwichs & wraps", "Sandwiches & Wraps"],
    cat_sides:    ["Sides", "Accompagnements", "Beilagen"],
    cat_desserts: ["Desserts", "Desserts", "Desserts"],
    cat_drinks:   ["Drinks", "Boissons", "Getränke"],
    tag_veg:      ["Veggie", "Végé", "Vegetarisch"],
    tag_hot:      ["Spicy", "Épicé", "Scharf"],
    tag_fav:      ["House favourite", "Coup de cœur", "Hausfavorit"],

    gal_eyebrow: ["Gallery", "Galerie", "Galerie"],
    gal_title:   ["A taste of the ranch", "Un avant-goût du ranch", "Ein Vorgeschmack auf die Ranch"],
    g1: ["The Outlaw burger", "Le burger Outlaw", "Der Outlaw-Burger"],
    g2: ["Crispy wings", "Ailes croustillantes", "Knusprige Wings"],
    g3: ["Cold beer", "Bière bien fraîche", "Eiskaltes Bier"],
    g4: ["Made fresh", "Préparé frais", "Frisch zubereitet"],
    g5: ["The saloon", "Le saloon", "Der Saloon"],
    g6: ["Big plates, big smiles", "Grandes assiettes, grands sourires", "Große Teller, breites Grinsen"],
    g7: ["Dessert time", "L'heure du dessert", "Zeit für Dessert"],
    g8: ["Good company", "Bonne compagnie", "Gute Gesellschaft"],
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
    map_title:     ["Map", "Carte", "Karte"],
    footer_rights: ["All rights reserved.", "Tous droits réservés.", "Alle Rechte vorbehalten."],
    footer_top:    ["Back to top", "Haut de page", "Nach oben"]
  }
};
