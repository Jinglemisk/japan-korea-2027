// Japan & Seoul Trip Pool — 27 Feb – 13 Mar 2027 (2 Adults)
// ECB Reference FX (Dec 24, 2026): 1 EUR = 55.19 TRY | 173.21 JPY | 1,427.52 KRW

window.TRIP_DATA = {
  meta: {
    title: "Japan & Seoul 2027",
    dates: "27 Feb – 13 Mar 2027",
    nightsTotal: 14,
    guests: 2,
    origin: "Istanbul (IST)",
    fx: {
      TRY: 55.19,
      JPY: 173.21,
      KRW: 1427.52,
      updated: "ECB Dec 24, 2026"
    }
  },

  alerts: [
    {
      id: "alert-suntory",
      severity: "danger",
      label: "HALL CLOSURES",
      title: "Suntory Hall closes Mar 1 – Aug 31, 2027; Tokyo Bunka Kaikan closed all 2027",
      body: "Sun Feb 28 is Suntory Hall's final concert before its 6-month renovation. March orchestral concerts relocate to Tokyo Metropolitan Theatre, Tokyo Opera City, and Muza Kawasaki."
    },
    {
      id: "alert-mahler",
      severity: "ok",
      label: "DATE ANCHORS",
      title: "Twin Mahler window (Mar 4–7) and Kabukiza opening (Mar 5)",
      body: "Seoul Phil plays Mahler 5 on Mar 4–6; Yomiuri Nippon plays Mahler 1 + Hans Rott in Tokyo on Mar 6–7; TMSO plays Ravel Pictures on Mar 3; Kabukiza March Grand Kabuki runs daily Mar 5–13 with no dark days."
    },
    {
      id: "alert-bookings",
      severity: "warn",
      label: "BOOKING LEAD TIME",
      title: "Kikunoi, Kitcho, and Mahler windows are open now",
      body: "Trip starts in roughly 9 weeks. Submit kaiseki and Mahler requests immediately. Changdeokgung Secret Garden opens 6 days ahead (10:00 KST); Leeum opens 14 days ahead."
    },
    {
      id: "alert-history",
      severity: "info",
      label: "2027 SITE STATUS",
      title: "Edo-Tokyo Museum reopened Mar 2026; Gifu Castle keep closed until Oct 2027",
      body: "Edo-Tokyo Museum is open for Feb–Mar 2027. Gifu Castle keep is closed for seismic work, Nagoya Castle main tenshu remains closed (Honmaru Palace is open), and Daitoku-ji Soken-in stays closed until late March."
    },
    {
      id: "alert-logistics",
      severity: "info",
      label: "LOGISTICS & CLOSURES",
      title: "Airport tax-free refunds, Bukchon curfew, Monday closures",
      body: "Since Nov 2026, Japan tax-free (min ¥5,500) is refunded digitally at the airport before baggage drop (carry passport). Bukchon Red Zone enforces a 10:00–17:00 curfew (₩100,000 fine). Most museums in both countries close Mondays (Mar 1 and Mar 8)."
    }
  ],

  flightRoutes: [
    {
      id: "route-b",
      tag: "RECOMMENDED",
      name: "Route B — Japan First, Seoul Finale",
      routing: "IST → HND · Shinkansen → Kyoto · KIX → GMP · ICN → IST",
      carriers: "Turkish Airlines / ANA direct IST–HND · Korean Air KIX–GMP (23 kg incl.) · TK direct ICN–IST",
      costLow: 1940,
      costMid: 2300,
      costHigh: 2690,
      pros: [
        "No domestic backtracking; close-in airports (HND 20 min, GMP 25 min) save 2–3 hrs",
        "Shorter direct westbound return ICN → IST (11h45 vs 13h50 from HND)",
        "Fits Tokyo Ravel (Mar 3), Kawazu-zakura (to Mar 7), Kabukiza (from Mar 5), and milder mid-March Seoul"
      ],
      cons: [
        "Misses Seoul Phil Mahler 5 (Mar 4–6) unless Seoul is moved earlier",
        "Japan purchases travel on KIX–GMP (covered by Korean Air 23 kg baggage)"
      ]
    },
    {
      id: "route-a",
      tag: "MAHLER DOUBLE / SHOPPING",
      name: "Route A — Seoul First, Japan Finale",
      routing: "IST → ICN · GMP → KIX · Kyoto → Shinkansen → Tokyo · HND → IST",
      carriers: "TK / Korean Air direct IST–ICN · Korean Air GMP–KIX · TK / ANA direct HND–IST",
      costLow: 1940,
      costMid: 2320,
      costHigh: 2700,
      pros: [
        "Tokyo LP and FromSoftware shopping happens at the end, directly onto HND → IST",
        "Enables both Mahler concerts: Seoul Mahler 5 (Thu Mar 4) and Tokyo Mahler 1 (Sun Mar 7)",
        "ANA operates direct IST–HND on Saturdays (matches Sat Mar 13); identical UTC+9 jet lag"
      ],
      cons: [
        "Colder Seoul window Feb 28 – Mar 3 (highs 5–7°C, lows -3°C)",
        "Longer westbound flight HND → IST (13h50)"
      ]
    },
    {
      id: "route-c",
      tag: "PROMO FALLBACK ONLY",
      name: "Route C — Round-Trip IST ↔ ICN + Separate Japan Hops",
      routing: "IST ↔ ICN + separate ICN → TYO and KIX → ICN",
      carriers: "TK or Korean Air RT + ZIPAIR / Peach / Korean Air regional",
      costLow: 1680,
      costMid: 2150,
      costHigh: 2680,
      pros: [
        "Saves €150–€300 only if IST–ICN drops to a deep promo fare (~€650/pax)"
      ],
      cons: [
        "Requires two regional flights instead of one (+4–6 hrs in airports and immigration)",
        "Self-transfer risk and extra LCC baggage fees; skip unless €400+ cheaper"
      ]
    }
  ],

  transitBaseline: {
    costFor2: 360,
    jrPassCost2: 924,
    jrPassNote: "Point-to-point SmartEX + IC cards cost ~€360 for 2 adults vs. €924 for two 14-day JR Passes (savings: ~€564). Book Tokaido Shinkansen via SmartEX 21+ days ahead and link to Apple Wallet Suica/ICOCA.",
    items: [
      { label: "Tokaido Shinkansen Nozomi (Tokyo ↔ Kyoto, SmartEX)", local: "¥13,970 × 2", eur2: 162 },
      { label: "Kyoto ↔ Kansai Airport (JR Haruka online tourist fare)", local: "¥2,750 × 2", eur2: 32 },
      { label: "Seoul AREX Express + 3-Day Climate Card", local: "₩26,000 × 2", eur2: 36 },
      { label: "Day-trip rails (Kamakura, Nara, Azuchi/Hikone, Sekigahara)", local: "~¥7,800 × 2", eur2: 90 },
      { label: "Tokyo and Kyoto metro IC card buffer", local: "~¥3,500 × 2", eur2: 40 }
    ]
  },

  hotels: {
    tokyo: [
      {
        id: "htl-blossom",
        name: "The Blossom Hibiya",
        area: "Hibiya / Shimbashi",
        priceNight: 210,
        range: "€165–€255/nt",
        img: "assets/tokyo-opera-city.jpg",
        why: "Floors 19–27 with Tokyo Tower views; 5 min to Shimbashi (direct Keikyu line to Haneda) and walkable to Ginza and Kabukiza.",
        url: "https://www.jrk-hotels.co.jp/en/Hibiya/"
      },
      {
        id: "htl-mitsui-ginza",
        name: "Mitsui Garden Hotel Ginza Premier",
        area: "Ginza 8-chome",
        priceNight: 205,
        range: "€160–€245/nt",
        img: "assets/kabukiza.jpg",
        why: "Piero Lissoni design with 16F sky lobby; walking distance to Ginza, Kabukiza, Prime 1 Yurakucho, and Tsukiji.",
        url: "https://www.gardenhotels.co.jp/ginza-premier/en/"
      },
      {
        id: "htl-sequence",
        name: "sequence MIYASHITA PARK",
        area: "Shibuya",
        priceNight: 185,
        range: "€150–€220/nt",
        img: "assets/miyashita-park.jpg",
        why: "Minimalist wood-and-glass hotel integrated into Miyashita Park (same complex as Face Records, 5 min to TORCH TORCH and Tower Vinyl); 14:00 checkout.",
        url: "https://www.sequencehotels.com/miyashita-park/en/"
      },
      {
        id: "htl-groove",
        name: "HOTEL GROOVE SHINJUKU",
        area: "Shinjuku (18F–38F)",
        priceNight: 220,
        range: "€175–€265/nt",
        img: "assets/omoide-yokocho.jpg",
        why: "High-floor lifestyle hotel in Kabukicho Tower; direct airport buses outside and walking distance to Disk Union Shinjuku and Pit Inn.",
        url: "https://www.hotelgroove.jp/en/"
      }
    ],
    kyoto: [
      {
        id: "htl-nohga",
        name: "NOHGA HOTEL KIYOMIZU KYOTO",
        area: "Higashiyama / Gojo",
        priceNight: 195,
        range: "€155–€230/nt",
        img: "assets/pontocho.jpg",
        why: "Craft-focused contemporary boutique within walking distance of Kikunoi Honten, Gion, and Kiyomizu-dera, with bakery and rooftop bar.",
        url: "https://www.nohgahotel.com/kiyomizu/"
      },
      {
        id: "htl-shinmachi",
        name: "Mitsui Garden Kyoto Shinmachi Bettei",
        area: "Karasuma / Central",
        priceNight: 155,
        range: "€125–€185/nt",
        img: "assets/nishiki.jpg",
        why: "Modern machiya layout with courtyard and public bath (daiyokujo), near Nishiki Market and Kyoto LP shops. Strongest value.",
        url: "https://www.gardenhotels.co.jp/kyoto-shinmachi/"
      },
      {
        id: "htl-goodnature",
        name: "GOOD NATURE HOTEL KYOTO",
        area: "Shijo-Kawaramachi",
        priceNight: 205,
        range: "€165–€245/nt",
        img: "assets/kyoto-kaiseki.jpg",
        why: "Spacious rooms directly above Good Nature Station market, steps from Kamo River, Pontocho jazz bars, and Hankyu line.",
        url: "https://goodnaturehotels.com/"
      },
      {
        id: "htl-celestine",
        name: "Hotel The Celestine Kyoto Gion",
        area: "Southern Gion",
        priceNight: 230,
        range: "€185–€270/nt",
        img: "assets/ace-kyoto.jpg",
        why: "Quiet Japanese luxury in southern Gion with public bath and acclaimed breakfast. (Alternative: Kengo Kuma's Ace Hotel Kyoto at ~€245/nt.)",
        url: "https://www.celestinehotels.jp/kyoto-gion/"
      }
    ],
    transit: [
      {
        id: "htl-none",
        name: "No Transit Overnight",
        area: "Base strictly in Tokyo + Kyoto",
        priceNight: 0,
        range: "€0",
        img: "assets/hikone-castle.jpg",
        why: "Visit Azuchi, Hikone, and Sekigahara as 45–60 min JR day trips from Kyoto, and Kamakura from Tokyo, without an extra hotel move.",
        url: ""
      },
      {
        id: "htl-hikone",
        name: "Hikone Castle Resort & Spa",
        area: "Hikone, Lake Biwa (10 min from Maibara Shinkansen)",
        priceNight: 200,
        range: "€150–€250/nt",
        img: "assets/hikone-castle.jpg",
        why: "Directly across the moat from original Hikone Castle; 15 min to Azuchi Castle ruins and 20 min to Sekigahara Battlefield.",
        url: "https://www.hch.jp/en/"
      },
      {
        id: "htl-nikko-nagoya",
        name: "Nikko Style Nagoya",
        area: "Nagoya Station / Meieki",
        priceNight: 165,
        range: "€130–€195/nt",
        img: "assets/nagoya-honmaru.jpg",
        why: "Spacious 30 sqm rooms with vinyl and coffee lounge; convenient 1-night base for Honmaru Palace, Tokugawa Art Museum, Atsuta Jingu, and Sekigahara.",
        url: "https://nagoya.nikkostyle.jp/en/"
      },
      {
        id: "htl-hakone",
        name: "Hakone Yutowa / Atami Taikanso (Onsen Ryokan)",
        area: "Hakone Gora or Atami Shinkansen",
        priceNight: 260,
        range: "€185–€310/nt half-board",
        img: "assets/hakone-ashi.jpg",
        why: "One-night hot-spring ryokan stay (half-board dinner, breakfast, private bath) between Tokyo and Kyoto with winter Mt. Fuji or Kawazu-zakura access.",
        url: "https://www.hakoneyutowa-hotel.jp/en/"
      }
    ],
    seoul: [
      {
        id: "htl-l7",
        name: "L7 MYEONGDONG by LOTTE",
        area: "Myeongdong (Central)",
        priceNight: 185,
        range: "€150–€220/nt",
        img: "assets/myeongdong.jpg",
        why: "Directly outside Myeongdong Stn and airport bus stop, with rooftop bar and foot spa facing N Seoul Tower.",
        url: "https://www.lottehotel.com/myeongdong-l7"
      },
      {
        id: "htl-ninetree",
        name: "Nine Tree Premier Hotel Insadong",
        area: "Insadong / Jongno",
        priceNight: 140,
        range: "€115–€165/nt",
        img: "assets/insadong.jpg",
        why: "Clean modern base walkable to Changdeokgung, Bukchon, Ikseon-dong, and Bar Cham. Leaves maximum dining and shopping budget.",
        url: "https://www.ninetreehotels.com/"
      },
      {
        id: "htl-hotel28",
        name: "Hotel28 Myeongdong (SLH)",
        area: "Myeongdong",
        priceNight: 180,
        range: "€145–€215/nt",
        img: "assets/ddp.jpg",
        why: "Small Luxury Hotels of the World cinema-themed boutique in central Myeongdong with complimentary minibar.",
        url: "https://www.hotel28.co.kr/"
      },
      {
        id: "htl-ryse",
        name: "RYSE, Autograph Collection / Mondrian Itaewon",
        area: "Hongdae (AREX) or Hannam / Itaewon",
        priceNight: 220,
        range: "€175–€265/nt",
        img: "assets/seongsu.jpg",
        why: "Design-forward Marriott properties: RYSE sits on the direct GMP/ICN AREX line; Mondrian is steps from Leeum, All That Jazz, and Hyundai Music Library.",
        url: "https://www.rysehotel.com/"
      }
    ]
  },

  comparisons: {
    kaiseki: {
      title: "Kikunoi Honten vs. Kyoto Kitcho (Arashiyama)",
      verdict: "Kikunoi Honten is the better first-time 3-star kaiseki choice: warmer hospitality, slightly bolder dashi seasoning, central Higashiyama location, and €100–€250/pp less than Kitcho. Choose Kyoto Kitcho (lunch only) if you specifically want a riverside pavilion spectacle and direct TableCheck booking with zero proxy markup.",
      rows: [
        { dim: "Chef & Style", a: "Yoshihiro Murata — Kyoto ryotei tradition, seasonal dashi, approachable balance", b: "Kunio Tokuoka — Formal cha-kaiseki, rare luxury ingredients, museum-grade antique vessels" },
        { dim: "Setting", a: "Secluded Higashiyama cul-de-sac; private tatami rooms (sunken leg wells) on moss gardens", b: "Palatial shoin pavilions beside Oi River in Arashiyama (book lunch to see river views)" },
        { dim: "Price / pp (incl. tax + svc)", a: "¥37,950 (~€219) entry · ¥63,250 (~€366) mid · ¥88,550+ high (10% tax + 15% svc)", b: "Lunch from ¥52,800 (~€305) · Dinner from ¥66,000 (~€382) to €840+ (10% tax + 20% svc)" },
        { dim: "Feb 27 – Mar 13 Menu", a: "Kisaragi-to-Yayoi transition: hidden plum (kakushi-ume), shirako, Hinamatsuri clams, first bamboo shoots", b: "Late-winter snow crab, sakura-dai sea bream, Hinamatsuri lacquerware, early mountain shoots" },
        { dim: "Rules & Closures", a: "Smart casual, no strong fragrance, clean socks required. Irregular closures.", b: "Smart casual, no fragrance, clean socks required. Closed Wednesdays." }
      ],
      platforms: [
        {
          name: "My Concierge Japan",
          note: "Best for Kikunoi entry tier and cancellation flexibility",
          fee: "~15% service fee (~¥5,700 / €33 on entry tier)",
          cancel: "100% meal refund up to 15:00 JST 3 days prior (service fee non-refundable).",
          detail: "100% upfront prepayment on confirmation; books 1–2 months ahead.",
          url: "https://myconciergejapan.com/"
        },
        {
          name: "TableAll",
          note: "Best for higher tiers or when other channels show full",
          fee: "Flat ¥8,000 (~€46) per seat non-refundable booking fee",
          cancel: "Stricter: ¥8,000 never refunded; meal penalty starts 14 days out (50% at 14–8d, 70% at 7–3d).",
          detail: "Holds dedicated Michelin allocations; flat fee beats 15% on ¥63,250+ courses.",
          url: "https://www.tableall.com/"
        },
        {
          name: "Pocket Concierge & TableCheck",
          note: "Direct / low-markup alternatives",
          fee: "Pocket Concierge lists Kikunoi; TableCheck books Kyoto Kitcho directly (0% proxy fee)",
          cancel: "Neither restaurant is on OMAKASE. Only 5-star hotel concierges book free.",
          detail: "Kyoto Kitcho TableCheck reservations close 7 days before noon JST.",
          url: "https://kikunoi.jp/english/"
        }
      ]
    },
    popovNote: "Checked English, Japanese (ガヴリール・ポポーフ), Korean, and Wise Music calendars. Confirmed zero performances of Gavriil Popov in Japan or South Korea during Feb–Mar 2027 (the only global 2027 listing is Chamber Symphony Op. 2 at Carnegie Hall NY in June). Major Shostakovich, Sibelius, and Debussy subscriptions fall just outside your window (Feb 19–20 and Mar 19–28), leaving two Mahler symphonies, Ravel, Prokofiev, Stravinsky, and Bach's St. Matthew Passion as the primary orchestral targets."
  },

  categories: [
    { id: "classical", label: "Classical & Kabuki" },
    { id: "dining", label: "Dining & Jazz" },
    { id: "history", label: "Sengoku & Kamakura" },
    { id: "vinyl", label: "Vinyl & FromSoftware" },
    { id: "nature", label: "Nature, Blossoms & Fuji" },
    { id: "seoul", label: "Seoul (3 Nights)" }
  ],

  items: [
    // ======================== CLASSICAL & KABUKI ========================
    {
      id: "cls-spo-mahler5",
      category: "classical",
      region: "Seoul",
      subtag: "MAHLER · PRIORITY",
      dateAnchor: "Thu Mar 4 – Sat Mar 6, 19:30",
      title: "Seoul Philharmonic — Mahler Symphony No. 5",
      subtitle: "Jaap van Zweden · Seoul Arts Center (Mar 4) & Lotte Concert Hall (Mar 5–6)",
      img: "assets/seoul-arts-center.jpg",
      costEur2: 168,
      costLabel: "€28–€210 for 2 (S-seats €168)",
      localPrice: "₩20k–₩150k/pp",
      summary: "Three-night run in SPO's Complete Mahler Recording Cycle. Lotte Concert Hall (Mar 5–6) offers vineyard acoustics well suited to the Adagietto.",
      details: [
        "Program: Gustav Mahler — Symphony No. 5 in C-sharp minor.",
        "Foreign booking: NOL World (formerly Global Interpark) for Mar 4 Seoul Arts Center, or Lotte Concert Hall English site for Mar 5–6. Account name must match passport.",
        "Routing note: Pairs with Route A (Seoul first) and still allows catching YNSO Mahler 1 in Tokyo on Sun Mar 7."
      ],
      urgency: "BOOK NOW",
      links: [
        { label: "Seoul Phil", url: "https://www.seoulphil.or.kr/" },
        { label: "Lotte Hall", url: "https://www.lotteconcerthall.com/eng" }
      ]
    },
    {
      id: "cls-ynso-mahler1",
      category: "classical",
      region: "Tokyo",
      subtag: "MAHLER · PRIORITY",
      dateAnchor: "Sat Mar 6 & Sun Mar 7, 14:00",
      title: "Yomiuri Nippon Symphony — Mahler 1 'Titan' + Hans Rott",
      subtitle: "Sebastian Weigle · Tokyo Metropolitan Theatre (Ikebukuro)",
      img: "assets/tokyo-metro-theatre.jpg",
      costEur2: 102,
      costLabel: "€58–€102 for 2 (S-seats €102)",
      localPrice: "¥5,000–¥8,800/pp",
      summary: "Mahler Symphony No. 1 paired with the Julius Caesar Prelude by Hans Rott (Mahler's conservatory peer whose themes directly influenced Mahler 1) plus Mozart Sinfonia Concertante.",
      details: [
        "Soloists: Fumiaki Miura (violin), Yasuhiro Suzuki (viola).",
        "On sale since Oct 2026. Foreign buyers can use ePlus International (ib.eplus.jp), a Japan ticket proxy, or the Ikebukuro box office.",
        "14:00 matinee leaves the entire evening free for jazz or dinner."
      ],
      urgency: "ON SALE",
      links: [
        { label: "YNSO English", url: "https://yomikyo.or.jp/english/" },
        { label: "Schedule", url: "https://yomikyo.or.jp/concert/" }
      ]
    },
    {
      id: "cls-tmso-ravel",
      category: "classical",
      region: "Tokyo",
      subtag: "RAVEL · PRIORITY",
      dateAnchor: "Wed Mar 3, 19:00",
      title: "Tokyo Metropolitan Symphony — Mussorgsky/Ravel Pictures",
      subtitle: "Keita Matsui · Nerima Bunka Center (15 min from Ikebukuro)",
      img: "assets/tokyo-opera-city.jpg",
      costEur2: 58,
      costLabel: "€46–€58 for 2 (S-seats €58)",
      localPrice: "¥4,000–¥5,000/pp",
      summary: "Confirmed Ravel program inside the travel window: Ravel's orchestration of Pictures at an Exhibition alongside Dukas Sorcerer's Apprentice and Bizet L'Arlesienne.",
      details: [
        "Direct English booking via TMSO online ticket portal (tmso.or.jp/e/).",
        "Strong value at ¥5,000 (~€29) for top-tier S seats."
      ],
      links: [
        { label: "TMSO Tickets", url: "https://www.tmso.or.jp/e/" }
      ]
    },
    {
      id: "cls-suntory-finale",
      category: "classical",
      region: "Tokyo",
      subtag: "FINAL CONCERT BEFORE CLOSURE",
      dateAnchor: "Sun Feb 28, 16:00",
      title: "Suntory Hall 40th Anniversary Finale",
      subtitle: "Suntory Hall Main Hall · Akasaka (Closes Mar 1 – Aug 31, 2027)",
      img: "assets/suntory-hall.jpg",
      costEur2: 90,
      costLabel: "€44–€90 for 2 (S-seats €90)",
      localPrice: "¥3,800–¥7,800/pp",
      summary: "Only opportunity to hear Suntory Hall before its 6-month renovation shutdown begins the next day. Joint Chamber Music and Opera Academy orchestra gala.",
      details: [
        "Fits cleanly as a 16:00 arrival-weekend matinee under Route B (Tokyo first)."
      ],
      links: [
        { label: "Suntory Hall", url: "https://www.suntory.com/culture-sports/suntoryhall/" }
      ]
    },
    {
      id: "cls-prokofiev-double",
      category: "classical",
      region: "Tokyo",
      subtag: "PROKOFIEV · 2 DATES",
      dateAnchor: "Sun Mar 7, 14:00 or Thu Mar 11, 19:00",
      title: "Tokyo Prokofiev Programs (TPO All-Prokofiev / YNSO × HIMARI)",
      subtitle: "Tokyo Opera City (Mar 7) & Tokyo Metropolitan Theatre (Mar 11)",
      img: "assets/muza-kawasaki.jpg",
      costEur2: 66,
      costLabel: "€33–€102 for 2",
      localPrice: "¥3,100–¥8,800/pp",
      summary: "Sun Mar 7: Tokyo Phil plays Sinfonia Concertante and Romeo & Juliet at Opera City. Thu Mar 11: YNSO with violinist HIMARI plays Prokofiev VC2, Scythian Suite, and Khachaturian Spartacus.",
      details: [
        "Take YNSO Mahler 1 on Sat Mar 6 if pairing with TPO All-Prokofiev on Sun Mar 7 (both are 14:00).",
        "Thu Mar 11 HIMARI is scarce on primary playguides; check YNSO returns or concierge."
      ],
      links: [
        { label: "Tokyo Phil", url: "https://www.tpo.or.jp/en/" },
        { label: "YNSO", url: "https://yomikyo.or.jp/concert/" }
      ]
    },
    {
      id: "cls-nagoya-firebird",
      category: "classical",
      region: "Lake Biwa & Nagoya",
      subtag: "STRAVINSKY · NAGOYA",
      dateAnchor: "Fri Mar 12, 18:45 & Sat Mar 13, 16:00",
      title: "Nagoya Philharmonic — Stravinsky 'The Firebird' & Hindemith",
      subtitle: "Adrien Perruchon · Aichi Prefectural Arts Theater",
      img: "assets/aichi-arts.jpg",
      costEur2: 80,
      costLabel: "€46–€80 for 2 (S-seats €80)",
      localPrice: "¥4,000–¥7,000/pp",
      summary: "Stravinsky's The Firebird, Hindemith's Der Schwanendreher viola concerto, and a commissioned premiere by Noel Hiyamizu. Pairs directly with a Nagoya Sengoku overnight.",
      details: [
        "Other Kansai/Chubu options: Nagoya Phil Mendelssohn Italian/Scottish (Mar 5), Kansai Phil Brahms German Requiem in Osaka (Mar 12, €38–€76/2), Osaka Phil Beethoven Emperor + Brahms 4 (Mar 3)."
      ],
      links: [
        { label: "Nagoya Phil", url: "https://www.nagoya-phil.or.jp/en/" },
        { label: "Kansai Phil", url: "https://kansaiphil.jp/" }
      ]
    },
    {
      id: "cls-bach-passion",
      category: "classical",
      region: "Tokyo",
      subtag: "TOURING ENSEMBLE",
      dateAnchor: "Mar 8–9 (Tokyo) · Mar 13 (Seoul)",
      title: "Gewandhausorchester Leipzig & Thomanerchor — St. Matthew Passion",
      subtitle: "300th Anniversary Asia Tour (Also Rene Jacobs St. John Passion Mon Mar 8)",
      img: "assets/osaka-symphony.jpg",
      costEur2: 266,
      costLabel: "€174–€312 for 2",
      localPrice: "¥15k–¥27k / ₩80k–₩260k",
      summary: "Leipzig's historic orchestra and choir perform Bach's St. Matthew Passion 300 years after its 1727 premiere. On Mon Mar 8, Rene Jacobs also conducts St. John Passion at Opera City.",
      details: [
        "Tokyo: Mon Mar 8 (15:00) and Tue Mar 9 (17:00) at Tokyo Metropolitan Theatre (Japanese surtitles).",
        "Seoul: Sat Mar 13 (17:00) at Seoul Arts Center (~180 min).",
        "Also Fri Mar 12–Sat Mar 13 in Tokyo: Japan Phil / Pietari Inkinen & Alexander Melnikov — Beethoven Emperor + R. Strauss Ein Heldenleben (€70–€116 for 2)."
      ],
      links: [
        { label: "Japan Arts", url: "https://www.japanarts.co.jp/en/" },
        { label: "Opera City", url: "https://www.operacity.jp/en/concert/" }
      ]
    },
    {
      id: "cls-kabukiza",
      category: "classical",
      region: "Tokyo",
      subtag: "KABUKI · G-MARC ENGLISH TABLET",
      dateAnchor: "Daily Fri Mar 5 – Sat Mar 13",
      title: "Kabukiza Theatre (Ginza) — March Grand Kabuki",
      subtitle: "Single-Act Ticket (45–90 min) or Full Show · Synchronized English Captions",
      img: "assets/kabukiza.jpg",
      costEur2: 56,
      costLabel: "Single-Act €30–€58 for 2 · Full Show €110–€230",
      localPrice: "¥1.5k–¥4k + ¥1,000 G-marc (cash)",
      summary: "Only classical Kabuki option in this window (Minamiza Kyoto runs non-verbal Naruto Feb–Jun 2027; National Theatre is demolished). No overhead supertitles; the G-marc handheld tablet delivers synchronized English dialogue and shamisen lyrics.",
      details: [
        "Feb Kabuki closes Feb 26; March Grand Kabuki runs Mar 5–22 with zero dark days during your trip.",
        "Single-Act Tickets (Hitomakumi-seki): Release online via Shochiku English e-tix at 12:00 JST the day prior (€9–€23/pp).",
        "G-marc English Captioning Tablet: ¥1,000 (Single-Act) or ¥1,500 (Full Show), rented cash only at the lobby desk."
      ],
      links: [
        { label: "Kabuki Web", url: "https://www.kabukiweb.net/" },
        { label: "Kabukiza Info", url: "https://www.kabukiweb.net/theatres/kabukiza/" }
      ]
    },

    // ======================== DINING & JAZZ ========================
    {
      id: "din-kikunoi",
      category: "dining",
      region: "Kyoto",
      subtag: "3-STAR MICHELIN KAISEKI",
      title: "Kikunoi Honten (Higashiyama)",
      subtitle: "Chef Yoshihiro Murata · Private Tatami Garden Rooms",
      img: "assets/kikunoi-kaiseki.jpg",
      costEur2: 505,
      costLabel: "€505–€840 for 2 (entry–mid incl. fee)",
      localPrice: "¥37,950–¥63,250/pp + fee",
      summary: "Three-star Kyoto kaiseki covering the late-Feb/early-Mar Kisaragi-to-Yayoi transition (hidden plum dishes, Hinamatsuri clams, first bamboo shoots). Better value and central location vs. Kitcho.",
      details: [
        "Entry tier (¥37,950): My Concierge (~15% = ~€33/pp, 3-day cancellation) is cheaper and more flexible than TableAll (¥8,000 = €46/pp flat, 14-day penalty). Also check Pocket Concierge.",
        "Dress code: Smart casual, no strong perfume, clean socks required for tatami.",
        "Submit booking request promptly; the 2-month booking window is open."
      ],
      urgency: "BOOK ASAP",
      links: [
        { label: "Kikunoi", url: "https://kikunoi.jp/english/" },
        { label: "My Concierge", url: "https://myconciergejapan.com/" },
        { label: "TableAll", url: "https://www.tableall.com/" }
      ]
    },
    {
      id: "din-kitcho",
      category: "dining",
      region: "Kyoto",
      subtag: "3-STAR MICHELIN · ULTRA-SPLURGE",
      title: "Kyoto Kitcho Arashiyama (Lunch)",
      subtitle: "Chef Kunio Tokuoka · Oi River Pavilions · Direct TableCheck",
      img: "assets/kyoto-kaiseki.jpg",
      costEur2: 610,
      costLabel: "Lunch from €610 for 2 · Dinner €765+",
      localPrice: "¥52,800+ Lunch / ¥66,000+ Dinner/pp",
      summary: "Formal cha-kaiseki served on antique vessels overlooking the Oi River. Book lunch rather than dinner to see the gardens and river, and book directly on TableCheck with zero proxy markup.",
      details: [
        "Closed Wednesdays. TableCheck reservations close 7 days before noon JST.",
        "Sits steps from Arashiyama Bamboo Grove and Tenryu-ji.",
        "Select either Kikunoi Honten or Kyoto Kitcho for a single Kyoto kaiseki splurge."
      ],
      urgency: "BOOK ASAP",
      links: [
        { label: "Kyoto Kitcho", url: "https://kyoto-kitcho.com/restaurant/arashiyama" }
      ]
    },
    {
      id: "din-pit-inn",
      category: "dining",
      region: "Tokyo",
      subtag: "LIVE JAZZ CLUBS",
      title: "Shinjuku Pit Inn & Body & Soul (Shibuya)",
      subtitle: "Core Tokyo Live Jazz Venues (Plus Blue Note / Cotton Club)",
      img: "assets/omoide-yokocho.jpg",
      costEur2: 65,
      costLabel: "€40–€75 for 2 (Pit Inn €35–€58 · Body & Soul €60–€75)",
      localPrice: "¥3,000–¥5,500/pp + drinks",
      summary: "Shinjuku Pit Inn (est. 1965) is a pure listening room for Japanese modern jazz (matinees from €8/pp). Body & Soul in Shibuya offers a custom-acoustic basement where one music charge covers both sets.",
      details: [
        "Supper-club alternative for international headliners: Blue Note Tokyo (Aoyama, €80–€175 for 2 + food/drinks) or Cotton Club Tokyo.",
        "Local jam-session alternative: Jazz Spot Intro (Takadanobaba, €24–€40 for 2)."
      ],
      links: [
        { label: "Pit Inn", url: "http://pit-inn.com/" },
        { label: "Body & Soul", url: "https://www.bodyandsoul.co.jp/" },
        { label: "Blue Note", url: "https://www.bluenote.co.jp/" }
      ]
    },
    {
      id: "din-jazz-kissa",
      category: "dining",
      region: "Tokyo",
      subtag: "VINYL JAZZ KISSA",
      title: "Jazz Kissa Eagle (Yotsuya) & Bar Martha (Ebisu)",
      subtitle: "Analog Vinyl Listening Rooms (Shinjuku Dug Permanently Closed)",
      img: "assets/ochanomizu.jpg",
      costEur2: 28,
      costLabel: "€12–€50 for 2 (Eagle €16 · Bar Martha €45)",
      localPrice: "¥800–¥4,000/pp (cash at Eagle)",
      summary: "Vintage JBL speaker rooms spinning curated jazz LPs. Eagle (est. 1967, cash only) enforces silent listening by day and relaxes into a bar at night; Bar Martha (Ebisu) is a late-night whisky and vinyl room.",
      details: [
        "Note: Shinjuku Dug has permanently closed. Use Eagle, Jazz Kissa Eigakan (Hakusan), or Bar Martha instead.",
        "Etiquette: No photography and quiet voices during listening hours."
      ],
      links: [
        { label: "Eagle", url: "https://www.jazz-eagle.com/" },
        { label: "Bar Martha", url: "http://www.martha-records.com/martha/index.html" }
      ]
    },
    {
      id: "din-kyoto-jazz",
      category: "dining",
      region: "Kyoto",
      subtag: "KYOTO JAZZ & KISSA",
      title: "Hello Dolly (Pontocho) · Le Club Jazz · Lush Life",
      subtitle: "River-Alley Jazz Bar + Smoke-Free Live Club + 1960s Vinyl Kissa",
      img: "assets/pontocho.jpg",
      costEur2: 45,
      costLabel: "€15–€55 for 2",
      localPrice: "¥900–¥3,000/pp + drinks",
      summary: "Hello Dolly sits on Pontocho Alley (vinyl weekdays, live jazz sets Fri/Sat). Le Club Jazz (Sanjo) is a smoke-free nightly live club; Jazz Cafe Lush Life is a quiet daytime vinyl kissa.",
      details: [
        "Hello Dolly: Daily 17:30–00:30; Fri/Sat live sets at 20:00, 21:30, 23:00 (~€18–€28/pp total).",
        "Live Spot Rag (Kiyamachi) hosts touring jazz and fusion ensembles."
      ],
      links: [
        { label: "Le Club Jazz", url: "http://web.kyoto-inet.or.jp/people/ktsin/" },
        { label: "Live Spot Rag", url: "https://www.ragnet.co.jp/livespot/" }
      ]
    },
    {
      id: "din-tokyo-local",
      category: "dining",
      region: "Tokyo",
      subtag: "NON-SPLURGE DINING",
      title: "Tokyo Local Set: Manten Sushi · Toritama · Sasagin · Aoki · Ramen",
      subtitle: "Mid-Range Edomae Omakase, Binchotan Yakitori, Sake Izakaya & Ramen",
      img: "assets/nigiri.jpg",
      costEur2: 102,
      costLabel: "Manten €102 for 2 · Yakitori/Izakaya €60–€85 · Ramen €16",
      localPrice: "¥1,200–¥8,800/pp",
      summary: "Manten Sushi Marunouchi serves a 20-item Edomae omakase (including uni) for a flat ¥8,800 (€51/pp). Complement with Toritama yakitori, Sasagin or Uoshin izakaya, Tonkatsu Aoki Ginza, and Konjiki Hototogisu ramen.",
      details: [
        "Manten Sushi (Marunouchi): Reserve ahead via TableCheck (€102 for 2 flat).",
        "Toritama (Shirokane): Charcoal rare-cut yakitori (€26–€43/pp); reserve via Pocket Concierge or Tabelog.",
        "Uoshin Nogizaka (seafood izakaya) or Sasagin (Yoyogi-Uehara, quiet sake izakaya).",
        "Walk-in lunches: Tonkatsu Aoki (Ginza, €15/pp) and Konjiki Hototogisu or Fuunji tsukemen (€8/pp)."
      ],
      links: [
        { label: "Manten Sushi", url: "https://www.mantensushi.com/" }
      ]
    },
    {
      id: "din-kyoto-local",
      category: "dining",
      region: "Kyoto",
      subtag: "NON-SPLURGE DINING",
      title: "Kyoto Local Set: Mishima-tei Lunch · Hiro Wagyu · Manzara · Nishiki",
      subtitle: "1873 Sukiyaki Lunch Value, Pontocho Wagyu, Obanzai & Dashi Ramen",
      img: "assets/nishiki.jpg",
      costEur2: 114,
      costLabel: "Mishima-tei Lunch €114 for 2 · Hiro/Manzara €65–€110",
      localPrice: "¥1,400–¥9,922/pp",
      summary: "Mishima-tei Honten (est. 1873) offers tableside Kyoto Wagyu sukiyaki at lunch for €57/pp (half of dinner price). Pair with Yakiniku Hiro Pontocho Annex, Manzara machiya obanzai, Kyogoku Kaneyo eel, Nishiki Market, and Menya Inoichi ramen.",
      details: [
        "Mishima-tei Honten (Teramachi, near Nishiki): Book lunch ahead.",
        "Yakiniku Hiro Pontocho Annex: Butcher-owned Kuroge Wagyu (€35–€64/pp).",
        "Menya Inoichi (dashi ramen with shaved katsuobushi, digital queue) and Kyoto Gogyo burnt miso ramen."
      ],
      links: [
        { label: "Mishima-tei", url: "https://kyoto-mishimatei.com/" },
        { label: "Yakiniku Hiro", url: "https://yakiniku-hiro.com/" },
        { label: "Manzara", url: "https://manzara.co.jp/" }
      ]
    },

    // ======================== SENGOKU & KAMAKURA ========================
    {
      id: "his-azuchi",
      category: "history",
      region: "Lake Biwa & Nagoya",
      subtag: "S-TIER · ODA NOBUNAGA",
      title: "Azuchi Castle Ruins & Nobunaga no Yakata (Lake Biwa)",
      subtitle: "Ceremonial Stone Otemichi Stairway + 1:1 Gilded Keep Top-Floor Replica",
      img: "assets/azuchi-ruins.jpg",
      costEur2: 22,
      costLabel: "€15–€25 for 2 (entries + bike rental)",
      localPrice: "Ruins ¥700 + Yakata ¥610/pp",
      summary: "Climb Nobunaga's straight stone stairway up Mt. Azuchi to the Tenshudai foundation overlooking Lake Biwa's winter marshes, then cycle 10 min to Nobunaga no Yakata to see the full-scale Expo '92 gilded 5th and 6th floor replica.",
      details: [
        "Access: JR Kyoto → JR Azuchi (~45 min, ¥770). Bike rentals sit right outside JR Azuchi Station (¥500–¥1,000) or 5-min taxi.",
        "Hike: Moderate steep uneven stone steps (60–90 min; grippy shoes advised; bare winter trees improve lake views).",
        "Closures: Ruins open daily; Nobunaga no Yakata and Archaeological Museum are closed Mondays (Mar 1 and Mar 8)."
      ],
      links: [
        { label: "Nobunaga no Yakata", url: "http://bungei.or.jp/" },
        { label: "Azuchi Museum", url: "https://azuchi-museum.or.jp/" }
      ]
    },
    {
      id: "his-hikone",
      category: "history",
      region: "Lake Biwa & Nagoya",
      subtag: "S-TIER · ORIGINAL KEEP",
      title: "Hikone Castle, Genkyuen Garden & Ii Clan Museum",
      subtitle: "1 of 12 Original Wooden Keeps · 15 Min North of Azuchi on Lake Biwa",
      img: "assets/hikone-castle.jpg",
      costEur2: 18,
      costLabel: "€18 for 2 (All-in-One Combo)",
      localPrice: "¥1,500/pp combo",
      summary: "Pairs directly with Azuchi into a single Sengoku-to-Edo day. National Treasure wooden keep built for Tokugawa's Ii clan ('Red Devils'), displaying red-lacquered armor beside lakeside Genkyuen strolling garden.",
      details: [
        "Access: 15 min north from JR Azuchi, or 48 min direct JR Special Rapid from Kyoto (15-min walk from JR Hikone).",
        "Open daily 8:30–17:00 year-round."
      ],
      links: [
        { label: "Hikone Castle", url: "https://hikonecastle.com/" },
        { label: "Castle Museum", url: "https://hikone-castle-museum.jp/" }
      ]
    },
    {
      id: "his-sekigahara",
      category: "history",
      region: "Lake Biwa & Nagoya",
      subtag: "S-TIER · 1600 BATTLEFIELD",
      title: "Sekigahara Battlefield & 2020 Memorial Museum (Gifu)",
      subtitle: "360° Ground-Vision Tactical Map · 4D Theater · Sasao-yama Valley",
      img: "assets/sekigahara-museum.jpg",
      costEur2: 18,
      costLabel: "€6–€24 for 2 (+ optional e-bike/guide)",
      localPrice: "Museum ¥500/pp · Group guide ¥1,000",
      summary: "Modern battlefield museum with 4D tactical projection and 5F valley observatory overlooking the 1600 clash. Visit the museum first, then walk or e-bike Ieyasu's Final Encampment, Kessenchi, and Ishida Mitsunari's Sasao-yama camp.",
      details: [
        "Access: 15 min from Maibara Shinkansen, 35 min from Nagoya, 55 min from Kyoto; 10-min flat walk from JR Sekigahara.",
        "Closures & booking: Closed Mondays. Reserve 1F Ground Vision / 4D Theater online ahead.",
        "Winter note: Late Feb snow can pause e-bike rentals; skip steep muddy Mt. Matsuo hike if wet. Local volunteer guides cost ¥1,000 per group."
      ],
      links: [
        { label: "Sekigahara Museum", url: "https://sekigahara.pref.gifu.lg.jp/" }
      ]
    },
    {
      id: "his-nagoya",
      category: "history",
      region: "Lake Biwa & Nagoya",
      subtag: "A-TIER · TOKUGAWA & NOBUNAGA",
      title: "Nagoya Sengoku Trio: Honmaru Palace · Tokugawa Art Museum · Atsuta Jingu",
      subtitle: "Reconstructed Gold-Leaf Palace + Ieyasu Heirlooms + Nobunaga's 1560 Wall",
      img: "assets/nagoya-honmaru.jpg",
      costEur2: 40,
      costLabel: "€40 for 2 (all 3 sites)",
      localPrice: "Castle ¥1k + Tokugawa ¥2k + Kusanagi ¥500/pp",
      summary: "Nagoya Castle's main tenshu remains closed, but the cypress-and-gold Honmaru Palace is open (photography allowed). Tokugawa Art Museum holds Ieyasu's actual armor and swords; Atsuta Jingu preserves Nobunaga's Okehazama wall and Sword Museum.",
      details: [
        "2027 skips: Skip Gifu Castle (keep closed May 2026 – Oct 2027) and Okehazama Battlefield (suburban residential markers).",
        "Tokugawa Art Museum closes Mondays; Kusanagi Sword Museum closes final Wed/Thu of each month.",
        "Works as a 1-night transit stop or a 34-min Nozomi day trip from Kyoto."
      ],
      links: [
        { label: "Nagoya Castle", url: "https://www.nagoyajo.city.nagoya.jp/en/" },
        { label: "Tokugawa Museum", url: "https://www.tokugawa-art-museum.jp/" },
        { label: "Atsuta Jingu", url: "https://www.atsutajingu.or.jp/" }
      ]
    },
    {
      id: "his-nijo-honnoji",
      category: "history",
      region: "Kyoto",
      subtag: "S-TIER · TOKUGAWA RISE & FALL",
      title: "Nijo Castle, Honno-ji Temple & Ryozen Bakumatsu Museum",
      subtitle: "Nightingale Floors (1603–1867) + Nobunaga's Cenotaph + Sakamoto Ryoma",
      img: "assets/nijo-castle.jpg",
      costEur2: 35,
      costLabel: "€15–€35 for 2 (Nijo €15 + Honno-ji €8 + Ryozen €12)",
      localPrice: "Nijo ¥1,300 · Honno-ji ¥700 · Ryozen ¥1,000/pp",
      summary: "Nijo Castle's original Ninomaru Palace links Tokugawa's 1603 rise and 1867 Taisei Hokan resignation under one roof. Add a 30-min downtown stop at Honno-ji (Nobunaga's mausoleum) and Ryozen Museum for Bakumatsu/Shinsengumi history.",
      details: [
        "Restored Nijo Honmaru Palace is open separately (+¥1,000/pp via online booking).",
        "2027 status: Daitoku-ji Soken-in is closed until late March; skip the urban 1582 plaque.",
        "Ryozen Museum closes Mondays (adjacent to Sakamoto Ryoma's hillside grave in Higashiyama)."
      ],
      links: [
        { label: "Nijo Castle", url: "https://nijo-jocastle.city.kyoto.lg.jp/?lang=en" },
        { label: "Honno-ji", url: "https://www.kyoto-honnouji.jp/" },
        { label: "Ryozen Museum", url: "https://www.ryozen-museum.or.jp/" }
      ]
    },
    {
      id: "his-edo-tokyo",
      category: "history",
      region: "Tokyo",
      subtag: "S-TIER · REOPENED 2026",
      title: "Edo-Tokyo Museum · Tokyo National Museum · Edo Castle Ruins",
      subtitle: "Reopened City History Museum + Samurai Armor Gallery + Showa-kan",
      img: "assets/edo-tokyo-museum.jpg",
      costEur2: 26,
      costLabel: "€21–€26 for 2 (Edo-Tokyo €9 + TNM €12 + Showa-kan €5)",
      localPrice: "Edo-Tokyo ¥800 · TNM ¥1,000 · East Gardens Free",
      summary: "Edo-Tokyo Museum reopened March 31, 2026 with full-scale Nihonbashi bridge and 1/200 Edo Castle palace models. Pair with TNM Honkan's samurai armor and katana galleries (open until 20:00 Fri/Sat), Imperial Palace Tenshudai stone base, and Showa-kan.",
      details: [
        "Closures: Edo-Tokyo Museum, TNM, and Showa-kan close Mondays. Imperial Palace East Gardens closes Mondays and Fridays.",
        "Yushukan War Museum (5 min from Showa-kan, ¥1,000) carries a noted nationalist framing; pair with Showa-kan's civilian WWII coverage for balance."
      ],
      links: [
        { label: "Edo-Tokyo Museum", url: "https://www.edo-tokyo-museum.or.jp/en/" },
        { label: "Tokyo Nat. Museum", url: "https://www.tnm.jp/" },
        { label: "Showa-kan", url: "https://www.showakan.go.jp/" }
      ]
    },
    {
      id: "his-kamakura",
      category: "history",
      region: "Kamakura & Fuji",
      subtag: "S-TIER · FIRST SHOGUNATE",
      title: "Kamakura & Enoshima Day Trip",
      subtitle: "Minamoto no Yoritomo · Hojo Zen Temples · Great Buddha · Mt. Fuji Sunset",
      img: "assets/kamakura-buddha.jpg",
      costEur2: 42,
      costLabel: "€35–€48 for 2 (temples + matcha + Enoshima)",
      localPrice: "JR ¥1,040 OW · Temples ¥300–¥500",
      summary: "55 min from Tokyo: Kita-Kamakura's Hojo-regent Zen temples (Engaku-ji and Kencho-ji), Yoritomo's Tsurugaoka Hachimangu, Hokokuji bamboo matcha, 1252 Great Buddha, Hase-dera ocean terrace and plum blossoms, ending on Enoshima for sunset over Mt. Fuji.",
      details: [
        "Route order: JR Yokosuka to Kita-Kamakura (Engaku-ji → Kencho-ji → Tsurugaoka → Komachi-dori) → Enoden tram to Hase (Great Buddha + Hase-dera) → Enoden to Enoshima sunset.",
        "Kencho-ji is cash only (¥500); Hokokuji last matcha order is 15:30.",
        "Optional nearby add-on: Miura Kaigan Kawazu-zakura Festival runs through Wed Mar 3."
      ],
      links: [
        { label: "Tsurugaoka", url: "https://www.hachimangu.or.jp/" },
        { label: "Hase-dera", url: "https://www.hasedera.jp/" },
        { label: "Enoshima", url: "https://enoshima-seacandle.com/en/" }
      ]
    },

    // ======================== VINYL & FROMSOFTWARE ========================
    {
      id: "vin-ochanomizu",
      category: "vinyl",
      region: "Tokyo",
      subtag: "CLASSICAL & JAZZ VINYL",
      title: "Ochanomizu & Jinbocho Vinyl Walk: Disk Union · CLASSICUS · Eterna",
      subtitle: "4 Classical and Jazz LP Specialists Within a 10-Minute Walk",
      img: "assets/ochanomizu.jpg",
      costEur2: 120,
      costLabel: "Optional LP Budget ~€60–€200 (LPs €9–€45+ ea)",
      localPrice: "Classical ¥1.5k–¥4k · Jazz ¥3.5k–¥12k",
      summary: "Disk Union Ochanomizu Classical Hall, Disk Union Jazz TOKYO (50,000+ jazz items, Three Blind Mice and Blue Note obi pressings), CLASSICUS (1950s–60s Decca SXL / EMI ASD), and Eterna Trading (Melodiya / Supraphon pressings for Shostakovich and Mahler).",
      details: [
        "Closures: CLASSICUS closed Sun & Mon; Eterna Trading closed Sun; Disk Union open daily 12:00–20:00 (11:00 weekends).",
        "Transit tip: Buy Disk Union ¥200 heavy LP mailers and ¥2,000 canvas LP tote; carry vinyl in cabin baggage only.",
        "Tax-free (Nov 2026 rule): ¥5,500 minimum per shop/day; carry passport, claim refund digitally at airport before bag drop."
      ],
      links: [
        { label: "Disk Union", url: "https://diskunion.net/st/shop/" },
        { label: "CLASSICUS", url: "https://classicus.jp/" },
        { label: "Eterna Trading", url: "https://www.eterna-trading.jp/" }
      ]
    },
    {
      id: "vin-shibuya-shinjuku",
      category: "vinyl",
      region: "Tokyo",
      subtag: "SHIBUYA & SHINJUKU CRATES",
      title: "Shibuya Vinyl (Tower · HMV · Face Records) & Shinjuku Disk Union",
      subtitle: "Udagawacho Flagships + Shinjuku Jazz/Classical/Rock + Game OST Store",
      img: "assets/tower-records.jpg",
      costEur2: 90,
      costLabel: "Optional LP Budget ~€50–€150",
      localPrice: "New ¥4k–¥6.5k · Used ¥1.5k–¥15k",
      summary: "Shibuya sits 2–5 min from TORCH TORCH: Tower Vinyl 6F (70,000+ LPs), HMV Record Shop Udagawacho, Face Records (Miyashita Park & Udagawacho), and RECOfan. Shinjuku adds Disk Union Jazz, Classical, Rock, and the Game Music Store for FromSoftware vinyl OSTs.",
      details: [
        "Disk Union Shinjuku Anime/Game Music (1F, 3-31-4 Shinjuku) stocks Elden Ring, Bloodborne, and Dark Souls vinyl/CD OSTs.",
        "Shimokitazawa option: Flash Disc Ranch (closed Wed) and Jet Set."
      ],
      links: [
        { label: "Tower Vinyl", url: "https://tower.jp/site/vinyl" },
        { label: "Face Records", url: "https://www.facerecords.com/" },
        { label: "HMV Shibuya", url: "https://www.hmv.co.jp/recordshop/news/shibuya/" }
      ]
    },
    {
      id: "vin-kyoto",
      category: "vinyl",
      region: "Kyoto",
      subtag: "KYOTO WALKABLE LOOP",
      title: "Kyoto Vinyl Trail: La Voce (Classical) · Joe's Garage · 100000t · Jet Set",
      subtitle: "Compact Nakagyo-ku Cluster Around Kawaramachi",
      img: "assets/shimokitazawa.jpg",
      costEur2: 60,
      costLabel: "Optional LP Budget ~€30–€90",
      localPrice: "¥1,500–¥8,000/LP",
      summary: "La Voce Kyoto specializes in audiophile classical LPs (cross-listed with Disk Union). Follow with Joe's Garage (open until 22:00), 100000t alonetoco + WORKSHOP Records (2F/3F same building), Jet Set Kyoto, and Meditations.",
      details: [
        "Closures: La Voce & ART ROCK NO.1 closed Wed; WORKSHOP closed Thu; Meditations closed Tue.",
        "Mandarake Kyoto (Takashimaya T8 4F) and Maruzen Kyoto BAL bookstore sit 5 min away."
      ],
      links: [
        { label: "La Voce Kyoto", url: "https://lavocekyoto.jp/" },
        { label: "Jet Set", url: "https://www.jetsetrecords.net/" },
        { label: "Meditations", url: "https://www.meditations.jp/" }
      ]
    },
    {
      id: "vin-torch-prime1",
      category: "vinyl",
      region: "Tokyo",
      subtag: "FROMSOFTWARE FLAGSHIPS",
      title: "TORCH TORCH (Shibuya PARCO 5F) & Prime 1 Studio (Yurakucho Marui 7F)",
      subtitle: "Official Silver 925 Rings + 1/4-Scale Bloodborne & Demon's Souls Statues",
      img: "assets/shibuya-parco.jpg",
      costEur2: 140,
      costLabel: "Browse free · Silver rings €115–€200 · Tees €31–€38",
      localPrice: "Rings ¥20k–¥35k · Tees ¥5.5k–¥6.6k",
      summary: "TORCH TORCH (exact floor: Shibuya PARCO 5F) produces officially licensed FromSoftware silver rings and heavyweight tees. Prime 1 Studio's relocated Yurakucho gallery displays museum-scale Bloodborne and Demon's Souls statues.",
      details: [
        "Relocation update: Prime 1 Studio's former Shinjuku Marui Annex 7F gallery permanently closed July 28, 2026; visit Yurakucho Marui 7F (1 min from JR Yurakucho / Ginza).",
        "Pairs cleanly with Shibuya vinyl shops (3 min walk from PARCO)."
      ],
      links: [
        { label: "TORCH TORCH", url: "https://torchtorch.jp/" },
        { label: "Prime 1 Studio", url: "https://www.prime1studio.com/" }
      ]
    },
    {
      id: "vin-fromsoft-akiba",
      category: "vinyl",
      region: "Tokyo",
      subtag: "SURGICAL FLOOR ROUTE",
      title: "FromSoftware Hunt: AmiAmi · Kotobukiya · Mandarake · Shosen Books",
      subtitle: "Target Floors Only — Figma/Gecco, Armored Core Kits & Design Works Artbooks",
      img: "assets/mandarake.jpg",
      costEur2: 100,
      costLabel: "Optional Budget ~€25–€150 (Artbooks €18–€27 · Figures €50–€95)",
      localPrice: "Artbooks ¥3.5k–¥4.8k · AC Kits ¥6.5k–¥13k",
      summary: "Bypass generic anime floors: AmiAmi Figure Tower & Radio Kaikan 4F + Astop rental cubes (Figma Bloodborne/Sekiro, S.H.Figuarts Malenia, pre-owned Gecco), Kotobukiya 2F (Armored Core kits), Shosen Book Tower 3F/8F (Elden Ring Art Books I–III), and Mandarake Complex 3F/6F/8F only.",
      details: [
        "Mandarake Complex Akihabara: Hit 3F (Design Works artbooks), 6F (games/OSTs), and 8F (graded figures) only.",
        "Optional Nakano Broadway (5 min from Shinjuku): 2F Galaxy (retro King's Field / Armored Core), 3F–4F Artbooks, 4F Special 4.",
        "Check collabocafe.com in late Jan 2027 for short-notice FromSoftware pop-ups."
      ],
      links: [
        { label: "AmiAmi", url: "https://www.amiami.jp/" },
        { label: "Kotobukiya", url: "https://www.kotobukiya.co.jp/" },
        { label: "Shosen Tower", url: "https://www.shosen.co.jp/tower/" }
      ]
    },

    // ======================== NATURE, BLOSSOMS & FUJI ========================
    {
      id: "nat-nara-omizutori",
      category: "nature",
      region: "Kyoto",
      subtag: "EXACT-DATE MATCH · MAR 1–14",
      dateAnchor: "Nightly Mar 1–13 at 19:00 (Climax Mar 12 at 19:30)",
      title: "Nara Bowing Deer + Todai-ji + Omizutori Fire-Torch Ritual",
      subtitle: "35 Min from Kyoto · Wild Deer Outside Kintetsu-Nara Stn + 1,270-Year Rite",
      img: "assets/omizutori.jpg",
      costEur2: 26,
      costLabel: "€20–€30 for 2 (Omizutori free)",
      localPrice: "Todai-ji ¥800 · Kasuga ¥700 · Omizutori Free",
      summary: "Wild bowing sika deer roam 5 min from Kintetsu-Nara Station. Combine daytime Nara Park, Todai-ji Great Buddha Hall, and Kasuga Taisha with the free nightly Omizutori fire ritual (Mar 1–14), where monks carry blazing pine torches across Nigatsu-do's elevated balcony.",
      details: [
        "Use Kintetsu Railway (not JR): Kintetsu-Nara drops 5 min from Nara Park (35 min Ltd Exp ¥1,280 or 45 min Exp ¥760).",
        "Otaimatsu starts 19:00 (~20 min) Mar 1–11 & 13, and 19:30 (~45 min larger torches) Fri Mar 12. Arrive 40 min early.",
        "Optional stop en route south: Uji (Byodo-in Phoenix Hall and matcha street)."
      ],
      links: [
        { label: "Todai-ji", url: "https://www.todaiji.or.jp/en/" },
        { label: "Kasuga Taisha", url: "https://www.kasugataisha.or.jp/en/" }
      ]
    },
    {
      id: "nat-early-sakura",
      category: "nature",
      region: "Kamakura & Fuji",
      subtag: "EARLY DEEP-PINK SAKURA",
      dateAnchor: "Miura to Mar 3 · Kawazu to Mar 7 · Yodo Early Mar",
      title: "Early Sakura: Kawazu-zakura (Miura · Tokyo · Yodo Kyoto · Izu)",
      subtitle: "Main Somei Yoshino Blooms Late March; Deep-Pink Kawazu-zakura Peaks Now",
      img: "assets/kawazu-zakura.jpg",
      costEur2: 20,
      costLabel: "City/Miura €0–€22 for 2 · Izu Kawazu Day Trip ~€145",
      localPrice: "Parks Free · JR Odoriko to Kawazu ¥6,380 OW",
      summary: "Main sakura opens 1–2 weeks after departure, but early deep-pink Kawazu-zakura peaks during your stay. Easy spots: Miura Kaigan (70 min from Tokyo, thru Mar 3), Kiba Park / Shinjuku Gyoen, and Kyoto's Yodo Suiro canal (early Mar). Full excursion: Kawazu River in Izu (8,000 trees, thru Mar 7).",
      details: [
        "Miura Kaigan (thru Mar 3): 1,000 Kawazu-zakura and yellow nanohana along red Keikyu tracks (~€5.50 OW from Shinagawa).",
        "Kyoto early sakura: Yodo Suiro canal (20 min Keihan line) and Chotoku-ji Okame-zakura gate.",
        "Shinjuku Gyoen closes Mondays (¥500 entry)."
      ],
      links: [
        { label: "Kawazu Festival", url: "https://kawazuzakura.jp/" },
        { label: "Shinjuku Gyoen", url: "https://www.env.go.jp/garden/shinjukugyoen/english/" }
      ]
    },
    {
      id: "nat-plum-ume",
      category: "nature",
      region: "Kyoto",
      subtag: "PEAK SEASON · LATE FEB–EARLY MAR",
      title: "Peak Plum Blossoms (Ume): Jonangu Weeping Plums & Kitano Tenmangu",
      subtitle: "150 Weeping Plums Over Camellia Moss + 1,500-Tree Illuminated Grove",
      img: "assets/jonangu-plum.jpg",
      costEur2: 26,
      costLabel: "€26 for 2 (both Kyoto groves, incl. plum tea & sweet)",
      localPrice: "Jonangu ¥1,000 · Kitano ¥1,200/pp",
      summary: "Plum blossoms peak across Kyoto and Tokyo during Feb 27 – Mar 13. Jonangu Shrine features 150 weeping plum trees over crimson camellia-carpeted moss; Kitano Tenmangu opens 1,500 trees with Fri–Sun evening illuminations through mid-March.",
      details: [
        "Tokyo ume options: Yushima Tenjin Plum Festival (thru Mar 8, free) and Koishikawa Korakuen (¥300).",
        "Lake Biwa add-on (thru ~Mar 10): Nagahama Bonbai Exhibition — 90 ancient plum bonsai in an 1887 Meiji villa (¥900)."
      ],
      links: [
        { label: "Jonangu", url: "https://www.jonangu.com/" },
        { label: "Kitano Tenmangu", url: "https://kitanotenmangu.or.jp/" }
      ]
    },
    {
      id: "nat-fuji-easy",
      category: "nature",
      region: "Tokyo",
      subtag: "65–70%+ CLEAR WINTER VISIBILITY",
      title: "Zero-Detour Mt. Fuji Views: Tokyo Decks · Kamakura · Shinkansen Seat E",
      subtitle: "Crisp Late-Winter Air Offers Peak Annual Fuji Visibility",
      img: "assets/inamuragasaki-fuji.jpg",
      costEur2: 39,
      costLabel: "Free (Bunkyo / TMG / Enoshima / Shinkansen) · Shibuya Sky €31–€39",
      localPrice: "Shibuya Sky ¥2,700–¥3,400/pp",
      summary: "Late Feb and early Mar have ~65–70%+ clear morning visibility. See Mt. Fuji without a dedicated trip from Bunkyo Civic Center 25F or TMG Building (free), Kamakura/Enoshima coast at sunset, and right-side Shinkansen Seat E (ordinary) or Seat D (Green Car).",
      details: [
        "Shinkansen window: Watch 40–50 min out of Tokyo Station (past Mishima through Shin-Fuji).",
        "Shibuya Sky sunset slots (from 15:00, ¥3,400) sell out weeks ahead."
      ],
      links: [
        { label: "Shibuya Sky", url: "https://www.shibuya-scramble-square.com/sky/" }
      ]
    },
    {
      id: "nat-hakone",
      category: "nature",
      region: "Kamakura & Fuji",
      subtag: "OPTIONAL FUJI / ONSEN LOOP",
      title: "Hakone Loop (Lake Ashi · Owakudani · Open-Air Museum) vs. Kawaguchiko",
      subtitle: "Low-Weather-Risk Fuji + Onsen Detour En Route to Kyoto",
      img: "assets/hakone-ashi.jpg",
      costEur2: 105,
      costLabel: "Day Loop ~€105 for 2 (Freepass + Open-Air Museum)",
      localPrice: "2-Day Freepass ¥7,100/pp · Museum ¥1,800",
      summary: "Hakone integrates directly onto the Tokyo–Kyoto corridor via Odawara Shinkansen and holds up even if clouds block Fuji (volcanic ropeway, Lake Ashi torii, Open-Air Museum, private onsen). Choose Kawaguchiko/Chureito Pagoda only on a clear-forecast morning for head-on Fuji views.",
      details: [
        "Pairs directly with the 1-night Hakone Yutowa onsen option in Flights & Hotels.",
        "Kawaguchiko transit: JR Fuji Excursion direct from Shinjuku (2h, ¥4,130 OW, mandatory booking)."
      ],
      links: [
        { label: "Hakone Freepass", url: "https://www.odakyu.jp/english/passes/hakone/" }
      ]
    },
    {
      id: "nat-kyoto-nature",
      category: "nature",
      region: "Kyoto",
      subtag: "LATE-WINTER KYOTO",
      title: "Arashiyama (Bamboo · Tenryu-ji · Otagi Moss Statues) · Fushimi Inari · Uji",
      subtitle: "Mist, Moss Gardens, Early-Morning Torii Gates & Matcha Heritage",
      img: "assets/arashiyama-bamboo.jpg",
      costEur2: 32,
      costLabel: "€20–€36 for 2 (entries)",
      localPrice: "Tenryu-ji ¥500 · Otagi ¥1,000 · Byodo-in ¥700",
      summary: "Visit Arashiyama Bamboo Grove around 07:00 before crowds, followed by Tenryu-ji Zen garden and Otagi Nenbutsu-ji's 1,200 moss-covered stone statues. Walk Fushimi Inari at dawn or dusk, and note Hinamatsuri Nagashibina floating dolls at Shimogamo Shrine on Wed Mar 3.",
      details: [
        "Eastern corridor option: Nanzen-ji brick aqueduct, Philosopher's Path, and Eikando.",
        "Uji (20 min south on JR Nara Line): Byodo-in Phoenix Hall (¥10 coin temple) and Tsuen Tea / Nakamura Tokichi matcha."
      ],
      links: [
        { label: "Tenryu-ji", url: "https://www.tenryuji.com/en/" },
        { label: "Byodo-in", url: "https://www.byodoin.or.jp/en/" }
      ]
    },

    // ======================== SEOUL (3 NIGHTS) ========================
    {
      id: "sel-kbbq",
      category: "seoul",
      region: "Seoul",
      subtag: "K-BBQ · CATCHTABLE GLOBAL",
      title: "Seoul K-BBQ: Geumdwaeji Sikdang (Gold Pig) or Born & Bred Hanwoo",
      subtitle: "Bib Gourmand Charcoal Pork (€60/2) vs. Luxury Hanwoo Beef (€230/2)",
      img: "assets/kbbq.jpg",
      costEur2: 60,
      costLabel: "Gold Pig €55–€70 for 2 · Born & Bred Casual €230 for 2",
      localPrice: "₩30k–₩50k vs ₩165k+/pp",
      summary: "Geumdwaeji Sikdang (Sindang) grills heritage bone-in pork over briquettes with seared basil leaves; Born & Bred (Majang) is Seoul's premier Hanwoo beef house (casual dining or basement omakase). Both book in English via CatchTable Global.",
      details: [
        "Skip Mongtan unless willing to wait in morning in-person tablet queues.",
        "Optional fine dining alternative: Onjium (1-star Joseon royal-court atelier, €140 lunch) or Mingles (3-star, €225 lunch) on CatchTable Global."
      ],
      links: [
        { label: "Gold Pig", url: "https://gold-pig.com" },
        { label: "Born & Bred", url: "https://bandb.co.kr" },
        { label: "CatchTable", url: "https://www.catchtable.net" }
      ]
    },
    {
      id: "sel-markets",
      category: "seoul",
      region: "Seoul",
      subtag: "MARKETS & STREET FOOD",
      title: "Gwangjang Market + Tongin (Brass Coins) or Mangwon + Myeongdong Kyoja",
      subtitle: "Covered Late-Winter Market Graze & Bib Gourmand Knife Noodles",
      img: "assets/gwangjang.jpg",
      costEur2: 35,
      costLabel: "€25–€42 for 2 (multi-stall tasting)",
      localPrice: "₩15k–₩30k/pp (carry some cash)",
      summary: "At Gwangjang, stick to proven stalls (Buchon Yukhoe beef tartare, Gohyang Kalguksu hand-cut noodles, center-aisle bindaetteok) and skip unpriced perimeter stalls. Pair with Tongin Market's brass-coin lunchbox (closed Mon) or local Mangwon Market.",
      details: [
        "Quick walk-in lunch: Myeongdong Kyoja (est. 1966, €9 kalguksu and mandu with strong garlic kimchi).",
        "Evening option: Euljiro Nogari Alley for €3.50 draft beers and grilled pollack before Euljiro LP bars."
      ],
      links: [
        { label: "Visit Seoul", url: "https://english.visitseoul.net" }
      ]
    },
    {
      id: "sel-jazz-vinyl",
      category: "seoul",
      region: "Seoul",
      subtag: "JAZZ · VINYL · CLASSICAL SALON",
      title: "Seoul Music Trail: All That Jazz · Hyundai Vinyl & Plastic · Kompakt · Pungwoldang",
      subtitle: "Korea's Oldest Jazz Club + Hannam LP Pavilion + Classical Salon",
      img: "assets/hyundai-music.jpg",
      costEur2: 65,
      costLabel: "Live Jazz + Drinks €50–€70 for 2 · Vinyl / Pungwoldang Free",
      localPrice: "Jazz ₩25k–₩45k/pp · Kompakt ₩18k/drink",
      summary: "All That Jazz (Itaewon, est. 1976) or Boogie Woogie for nightly live sets; Hyundai Card Vinyl & Plastic (open to all) + Music Library upstairs (free for tourists via DIVE app + passport); Kompakt Record Bar; Hoehyeon Underground LP arcade; and Pungwoldang classical music and opera salon in Apgujeong.",
      details: [
        "Hyundai Card Music Library closes Mondays (10-min walk from Leeum Museum).",
        "Additional stops: Music Complex Seoul (Insadong, turntable at every table, ~€14 incl. drink) and Seoul Record (Jongno, est. 1976)."
      ],
      links: [
        { label: "All That Jazz", url: "https://allthatjazz.kr" },
        { label: "Hyundai DIVE", url: "https://dive.hyundaicard.com" },
        { label: "Kompakt", url: "https://kompakt.kr" }
      ]
    },
    {
      id: "sel-speakeasies",
      category: "seoul",
      region: "Seoul",
      subtag: "ASIA'S 50 BEST BARS",
      title: "Seoul Cocktail Bars: Bar Cham (Hanok) & Zest Seoul (#2 Asia)",
      subtitle: "Restored Seochon Wooden Hanok Bar · Zero-Waste Cheongdam Mixology",
      img: "assets/ikseon.jpg",
      costEur2: 85,
      costLabel: "€75–€100 for 2 (2 cocktails each)",
      localPrice: "₩24,000–₩32,000/cocktail",
      summary: "Bar Cham (Seochon, closed Tue) serves Korean regional-spirit cocktails inside a restored wooden hanok. Zest Seoul (Cheongdam, #2 Asia's 50 Best 2025 & 2026) focuses on hyper-local botanicals. Central alternative: Charles H. at Four Seasons Gwanghwamun.",
      details: [
        "Reserve Bar Cham and Zest ahead via CatchTable Global, especially for Friday or Saturday."
      ],
      links: [
        { label: "CatchTable", url: "https://www.catchtable.net" },
        { label: "Charles H.", url: "https://www.fourseasons.com/seoul/dining/lounges/charles-h/" }
      ]
    },
    {
      id: "sel-art-arch",
      category: "seoul",
      region: "Seoul",
      subtag: "ART & ARCHITECTURE",
      title: "Leeum Museum of Art · National Museum (Quiet Contemplation) · DDP",
      subtitle: "Botta / Nouvel / Koolhaas Pavilions + Twin Bodhisattvas + Zaha Hadid Night View",
      img: "assets/leeum.jpg",
      costEur2: 25,
      costLabel: "€0–€25 for 2 (Leeum Special €25 · Nat. Museum & DDP Free)",
      localPrice: "Leeum ₩0–₩18k · Nat. Museum Free",
      summary: "Leeum Museum pairs Mario Botta, Jean Nouvel, and Rem Koolhaas architecture with Goryeo celadon and contemporary works (book 14 days prior). Combine with the National Museum's Room of Quiet Contemplation (free, open to 21:00 Wed/Sat) and Zaha Hadid's DDP at dusk.",
      details: [
        "Leeum Museum closes Mondays. Online reservations open exactly 14 days ahead at ticket.leeum.org.",
        "Walk 10 min from Leeum to Hyundai Card Music Library and Hannam boutiques."
      ],
      links: [
        { label: "Leeum Tickets", url: "https://ticket.leeum.org" },
        { label: "Nat. Museum", url: "https://www.museum.go.kr" },
        { label: "DDP", url: "https://ddp.or.kr" }
      ]
    },
    {
      id: "sel-hanok-palace",
      category: "seoul",
      region: "Seoul",
      subtag: "JOSEON HERITAGE & HANOK",
      title: "Changdeokgung Secret Garden · Bukchon Hanok · Ikseon-dong at Dusk",
      subtitle: "UNESCO Wooded Palace + Aristocratic Lanes + 1920s Courtyard Cafes",
      img: "assets/changdeokgung.jpg",
      costEur2: 12,
      costLabel: "€11 for 2 (Palace + Secret Garden; Villages Free)",
      localPrice: "₩8,000/pp total",
      summary: "Changdeokgung Palace and its wooded Huwon (Secret Garden) are Seoul's most atmospheric royal grounds. Follow with Bukchon and Samcheong-dong galleries before visiting Ikseon-dong's courtyard bakeries and tea houses in the evening.",
      details: [
        "Secret Garden tickets open 10:00 KST exactly 6 days ahead (English tours 10:30, 11:30, 14:30; +15:30 from Mar 1). Closed Mondays.",
        "Bukchon Red Zone curfew: 10:00–17:00 strictly enforced (₩100,000 fine). Ikseon-dong has no curfew."
      ],
      links: [
        { label: "Secret Garden", url: "https://ticket.uforus.co.kr" },
        { label: "Royal Palaces", url: "https://royal.khs.go.kr" }
      ]
    },
    {
      id: "sel-seongsu-kbeauty",
      category: "seoul",
      region: "Seoul",
      subtag: "DESIGN, CAFES & K-BEAUTY",
      title: "Seongsu-dong: Warehouse Cafes, Olive Young N, Amore & Niche Perfumery",
      subtitle: "Cafe Onion · Point of View · Tamburins · Nonfiction · Granhand · Haus Nowhere",
      img: "assets/seongsu.jpg",
      costEur2: 50,
      costLabel: "Cafes ~€24 for 2 + Optional K-Beauty / Perfume Shopping",
      localPrice: "Cafes ₩12k–₩18k/pp · Scents ₩40k–₩180k",
      summary: "Converted factory district featuring Cafe Onion, Daelim Changgo, Point of View stationery, Olive Young N flagship, Amore Seongsu testing lab, Gentle Monster Haus Nowhere, and Korean niche perfumers Tamburins, Nonfiction, and Granhand (complimentary bottle stamping).",
      details: [
        "Bring physical passport to Olive Young N and flagship shops for instant tax-free deductions.",
        "Use Naver Map or KakaoMap for walking directions in Seoul (Google Maps routing is unreliable in Korea)."
      ],
      links: [
        { label: "Olive Young", url: "https://global.oliveyoung.com" },
        { label: "Tamburins", url: "https://www.tamburins.com" },
        { label: "Granhand", url: "https://granhand.com" }
      ]
    },
    {
      id: "sel-spa-headspa",
      category: "seoul",
      region: "Seoul",
      subtag: "SPA, JJIMJILBANG & HEAD SPA",
      title: "Wellness: Cimer Spa (Near ICN) · 15-Step Korean Head Spa · Sulwhasoo",
      subtitle: "Arrival/Departure Thermal Jjimjilbang 10 Min from Airport + Scalp Rituals",
      img: "assets/jjimjilbang.jpg",
      costEur2: 140,
      costLabel: "Cimer €56–€98/2 · Head Spa €110–€210/2 · Sparex €26/2",
      localPrice: "Cimer ₩40k–₩70k · Head Spa ₩80k–₩150k/pp",
      summary: "Cimer at Paradise City sits 5–10 min by free shuttle from Incheon Airport (thermal pools + luxury jjimjilbang sauna domes — ideal on arrival or departure day). In town, consider a 60-min 15-step Korean Head Spa, traditional Sparex Dongdaemun, or Sulwhasoo Flagship Spa.",
      details: [
        "Cimer: 4-hr Jjimjil Spa €28/pp; 6-hr Aqua + Jjimjil €42–€49/pp.",
        "Head Spa: Book 1–2 weeks ahead via salon site, Klook, or Creatrip.",
        "Sulwhasoo Flagship Spa (Bukchon/Dosan): Private herbal suites from €135–€210/pp; advance booking required."
      ],
      links: [
        { label: "Cimer Spa", url: "https://www.p-city.com" },
        { label: "Sulwhasoo", url: "https://www.sulwhasoo.com" }
      ]
    }
  ]
};
