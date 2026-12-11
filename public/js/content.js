/* ==========================================================================
   Dalton Eat's - all editable content lives in this file.
   SITE: contact + opening hours   PHOTOS: which photos exist
   MENU: dishes and prices         I18N: texts, each [English, Français, Deutsch]
   ========================================================================== */

window.DALTON = {

  SITE: {
    name: "Dalton Eat's",
    placeholder: false,
    email: "",                                   // leave empty to hide
    timezone: "Europe/Luxembourg",
    // Loyalty programme: 1 point per EUR spent (set in functions/_shared.js). Rewards shown on the page:
    rewards: [
      { pts: 50,  t: ["a free dessert", "un dessert offert", "ein Gratis-Dessert"] },
      { pts: 70,  t: ["a free tacos", "un tacos offert", "einen Gratis-Tacos"] },
      { pts: 100, t: ["a free Box du Peuple", "un Box du Peuple offert", "eine Gratis Box du Peuple"] },
      { pts: 200, t: ["a free haircut at Vintage Barber Shop", "une coupe offerte chez Vintage Barber Shop", "einen Gratis-Haarschnitt bei Vintage Barber Shop"] },
      { pts: 400, t: ["a €30 gift card at Yasmine Beauty", "une carte cadeau de 30 € chez Yasmine Beauty", "eine 30-€-Geschenkkarte bei Yasmine Beauty"] },
      { pts: 500, t: ["a new partner reward (coming soon)", "une nouvelle collaboration (bientôt)", "eine neue Partner-Prämie (bald)"] },
      { pts: 600, t: ["a new partner reward (coming soon)", "une nouvelle collaboration (bientôt)", "eine neue Partner-Prämie (bald)"] },
      { pts: 700, t: ["a new partner reward (coming soon)", "une nouvelle collaboration (bientôt)", "eine neue Partner-Prämie (bald)"] }
    ],
    // true = "My points" shows example points (not real). Set to false once it is linked to the real points system.
    pointsDemo: true,
    // Where to order online (shown on every Order button)
    orders: [
      { label: "Wolt", cls: "wolt", links: [
        { loc: "esch", url: "https://wolt.com/en/lux/luxembourg-south/restaurant/chez-dalton-esch" },
        { loc: "city", url: "https://wolt.com/en/lux/luxembourg/restaurant/dalton-eats" } ] },
      { label: "Uber Eats", cls: "uber", links: [
        { loc: "esch", url: "https://www.ubereats.com/lu/store/dalton-eats-esch/2JWbXZLCVKCnZjtfXvHTeg" },
        { loc: "city", url: "https://www.ubereats.com/lu/store/dalton-eats-luxembourg-ville/1QiX9DnJUSaaJmtiKTm2HQ" } ] }
    ],
    // The restaurants. hours: 0 = Sunday ... 6 = Saturday, each a list of [open, close] slots, or closed:true
    locations: [
      {
        id: "esch",
        name: ["Esch-sur-Alzette", "Esch-sur-Alzette", "Esch-sur-Alzette"],
        address: ["53 Rue de la Libération", "L-4210 Esch-sur-Alzette"],
        city: "Esch-sur-Alzette", postalCode: "L-4210", street: "53 Rue de la Libération",
        mapQuery: "53 Rue de la Libération, 4210 Esch-sur-Alzette, Luxembourg",
        phone: "+352 27 77 02 50", phoneHref: "+35227770250",
        hours: {
          1: [["11:00", "00:00"]],
          2: [["11:00", "00:00"]],
          3: [["11:00", "00:00"]],
          4: [["11:00", "00:00"]],
          5: [["11:00", "13:00"], ["14:00", "00:00"]],
          6: [["11:00", "00:00"]],
          0: [["18:00", "00:00"]]
        }
      },
      {
        id: "city",
        name: ["Luxembourg-Ville", "Luxembourg-Ville", "Luxemburg-Stadt"],
        address: ["22 Rue des Bains", "L-1212 Luxembourg"],
        city: "Luxembourg", postalCode: "L-1212", street: "22 Rue des Bains",
        mapQuery: "22 Rue des Bains, 1212 Luxembourg",
        phone: "+352 27 67 36 69", phoneHref: "+35227673669",
        hours: {
          1: [["11:00", "23:00"]],
          2: [["11:00", "23:00"]],
          3: [["11:00", "23:00"]],
          4: [["11:00", "23:00"]],
          5: [["11:00", "13:00"], ["14:00", "00:00"]],
          6: [["11:00", "00:00"]],
          0: [["18:00", "23:30"]]
        }
      }
    ]
  },

  /* Photos. menu: list of item ids that have a file img/menu/<id>.jpg
     gallery: number of files img/gallery/1.jpg ... N.jpg (0 hides the gallery section) */
  PHOTOS: {
    menu: ["avrelle", "box-du-peuple", "box-duo", "box-premium", "cheesecake", "cheetos", "chicin", "chicin-philly", "chicin-supreme", "chicin-supreme-philly", "chicken-donuts", "coca-cola", "coca-cola-cherry", "coca-cola-zero", "cristaline", "dalton-philly", "daltons", "donuts", "fanta-exotic", "fanta-orange", "fanta-strawberry-kiwi", "frite-cheddar-bacon", "frites", "ice-tea", "jack", "jalapenos", "joe", "milkshake", "mozza-sticks", "original-philly", "original-rice", "salad-season", "shake-bueno", "shake-speculoos", "smash-creamy", "smash-kids", "smokey", "spicy-rice", "sprite", "sweet-rice", "tacos-cordon-bleu", "tacos-cordon-bleu-steak", "tacos-tenders", "tacos-tenders-cordon-bleu", "tarte", "tenders-4", "tray-beef", "tray-chicken", "tray-veggie", "tropico", "veggie", "veggie-philly", "william", "wings", "winter-smash"],
    gallery: 0
  },

  /* Menu. id = photo file name, n = name, p = price (EUR), pm = price as a "menu" (with fries and a drink),
     d = [en, fr, de] description (optional), t = tags (fav, hot).
     Source: Uber Eats Esch prices where available, otherwise the Dalton Eat's listing on Wolt. */
  /* One menu per restaurant (ids match SITE.locations). Prices differ between the two. */
  MENUS: {
    esch: [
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
          "Goldene, knusprige Pommes und 2 Saucen nach Wahl. Eine großzügige Box, ideal zum Teilen."] },
        { id: "box-duo", n: "Box Duo", p: 12, t: [] }
      ]},
      { c: "burgers", note: "menu_hint", items: [
        { id: "daltons", n: "The Dalton's", p: 9, pm: 14, t: ["fav"] },
        { id: "smokey", n: "The Smokey", p: 9, pm: 14, t: [] },
        { id: "chicin", n: "The Chic'in", p: 9, pm: 14, t: [] },
        { id: "chicin-supreme", n: "The Chic'in Supreme", p: 9, pm: 14, t: [] },
        { id: "veggie", n: "Veggie", p: 9.9, pm: 14, t: [] },
        { id: "cheetos", n: "Cheetos Flaming Hot", p: 9.9, pm: 14, t: ["hot"] },
        { id: "smash-creamy", n: "Smash Very Creamy", p: 9.9, pm: 15, t: [] },
        { id: "winter-smash", n: "Winter Smash Burger", p: 9.9, pm: 15, t: [] }
      ]},
      { c: "philly", note: "menu_hint", items: [
        { id: "original-philly", n: "The Original Philly's", p: 11.9, pm: 15.8, t: [], d: [
          "Long potato bun, sliced beef, cooked onion, caramelised bell pepper, mature cheddar, lettuce and Philadelphia cream cheese.",
          "Pain long pomme de terre, bœuf émincé, oignon cuit, poivron caramélisé, cheddar affiné, salade et Philadelphia.",
          "Langes Kartoffelbrötchen, Rindfleisch in Streifen, gegarte Zwiebeln, karamellisierte Paprika, gereifter Cheddar, Salat und Philadelphia."] },
        { id: "dalton-philly", n: "The Dalton Philly's", p: 11.9, pm: 15.8, t: [] },
        { id: "chicin-philly", n: "The Chic'in Philly's", p: 10.9, pm: 14.8, t: [] },
        { id: "chicin-supreme-philly", n: "The Chic'in Supreme", p: 10.9, pm: 14.8, t: [] },
        { id: "veggie-philly", n: "The Veggie Philly's", p: 9.9, pm: 13.8, t: [] }
      ]},
      { c: "saveurs", note: "menu_hint", items: [
        { id: "joe", n: "Joe", p: 10, pm: 15, t: [] },
        { id: "william", n: "William", p: 10, pm: 15, t: [] },
        { id: "jack", n: "Jack", p: 10, pm: 15, t: [] },
        { id: "avrelle", n: "Avrelle", p: 10, pm: 15, t: [] }
      ]},
      { c: "tacos", note: "menu_hint", items: [
        { id: "tacos-tenders", n: "Tacos Tenders", p: 9, pm: 15, t: [] },
        { id: "tacos-cordon-bleu", n: "Tacos Cordon Bleu", p: 9, pm: 15, t: [] },
        { id: "tacos-tenders-cordon-bleu", n: "Tacos Tenders Cordon Bleu", p: 9, pm: 15, t: [] },
        { id: "tacos-cordon-bleu-steak", n: "Tacos Cordon Bleu Steak", p: 9, pm: 15, t: [] }
      ]},
      { c: "trays", items: [
        { id: "tray-beef", n: "Tray Beef", p: 17.9, t: [] },
        { id: "tray-chicken", n: "Tray Chicken", p: 17.9, t: [] },
        { id: "tray-veggie", n: "Tray Veggie", p: 17.9, t: [] },
        { id: "salad-season", n: "Salad of the Season", p: 12.9, t: [] }
      ]},
      { c: "snacks", items: [
        { id: "tenders-4", n: "4 Tenders", p: 6.9, t: ["fav"] },
        { id: "chicken-donuts", n: "4 Chicken Donuts", p: 6.9, t: [] },
        { id: "wings", n: "6 Wings", p: 6.9, t: [] },
        { id: "frites", n: "Fries", p: 4.9, t: [] },
        { id: "frite-cheddar-bacon", n: "Fries Cheddar Bacon", p: 5.9, t: [] },
        { id: "jalapenos", n: "6 Jalapeños", p: 5.9, t: [] },
        { id: "mozza-sticks", n: "6 Mozza Sticks", p: 5.9, t: [] }
      ]},
      { c: "sweet", items: [
        { id: "tarte", n: "Tarte", p: 3, t: [] },
        { id: "donuts", n: "Donuts", p: 3, t: [] },
        { id: "milkshake", n: "Milkshake", p: 6.9, t: [] }
      ]},
      { c: "drinks", drinks: [
        ["cristaline", "Water", 2], ["coca-cola", "Coca-Cola", 2], ["coca-cola-zero", "Coca-Cola Zero", 2],
        ["coca-cola-cherry", "Coca-Cola Cherry", 2], ["ice-tea", "Lipton Ice Tea Peach", 2], ["sprite", "Sprite", 2], ["fanta-orange", "Fanta Orange", 2]
      ]}

    ],
    city: [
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
      { id: "daltons", n: "The Dalton's", p: 9, pm: 15, t: ["fav"] },
      { id: "smokey", n: "Smokey", p: 9, pm: 15, t: [] },
      { id: "chicin", n: "Chic'in", p: 9, pm: 15, t: [] },
      { id: "chicin-supreme", n: "Chic'in Suprême", p: 9.5, pm: 15, t: [] },
      { id: "veggie", n: "Veggie", p: 9.9, pm: 15, t: [] },
      { id: "cheetos", n: "Cheetos Flaming Hot", p: 9.9, pm: 13.8, t: ["hot"] },
      { id: "smash-creamy", n: "Smash Very Creamy", p: 10.5, pm: 15, t: [] },
      { id: "winter-smash", n: "Winter Smash Burger", p: 10.5, pm: 15, t: [] }
    ]},
    { c: "philly", note: "menu_hint", items: [
      { id: "original-philly", n: "The Original Philly's", p: 13, pm: 17, t: [], d: [
        "Long potato bun, sliced beef, cooked onion, caramelised bell pepper, mature cheddar, lettuce and Philadelphia cream cheese.",
        "Pain long pomme de terre, bœuf émincé, oignon cuit, poivron caramélisé, cheddar affiné, salade et Philadelphia.",
        "Langes Kartoffelbrötchen, Rindfleisch in Streifen, gegarte Zwiebeln, karamellisierte Paprika, gereifter Cheddar, Salat und Philadelphia."] },
      { id: "dalton-philly", n: "The Dalton Philly's", p: 13, pm: 17, t: [] },
      { id: "chicin-philly", n: "The Chic'in Philly's", p: 13, pm: 17, t: [] },
      { id: "chicin-supreme-philly", n: "The Chic'in Supreme", p: 13, pm: 17, t: [] },
      { id: "veggie-philly", n: "Veggie Philly's", p: 13, pm: 13.8, t: [] }
    ]},
    { c: "saveurs", items: [
      { id: "joe", n: "Joe", p: 10, t: [] },
      { id: "jack", n: "Jack", p: 10, t: [] },
      { id: "william", n: "William", p: 10, t: [] },
      { id: "avrelle", n: "Avrelle", p: 10, t: [] }
    ]},
    { c: "trays", items: [
      { id: "tray-beef", n: "Tray Beef", p: 17.9, t: [] },
      { id: "tray-chicken", n: "Tray Chicken", p: 17.9, t: [] },
      { id: "tray-veggie", n: "Tray Veggie", p: 17.9, t: [] },
      { id: "salad-season", n: "Salad Season", p: 12.9, t: [] }
    ]},
    { c: "snacks", items: [
      { id: "tenders-4", n: "4 Tenders", p: 6.9, t: ["fav"] },
      { id: "chicken-donuts", n: "4 Chicken Donuts", p: 6.9, t: [] }
    ]},
    { c: "kids", items: [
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
      ["cristaline", "Cristaline", 2], ["coca-cola", "Coca-Cola", 3], ["coca-cola-zero", "Coca-Cola Zero", 3],
      ["coca-cola-cherry", "Coca-Cola Cherry", 3], ["fanta-orange", "Fanta Orange", 3], ["fanta-exotic", "Fanta Exotic", 3],
      ["fanta-strawberry-kiwi", "Fanta Strawberry & Kiwi", 3], ["sprite", "Sprite", 3], ["tropico", "Tropico", 3]
    ]}
    ]
  },

  I18N: {
    skip:        ["Skip to content", "Aller au contenu", "Zum Inhalt springen"],
    nav_menu:    ["Menu", "La carte", "Speisekarte"],
    nav_gallery: ["Gallery", "Galerie", "Galerie"],
    nav_visit:   ["Visit us", "Venez nous voir", "Besuchen Sie uns"],
    nav_points:  ["My points", "Mes points", "Meine Punkte"],
    pts_eyebrow: ["Loyalty club", "Club fidélité", "Treueclub"],
    pts_title:   ["My points", "Mes points", "Meine Punkte"],
    pts_lead:    ["Earn 1 point for every €1 you spend at the restaurant and swap your points for free food. Enter your phone number to see your points.",
                  "Gagnez 1 point pour chaque 1 € dépensé au restaurant et échangez vos points contre de la nourriture. Entrez votre numéro de téléphone pour voir vos points.",
                  "Sammeln Sie 1 Punkt pro 1 € Umsatz im Restaurant und tauschen Sie Ihre Punkte gegen Essen. Geben Sie Ihre Telefonnummer ein, um Ihre Punkte zu sehen."],
    pts_phone:   ["Your phone number", "Votre numéro de téléphone", "Ihre Telefonnummer"],
    pts_btn:     ["Show my points", "Voir mes points", "Meine Punkte anzeigen"],
    pts_welcome: ["Welcome {n}!", "Bienvenue {n} !", "Willkommen {n}!"],
    pts_have:    ["You have {p} points", "Vous avez {p} points", "Sie haben {p} Punkte"],
    pts_have1:   ["You have 1 point", "Vous avez 1 point", "Sie haben 1 Punkt"],
    pts_next:    ["{d} more points for {r}", "Encore {d} points pour {r}", "Noch {d} Punkte für {r}"],
    pts_can:     ["You can claim {r}. Just ask our team!", "Vous pouvez obtenir {r}. Demandez à notre équipe !", "Sie können {r} einlösen. Fragen Sie einfach unser Team!"],
    pts_notfound:["We can't find this number. Ask our team at the counter to join, it's free!", "Nous ne trouvons pas ce numéro. Demandez à notre équipe au comptoir de vous inscrire, c'est gratuit !", "Diese Nummer ist nicht registriert. Fragen Sie unser Team an der Theke, die Anmeldung ist kostenlos!"],
    pts_badphone:["Please enter a valid phone number.", "Veuillez saisir un numéro de téléphone valide.", "Bitte geben Sie eine gültige Telefonnummer ein."],
    pts_error:   ["Something went wrong. Please try again.", "Une erreur est survenue. Veuillez réessayer.", "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut."],
    pts_toomany: ["Too many tries. Please wait a few minutes.", "Trop d'essais. Patientez quelques minutes.", "Zu viele Versuche. Bitte warten Sie einige Minuten."],
    pts_demo:    ["Preview: example points, not your real balance yet.", "Aperçu : points d'exemple, pas encore votre solde réel.", "Vorschau: Beispielpunkte, noch nicht Ihr echter Stand."],
    pts_rewards: ["Rewards", "Récompenses", "Prämien"],
    pts_unit:    ["points", "points", "Punkte"],
    pts_privacy: ["Your number is only used for the loyalty programme.", "Votre numéro n'est utilisé que pour le programme de fidélité.", "Ihre Nummer wird nur für das Treueprogramm verwendet."],
    nav_order:   ["Order", "Commander", "Bestellen"],
    nav_toggle:  ["Open menu", "Ouvrir le menu", "Menü öffnen"],

    hero_halal:  ["100% Halal", "100 % Halal", "100 % Halal"],
    hero_kicker: ["Western-style kitchen", "Cuisine à l'ambiance western", "Küche mit Western-Flair"],
    hero_t1:     ["Big flavours.", "De grosses saveurs.", "Große Aromen."],
    hero_t2:     ["Wild attitude.", "Esprit sauvage.", "Wilde Attitüde."],
    hero_lead:   ["Smash burgers, Philly's, crispy rice bowls and sharing boxes, served in Esch-sur-Alzette.",
                  "Smash burgers, Philly's, riz crousty et box à partager, servis à Esch-sur-Alzette.",
                  "Smash Burger, Philly's, knuspriger Reis und Sharing-Boxen in Esch-sur-Alzette."],
    cta_order:   ["Order online", "Commander en ligne", "Online bestellen"],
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
    menu_more:    ["Hungry? Order online", "Une petite faim ? Commandez en ligne", "Hunger? Jetzt online bestellen"],
    cat_rice:     ["Crousty Rice", "Riz Crousty", "Crousty Reis"],
    cat_boxes:    ["Boxes", "Box", "Boxen"],
    cat_burgers:  ["Burgers", "Burgers", "Burger"],
    cat_philly:   ["Philly's", "Philly's", "Philly's"],
    cat_kids:     ["Kids", "Enfants", "Kinder"],
    menu_for:     ["Menu and prices for", "Carte et prix pour", "Speisekarte und Preise für"],
    cat_tacos:    ["Tacos", "Tacos", "Tacos"],
    cat_saveurs:  ["Les Saveurs Dalton", "Les Saveurs Dalton", "Les Saveurs Dalton"],
    cat_trays:    ["Trays & salad", "Plateaux & salade", "Trays & Salat"],
    cat_snacks:   ["Finger food", "Finger food", "Fingerfood"],
    cat_sweet:    ["Desserts & shake", "Desserts & milkshake", "Desserts & Shake"],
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
    contact_title: ["Say howdy", "Contact", "Kontakt"],
    closed_day:    ["Closed", "Fermé", "Geschlossen"],
    open_now:      ["Open now, until {t}", "Ouvert, jusqu'à {t}", "Jetzt geöffnet, bis {t}"],
    closed_now:    ["Closed right now", "Actuellement fermé", "Derzeit geschlossen"],
    btn_call:      ["Call us", "Appeler", "Anrufen"],
    btn_dir:       ["Get directions", "Itinéraire", "Route planen"],
    btn_mail:      ["Email us", "Écrire", "E-Mail senden"],
    order_on:      ["Order online", "Commander en ligne", "Online bestellen"],
    btn_map:       ["Show on map", "Voir sur la carte", "Auf der Karte zeigen"],
    addr_title:    ["Find us", "Nous trouver", "So finden Sie uns"],
    footer_rights: ["All rights reserved.", "Tous droits réservés.", "Alle Rechte vorbehalten."],
    footer_top:    ["Back to top", "Haut de page", "Nach oben"]
  }
};
