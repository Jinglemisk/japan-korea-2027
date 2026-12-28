window.TRIP_CORE = {
  "meta": {
    "title": "Japan & Seoul 2027",
    "dates": "27 Feb – 13 Mar 2027",
    "nightsTotal": 14,
    "guests": 2,
    "origin": "Istanbul (IST)",
    "fx": {
      "TRY": 55.19,
      "JPY": 173.21,
      "KRW": 1427.52,
      "updated": "ECB Dec 24, 2026"
    }
  },
  "alerts": [
    {
      "id": "alert-suntory",
      "severity": "danger",
      "label": "HALL CLOSURES",
      "title": "Suntory Hall closes Mar 1 – Aug 31, 2027; Tokyo Bunka Kaikan closed all 2027",
      "body": "Sun Feb 28 is Suntory Hall's final concert before its 6-month renovation. March orchestral concerts relocate to Tokyo Metropolitan Theatre, Tokyo Opera City, and Muza Kawasaki."
    },
    {
      "id": "alert-mahler",
      "severity": "ok",
      "label": "DATE ANCHORS",
      "title": "Twin Mahler window (Mar 4–7) and Kabukiza opening (Mar 5)",
      "body": "Seoul Phil plays Mahler 5 on Mar 4–6; Yomiuri Nippon plays Mahler 1 + Hans Rott in Tokyo on Mar 6–7; TMSO plays Ravel Pictures on Mar 3; Kabukiza March Grand Kabuki runs daily Mar 5–13 with no dark days."
    },
    {
      "id": "alert-bookings",
      "severity": "warn",
      "label": "BOOKING LEAD TIME",
      "title": "Kikunoi, Kitcho, and Mahler windows are open now",
      "body": "Trip starts in roughly 9 weeks. Submit kaiseki and Mahler requests immediately. Changdeokgung Secret Garden opens 6 days ahead (10:00 KST); Leeum opens 14 days ahead."
    },
    {
      "id": "alert-history",
      "severity": "info",
      "label": "2027 SITE STATUS",
      "title": "Edo-Tokyo Museum reopened Mar 2026; Gifu Castle keep closed until Oct 2027",
      "body": "Edo-Tokyo Museum is open for Feb–Mar 2027. Gifu Castle keep is closed for seismic work, Nagoya Castle main tenshu remains closed (Honmaru Palace is open), and Daitoku-ji Soken-in stays closed until late March."
    },
    {
      "id": "alert-logistics",
      "severity": "info",
      "label": "LOGISTICS & CLOSURES",
      "title": "Airport tax-free refunds, Bukchon curfew, Monday closures",
      "body": "Since Nov 2026, Japan tax-free (min ¥5,500) is refunded digitally at the airport before baggage drop (carry passport). Bukchon Red Zone enforces a 10:00–17:00 curfew (₩100,000 fine). Most museums in both countries close Mondays (Mar 1 and Mar 8)."
    },
    {
      "id": "alert-wave2-closures",
      "severity": "warn",
      "label": "SUMO, ART & ROPEWAY 2027",
      "title": "Osaka Sumo opens Mar 14 (1 day after trip); Miho & MoMAK closed; Shosha ropeway closed",
      "body": "Haru Basho opens Sun Mar 14 (catch Osaka pre-basho stable practice Mar 2–12 and free Dohyo-matsuri Mar 13). Miho Museum stays closed through Mar 12; MoMAK Kyoto closes Jan 18–Mar 31; Shoshazan Ropeway closes Feb 5–Oct 28 (Engyo-ji reachable on foot only)."
    },
    {
      "id": "alert-lotteries",
      "severity": "danger",
      "label": "UPCOMING DROP DATES",
      "title": "Jan 2027 booking drops: teamLab (Jan 1), Yamazaki lottery (Jan 13–17), Benfiddich (Jan 20)",
      "body": "Suntory Yamazaki March tour lottery runs Jan 13–17, 2027 (zero walk-ins). Bar Benfiddich TableCheck drops around the 20th of the prior month. National Noh Theatre March tickets open Feb 10."
    }
  ],
  "flightRoutes": [
    {
      "id": "route-b",
      "tag": "RECOMMENDED",
      "name": "Route B — Japan First, Seoul Finale",
      "routing": "IST → HND · Shinkansen → Kyoto · KIX → GMP · ICN → IST",
      "carriers": "Turkish Airlines / ANA direct IST–HND · Korean Air KIX–GMP (23 kg incl.) · TK direct ICN–IST",
      "costLow": 1940,
      "costMid": 2300,
      "costHigh": 2690,
      "pros": [
        "No domestic backtracking; close-in airports (HND 20 min, GMP 25 min) save 2–3 hrs",
        "Shorter direct westbound return ICN → IST (11h45 vs 13h50 from HND)",
        "Fits Tokyo Ravel (Mar 3), Kawazu-zakura (to Mar 7), Kabukiza (from Mar 5), and milder mid-March Seoul"
      ],
      "cons": [
        "Misses Seoul Phil Mahler 5 (Mar 4–6) unless Seoul is moved earlier",
        "Japan purchases travel on KIX–GMP (covered by Korean Air 23 kg baggage)"
      ]
    },
    {
      "id": "route-a",
      "tag": "MAHLER DOUBLE / SHOPPING",
      "name": "Route A — Seoul First, Japan Finale",
      "routing": "IST → ICN · GMP → KIX · Kyoto → Shinkansen → Tokyo · HND → IST",
      "carriers": "TK / Korean Air direct IST–ICN · Korean Air GMP–KIX · TK / ANA direct HND–IST",
      "costLow": 1940,
      "costMid": 2320,
      "costHigh": 2700,
      "pros": [
        "Tokyo LP and FromSoftware shopping happens at the end, directly onto HND → IST",
        "Enables both Mahler concerts: Seoul Mahler 5 (Thu Mar 4) and Tokyo Mahler 1 (Sun Mar 7)",
        "ANA operates direct IST–HND on Saturdays (matches Sat Mar 13); identical UTC+9 jet lag"
      ],
      "cons": [
        "Colder Seoul window Feb 28 – Mar 3 (highs 5–7°C, lows -3°C)",
        "Longer westbound flight HND → IST (13h50)"
      ]
    },
    {
      "id": "route-c",
      "tag": "PROMO FALLBACK ONLY",
      "name": "Route C — Round-Trip IST ↔ ICN + Separate Japan Hops",
      "routing": "IST ↔ ICN + separate ICN → TYO and KIX → ICN",
      "carriers": "TK or Korean Air RT + ZIPAIR / Peach / Korean Air regional",
      "costLow": 1680,
      "costMid": 2150,
      "costHigh": 2680,
      "pros": [
        "Saves €150–€300 only if IST–ICN drops to a deep promo fare (~€650/pax)"
      ],
      "cons": [
        "Requires two regional flights instead of one (+4–6 hrs in airports and immigration)",
        "Self-transfer risk and extra LCC baggage fees; skip unless €400+ cheaper"
      ]
    }
  ],
  "transitBaseline": {
    "costFor2": 360,
    "jrPassCost2": 924,
    "jrPassNote": "Point-to-point SmartEX + IC cards cost ~€360 for 2 adults vs. €924 for two 14-day JR Passes (savings: ~€564). Book Tokaido Shinkansen via SmartEX 21+ days ahead and link to Apple Wallet Suica/ICOCA.",
    "items": [
      {
        "label": "Tokaido Shinkansen Nozomi (Tokyo ↔ Kyoto, SmartEX)",
        "local": "¥13,970 × 2",
        "eur2": 162
      },
      {
        "label": "Kyoto ↔ Kansai Airport (JR Haruka online tourist fare)",
        "local": "¥2,750 × 2",
        "eur2": 32
      },
      {
        "label": "Seoul AREX Express + 3-Day Climate Card",
        "local": "₩26,000 × 2",
        "eur2": 36
      },
      {
        "label": "Day-trip rails (Kamakura, Nara, Azuchi/Hikone, Sekigahara)",
        "local": "~¥7,800 × 2",
        "eur2": 90
      },
      {
        "label": "Tokyo and Kyoto metro IC card buffer",
        "local": "~¥3,500 × 2",
        "eur2": 40
      }
    ]
  },
  "hotels": {
    "tokyo": [
      {
        "id": "htl-blossom",
        "name": "The Blossom Hibiya",
        "area": "Hibiya / Shimbashi",
        "priceNight": 210,
        "range": "€165–€255/nt",
        "img": "assets/tokyo-opera-city.jpg",
        "why": "Floors 19–27 with Tokyo Tower views; 5 min to Shimbashi (direct Keikyu line to Haneda) and walkable to Ginza and Kabukiza.",
        "url": "https://www.jrk-hotels.co.jp/en/Hibiya/"
      },
      {
        "id": "htl-mitsui-ginza",
        "name": "Mitsui Garden Hotel Ginza Premier",
        "area": "Ginza 8-chome",
        "priceNight": 205,
        "range": "€160–€245/nt",
        "img": "assets/kabukiza.jpg",
        "why": "Piero Lissoni design with 16F sky lobby; walking distance to Ginza, Kabukiza, Prime 1 Yurakucho, and Tsukiji.",
        "url": "https://www.gardenhotels.co.jp/ginza-premier/en/"
      },
      {
        "id": "htl-sequence",
        "name": "sequence MIYASHITA PARK",
        "area": "Shibuya",
        "priceNight": 185,
        "range": "€150–€220/nt",
        "img": "assets/miyashita-park.jpg",
        "why": "Minimalist wood-and-glass hotel integrated into Miyashita Park (same complex as Face Records, 5 min to TORCH TORCH and Tower Vinyl); 14:00 checkout.",
        "url": "https://www.sequencehotels.com/miyashita-park/en/"
      },
      {
        "id": "htl-groove",
        "name": "HOTEL GROOVE SHINJUKU",
        "area": "Shinjuku (18F–38F)",
        "priceNight": 220,
        "range": "€175–€265/nt",
        "img": "assets/omoide-yokocho.jpg",
        "why": "High-floor lifestyle hotel in Kabukicho Tower; direct airport buses outside and walking distance to Disk Union Shinjuku and Pit Inn.",
        "url": "https://www.hotelgroove.jp/en/"
      }
    ],
    "kyoto": [
      {
        "id": "htl-nohga",
        "name": "NOHGA HOTEL KIYOMIZU KYOTO",
        "area": "Higashiyama / Gojo",
        "priceNight": 195,
        "range": "€155–€230/nt",
        "img": "assets/pontocho.jpg",
        "why": "Craft-focused contemporary boutique within walking distance of Kikunoi Honten, Gion, and Kiyomizu-dera, with bakery and rooftop bar.",
        "url": "https://www.nohgahotel.com/kiyomizu/"
      },
      {
        "id": "htl-shinmachi",
        "name": "Mitsui Garden Kyoto Shinmachi Bettei",
        "area": "Karasuma / Central",
        "priceNight": 155,
        "range": "€125–€185/nt",
        "img": "assets/nishiki.jpg",
        "why": "Modern machiya layout with courtyard and public bath (daiyokujo), near Nishiki Market and Kyoto LP shops. Strongest value.",
        "url": "https://www.gardenhotels.co.jp/kyoto-shinmachi/"
      },
      {
        "id": "htl-goodnature",
        "name": "GOOD NATURE HOTEL KYOTO",
        "area": "Shijo-Kawaramachi",
        "priceNight": 205,
        "range": "€165–€245/nt",
        "img": "assets/kyoto-kaiseki.jpg",
        "why": "Spacious rooms directly above Good Nature Station market, steps from Kamo River, Pontocho jazz bars, and Hankyu line.",
        "url": "https://goodnaturehotels.com/"
      },
      {
        "id": "htl-celestine",
        "name": "Hotel The Celestine Kyoto Gion",
        "area": "Southern Gion",
        "priceNight": 230,
        "range": "€185–€270/nt",
        "img": "assets/ace-kyoto.jpg",
        "why": "Quiet Japanese luxury in southern Gion with public bath and acclaimed breakfast. (Alternative: Kengo Kuma's Ace Hotel Kyoto at ~€245/nt.)",
        "url": "https://www.celestinehotels.jp/kyoto-gion/"
      }
    ],
    "transit": [
      {
        "id": "htl-none",
        "name": "No Transit Overnight",
        "area": "Base strictly in Tokyo + Kyoto",
        "priceNight": 0,
        "range": "€0",
        "img": "assets/hikone-castle.jpg",
        "why": "Visit Azuchi, Hikone, and Sekigahara as 45–60 min JR day trips from Kyoto, and Kamakura from Tokyo, without an extra hotel move.",
        "url": ""
      },
      {
        "id": "htl-hikone",
        "name": "Hikone Castle Resort & Spa",
        "area": "Hikone, Lake Biwa (10 min from Maibara Shinkansen)",
        "priceNight": 200,
        "range": "€150–€250/nt",
        "img": "assets/hikone-castle.jpg",
        "why": "Directly across the moat from original Hikone Castle; 15 min to Azuchi Castle ruins and 20 min to Sekigahara Battlefield.",
        "url": "https://www.hch.jp/en/"
      },
      {
        "id": "htl-nikko-nagoya",
        "name": "Nikko Style Nagoya",
        "area": "Nagoya Station / Meieki",
        "priceNight": 165,
        "range": "€130–€195/nt",
        "img": "assets/nagoya-honmaru.jpg",
        "why": "Spacious 30 sqm rooms with vinyl and coffee lounge; convenient 1-night base for Honmaru Palace, Tokugawa Art Museum, Atsuta Jingu, and Sekigahara.",
        "url": "https://nagoya.nikkostyle.jp/en/"
      },
      {
        "id": "htl-hakone",
        "name": "Hakone Yutowa / Atami Taikanso (Onsen Ryokan)",
        "area": "Hakone Gora or Atami Shinkansen",
        "priceNight": 260,
        "range": "€185–€310/nt half-board",
        "img": "assets/hakone-ashi.jpg",
        "why": "One-night hot-spring ryokan stay (half-board dinner, breakfast, private bath) between Tokyo and Kyoto with winter Mt. Fuji or Kawazu-zakura access.",
        "url": "https://www.hakoneyutowa-hotel.jp/en/"
      }
    ],
    "seoul": [
      {
        "id": "htl-l7",
        "name": "L7 MYEONGDONG by LOTTE",
        "area": "Myeongdong (Central)",
        "priceNight": 185,
        "range": "€150–€220/nt",
        "img": "assets/myeongdong.jpg",
        "why": "Directly outside Myeongdong Stn and airport bus stop, with rooftop bar and foot spa facing N Seoul Tower.",
        "url": "https://www.lottehotel.com/myeongdong-l7"
      },
      {
        "id": "htl-ninetree",
        "name": "Nine Tree Premier Hotel Insadong",
        "area": "Insadong / Jongno",
        "priceNight": 140,
        "range": "€115–€165/nt",
        "img": "assets/insadong.jpg",
        "why": "Clean modern base walkable to Changdeokgung, Bukchon, Ikseon-dong, and Bar Cham. Leaves maximum dining and shopping budget.",
        "url": "https://www.ninetreehotels.com/"
      },
      {
        "id": "htl-hotel28",
        "name": "Hotel28 Myeongdong (SLH)",
        "area": "Myeongdong",
        "priceNight": 180,
        "range": "€145–€215/nt",
        "img": "assets/ddp.jpg",
        "why": "Small Luxury Hotels of the World cinema-themed boutique in central Myeongdong with complimentary minibar.",
        "url": "https://www.hotel28.co.kr/"
      },
      {
        "id": "htl-ryse",
        "name": "RYSE, Autograph Collection / Mondrian Itaewon",
        "area": "Hongdae (AREX) or Hannam / Itaewon",
        "priceNight": 220,
        "range": "€175–€265/nt",
        "img": "assets/seongsu.jpg",
        "why": "Design-forward Marriott properties: RYSE sits on the direct GMP/ICN AREX line; Mondrian is steps from Leeum, All That Jazz, and Hyundai Music Library.",
        "url": "https://www.rysehotel.com/"
      }
    ]
  },
  "comparisons": {
    "kaiseki": {
      "title": "Kikunoi Honten vs. Kyoto Kitcho (Arashiyama)",
      "verdict": "Kikunoi Honten is the better first-time 3-star kaiseki choice: warmer hospitality, slightly bolder dashi seasoning, central Higashiyama location, and €100–€250/pp less than Kitcho. Choose Kyoto Kitcho (lunch only) if you specifically want a riverside pavilion spectacle and direct TableCheck booking with zero proxy markup.",
      "rows": [
        {
          "dim": "Chef & Style",
          "a": "Yoshihiro Murata — Kyoto ryotei tradition, seasonal dashi, approachable balance",
          "b": "Kunio Tokuoka — Formal cha-kaiseki, rare luxury ingredients, museum-grade antique vessels"
        },
        {
          "dim": "Setting",
          "a": "Secluded Higashiyama cul-de-sac; private tatami rooms (sunken leg wells) on moss gardens",
          "b": "Palatial shoin pavilions beside Oi River in Arashiyama (book lunch to see river views)"
        },
        {
          "dim": "Price / pp (incl. tax + svc)",
          "a": "¥37,950 (~€219) entry · ¥63,250 (~€366) mid · ¥88,550+ high (10% tax + 15% svc)",
          "b": "Lunch from ¥52,800 (~€305) · Dinner from ¥66,000 (~€382) to €840+ (10% tax + 20% svc)"
        },
        {
          "dim": "Feb 27 – Mar 13 Menu",
          "a": "Kisaragi-to-Yayoi transition: hidden plum (kakushi-ume), shirako, Hinamatsuri clams, first bamboo shoots",
          "b": "Late-winter snow crab, sakura-dai sea bream, Hinamatsuri lacquerware, early mountain shoots"
        },
        {
          "dim": "Rules & Closures",
          "a": "Smart casual, no strong fragrance, clean socks required. Irregular closures.",
          "b": "Smart casual, no fragrance, clean socks required. Closed Wednesdays."
        }
      ],
      "platforms": [
        {
          "name": "My Concierge Japan",
          "note": "Best for Kikunoi entry tier and cancellation flexibility",
          "fee": "~15% service fee (~¥5,700 / €33 on entry tier)",
          "cancel": "100% meal refund up to 15:00 JST 3 days prior (service fee non-refundable).",
          "detail": "100% upfront prepayment on confirmation; books 1–2 months ahead.",
          "url": "https://myconciergejapan.com/"
        },
        {
          "name": "TableAll",
          "note": "Best for higher tiers or when other channels show full",
          "fee": "Flat ¥8,000 (~€46) per seat non-refundable booking fee",
          "cancel": "Stricter: ¥8,000 never refunded; meal penalty starts 14 days out (50% at 14–8d, 70% at 7–3d).",
          "detail": "Holds dedicated Michelin allocations; flat fee beats 15% on ¥63,250+ courses.",
          "url": "https://www.tableall.com/"
        },
        {
          "name": "Pocket Concierge & TableCheck",
          "note": "Direct / low-markup alternatives",
          "fee": "Pocket Concierge lists Kikunoi; TableCheck books Kyoto Kitcho directly (0% proxy fee)",
          "cancel": "Neither restaurant is on OMAKASE. Only 5-star hotel concierges book free.",
          "detail": "Kyoto Kitcho TableCheck reservations close 7 days before noon JST.",
          "url": "https://kikunoi.jp/english/"
        }
      ]
    },
    "popovNote": "Checked English, Japanese (ガヴリール・ポポーフ), Korean, and Wise Music calendars. Confirmed zero performances of Gavriil Popov in Japan or South Korea during Feb–Mar 2027 (the only global 2027 listing is Chamber Symphony Op. 2 at Carnegie Hall NY in June). Major Shostakovich, Sibelius, and Debussy subscriptions fall just outside your window (Feb 19–20 and Mar 19–28), leaving two Mahler symphonies, Ravel, Prokofiev, Stravinsky, and Bach's St. Matthew Passion as the primary orchestral targets.",
    "artClosureNote": "2027 exclusions verified: Miho Museum (I.M. Pei, Shiga) stays closed for winter through Mar 12 (reopens Mar 13, departure day). MoMAK (Kyoto) is closed Jan 18–Mar 31 for renovation. Tokyo Teien Art Museum is open indoors but has garden and restaurant renovation closures through Mar 31.",
    "sumoNote": "2027 Osaka March Grand Sumo Tournament (Haru Basho) officially runs Sun Mar 14 – Sun Mar 28 (starting 1 day after your Mar 13 departure). Tokyo's Arashio-beya window practice is also closed in March because stables relocate to Osaka around Mar 1 — making Osaka pre-basho stable practice (Mar 2–12) and the free Mar 13 Dohyo-matsuri ring blessing your actual sumo options."
  },
  "categories": [
    {
      "id": "classical",
      "label": "Classical & Kabuki"
    },
    {
      "id": "dining",
      "label": "Dining & Jazz"
    },
    {
      "id": "drinks",
      "label": "Cocktails, Whisky & Sake"
    },
    {
      "id": "history",
      "label": "Sengoku & Kamakura"
    },
    {
      "id": "art",
      "label": "Architecture & Art"
    },
    {
      "id": "crafts",
      "label": "Sumo, Noh & Workshops"
    },
    {
      "id": "vinyl",
      "label": "Vinyl & FromSoftware"
    },
    {
      "id": "nature",
      "label": "Nature, Blossoms & Fuji"
    },
    {
      "id": "walks",
      "label": "Neighborhood Walks"
    },
    {
      "id": "osaka",
      "label": "Osaka Detour (30m)"
    },
    {
      "id": "towns",
      "label": "Hidden Towns (<= 2h)"
    },
    {
      "id": "seoul",
      "label": "Seoul (3 Nights)"
    }
  ],
  "itemIndex": [
    {
      "id": "cls-spo-mahler5",
      "category": "classical",
      "region": "Seoul",
      "title": "Seoul Philharmonic — Mahler Symphony No. 5",
      "subtitle": "Jaap van Zweden · Seoul Arts Center (Mar 4) & Lotte Concert Hall (Mar 5–6)",
      "costEur2": 168,
      "dateAnchor": "Thu Mar 4 – Sat Mar 6, 19:30",
      "localPrice": "₩20k–₩150k/pp"
    },
    {
      "id": "cls-ynso-mahler1",
      "category": "classical",
      "region": "Tokyo",
      "title": "Yomiuri Nippon Symphony — Mahler 1 'Titan' + Hans Rott",
      "subtitle": "Sebastian Weigle · Tokyo Metropolitan Theatre (Ikebukuro)",
      "costEur2": 102,
      "dateAnchor": "Sat Mar 6 & Sun Mar 7, 14:00",
      "localPrice": "¥5,000–¥8,800/pp"
    },
    {
      "id": "cls-tmso-ravel",
      "category": "classical",
      "region": "Tokyo",
      "title": "Tokyo Metropolitan Symphony — Mussorgsky/Ravel Pictures",
      "subtitle": "Keita Matsui · Nerima Bunka Center (15 min from Ikebukuro)",
      "costEur2": 58,
      "dateAnchor": "Wed Mar 3, 19:00",
      "localPrice": "¥4,000–¥5,000/pp"
    },
    {
      "id": "cls-suntory-finale",
      "category": "classical",
      "region": "Tokyo",
      "title": "Suntory Hall 40th Anniversary Finale",
      "subtitle": "Suntory Hall Main Hall · Akasaka (Closes Mar 1 – Aug 31, 2027)",
      "costEur2": 90,
      "dateAnchor": "Sun Feb 28, 16:00",
      "localPrice": "¥3,800–¥7,800/pp"
    },
    {
      "id": "cls-prokofiev-double",
      "category": "classical",
      "region": "Tokyo",
      "title": "Tokyo Prokofiev Programs (TPO All-Prokofiev / YNSO × HIMARI)",
      "subtitle": "Tokyo Opera City (Mar 7) & Tokyo Metropolitan Theatre (Mar 11)",
      "costEur2": 66,
      "dateAnchor": "Sun Mar 7, 14:00 or Thu Mar 11, 19:00",
      "localPrice": "¥3,100–¥8,800/pp"
    },
    {
      "id": "cls-nagoya-firebird",
      "category": "classical",
      "region": "Lake Biwa & Nagoya",
      "title": "Nagoya Philharmonic — Stravinsky 'The Firebird' & Hindemith",
      "subtitle": "Adrien Perruchon · Aichi Prefectural Arts Theater",
      "costEur2": 80,
      "dateAnchor": "Fri Mar 12, 18:45 & Sat Mar 13, 16:00",
      "localPrice": "¥4,000–¥7,000/pp"
    },
    {
      "id": "cls-bach-passion",
      "category": "classical",
      "region": "Tokyo",
      "title": "Gewandhausorchester Leipzig & Thomanerchor — St. Matthew Passion",
      "subtitle": "300th Anniversary Asia Tour (Also Rene Jacobs St. John Passion Mon Mar 8)",
      "costEur2": 266,
      "dateAnchor": "Mar 8–9 (Tokyo) · Mar 13 (Seoul)",
      "localPrice": "¥15k–¥27k / ₩80k–₩260k"
    },
    {
      "id": "cls-kabukiza",
      "category": "classical",
      "region": "Tokyo",
      "title": "Kabukiza Theatre (Ginza) — March Grand Kabuki",
      "subtitle": "Single-Act Ticket (45–90 min) or Full Show · Synchronized English Captions",
      "costEur2": 56,
      "dateAnchor": "Daily Fri Mar 5 – Sat Mar 13",
      "localPrice": "¥1.5k–¥4k + ¥1,000 G-marc (cash)"
    },
    {
      "id": "din-kikunoi",
      "category": "dining",
      "region": "Kyoto",
      "title": "Kikunoi Honten (Higashiyama)",
      "subtitle": "Chef Yoshihiro Murata · Private Tatami Garden Rooms",
      "costEur2": 505,
      "dateAnchor": "",
      "localPrice": "¥37,950–¥63,250/pp + fee"
    },
    {
      "id": "din-kitcho",
      "category": "dining",
      "region": "Kyoto",
      "title": "Kyoto Kitcho Arashiyama (Lunch)",
      "subtitle": "Chef Kunio Tokuoka · Oi River Pavilions · Direct TableCheck",
      "costEur2": 610,
      "dateAnchor": "",
      "localPrice": "¥52,800+ Lunch / ¥66,000+ Dinner/pp"
    },
    {
      "id": "din-pit-inn",
      "category": "dining",
      "region": "Tokyo",
      "title": "Shinjuku Pit Inn · Alfie (Roppongi) · Blue Note / Cotton Club",
      "subtitle": "Verified Open Tokyo Live Jazz Venues (Body & Soul Closed Sep 2026)",
      "costEur2": 65,
      "dateAnchor": "",
      "localPrice": "¥3,000–¥6,600/pp + drinks"
    },
    {
      "id": "din-jazz-kissa",
      "category": "dining",
      "region": "Tokyo",
      "title": "Jazz Kissa Eagle (Yotsuya) & Bar Martha (Ebisu)",
      "subtitle": "Analog Vinyl Listening Rooms (Shinjuku Dug Permanently Closed)",
      "costEur2": 28,
      "dateAnchor": "",
      "localPrice": "¥800–¥4,000/pp (cash at Eagle)"
    },
    {
      "id": "din-kyoto-jazz",
      "category": "dining",
      "region": "Kyoto",
      "title": "Hello Dolly (Pontocho) · Le Club Jazz · Lush Life",
      "subtitle": "River-Alley Jazz Bar + Smoke-Free Live Club + 1960s Vinyl Kissa",
      "costEur2": 45,
      "dateAnchor": "",
      "localPrice": "¥900–¥3,000/pp + drinks"
    },
    {
      "id": "din-tokyo-local",
      "category": "dining",
      "region": "Tokyo",
      "title": "Tokyo Local Set: Manten Sushi · Toritama · Sasagin · Aoki · Ramen",
      "subtitle": "Mid-Range Edomae Omakase, Binchotan Yakitori, Sake Izakaya & Ramen",
      "costEur2": 102,
      "dateAnchor": "",
      "localPrice": "¥1,200–¥8,800/pp"
    },
    {
      "id": "din-kyoto-local",
      "category": "dining",
      "region": "Kyoto",
      "title": "Kyoto Local Set: Mishima-tei Lunch · Hiro Wagyu · Manzara · Nishiki",
      "subtitle": "1873 Sukiyaki Lunch Value, Pontocho Wagyu, Obanzai & Dashi Ramen",
      "costEur2": 114,
      "dateAnchor": "",
      "localPrice": "¥1,400–¥9,922/pp"
    },
    {
      "id": "his-azuchi",
      "category": "history",
      "region": "Lake Biwa & Nagoya",
      "title": "Azuchi Castle Ruins & Nobunaga no Yakata (Lake Biwa)",
      "subtitle": "Ceremonial Stone Otemichi Stairway + 1:1 Gilded Keep Top-Floor Replica",
      "costEur2": 22,
      "dateAnchor": "",
      "localPrice": "Ruins ¥700 + Yakata ¥610/pp"
    },
    {
      "id": "his-hikone",
      "category": "history",
      "region": "Lake Biwa & Nagoya",
      "title": "Hikone Castle, Genkyuen Garden & Ii Clan Museum",
      "subtitle": "1 of 12 Original Wooden Keeps · 15 Min North of Azuchi on Lake Biwa",
      "costEur2": 18,
      "dateAnchor": "",
      "localPrice": "¥1,500/pp combo"
    },
    {
      "id": "his-sekigahara",
      "category": "history",
      "region": "Lake Biwa & Nagoya",
      "title": "Sekigahara Battlefield & 2020 Memorial Museum (Gifu)",
      "subtitle": "360° Ground-Vision Tactical Map · 4D Theater · Sasao-yama Valley",
      "costEur2": 18,
      "dateAnchor": "",
      "localPrice": "Museum ¥500/pp · Group guide ¥1,000"
    },
    {
      "id": "his-nagoya",
      "category": "history",
      "region": "Lake Biwa & Nagoya",
      "title": "Nagoya Sengoku Trio: Honmaru Palace · Tokugawa Art Museum · Atsuta Jingu",
      "subtitle": "Reconstructed Gold-Leaf Palace + Ieyasu Heirlooms + Nobunaga's 1560 Wall",
      "costEur2": 40,
      "dateAnchor": "",
      "localPrice": "Castle ¥1k + Tokugawa ¥2k + Kusanagi ¥500/pp"
    },
    {
      "id": "his-nijo-honnoji",
      "category": "history",
      "region": "Kyoto",
      "title": "Nijo Castle, Honno-ji Temple & Ryozen Bakumatsu Museum",
      "subtitle": "Nightingale Floors (1603–1867) + Nobunaga's Cenotaph + Sakamoto Ryoma",
      "costEur2": 35,
      "dateAnchor": "",
      "localPrice": "Nijo ¥1,300 · Honno-ji ¥700 · Ryozen ¥1,000/pp"
    },
    {
      "id": "his-edo-tokyo",
      "category": "history",
      "region": "Tokyo",
      "title": "Edo-Tokyo Museum · Tokyo National Museum · Edo Castle Ruins",
      "subtitle": "Reopened City History Museum + Samurai Armor Gallery + Showa-kan",
      "costEur2": 26,
      "dateAnchor": "",
      "localPrice": "Edo-Tokyo ¥800 · TNM ¥1,000 · East Gardens Free"
    },
    {
      "id": "his-kamakura",
      "category": "history",
      "region": "Kamakura & Fuji",
      "title": "Kamakura & Enoshima Day Trip",
      "subtitle": "Minamoto no Yoritomo · Hojo Zen Temples · Great Buddha · Mt. Fuji Sunset",
      "costEur2": 42,
      "dateAnchor": "",
      "localPrice": "JR ¥1,040 OW · Temples ¥300–¥500"
    },
    {
      "id": "vin-ochanomizu",
      "category": "vinyl",
      "region": "Tokyo",
      "title": "Ochanomizu & Jinbocho Vinyl Walk: Disk Union · CLASSICUS · Eterna",
      "subtitle": "4 Classical and Jazz LP Specialists Within a 10-Minute Walk",
      "costEur2": 120,
      "dateAnchor": "",
      "localPrice": "Classical ¥1.5k–¥4k · Jazz ¥3.5k–¥12k"
    },
    {
      "id": "vin-shibuya-shinjuku",
      "category": "vinyl",
      "region": "Tokyo",
      "title": "Shibuya Vinyl (Tower · HMV · Face Records) & Shinjuku Disk Union",
      "subtitle": "Udagawacho Flagships + Shinjuku Jazz/Classical/Rock + Game OST Store",
      "costEur2": 90,
      "dateAnchor": "",
      "localPrice": "New ¥4k–¥6.5k · Used ¥1.5k–¥15k"
    },
    {
      "id": "vin-kyoto",
      "category": "vinyl",
      "region": "Kyoto",
      "title": "Kyoto Vinyl Trail: La Voce (Classical) · Joe's Garage · 100000t · Jet Set",
      "subtitle": "Compact Nakagyo-ku Cluster Around Kawaramachi",
      "costEur2": 60,
      "dateAnchor": "",
      "localPrice": "¥1,500–¥8,000/LP"
    },
    {
      "id": "vin-torch-prime1",
      "category": "vinyl",
      "region": "Tokyo",
      "title": "TORCH TORCH (Shibuya PARCO 5F) & Prime 1 Studio (Yurakucho Marui 7F)",
      "subtitle": "Official Silver 925 Rings + 1/4-Scale Bloodborne & Demon's Souls Statues",
      "costEur2": 140,
      "dateAnchor": "",
      "localPrice": "Rings ¥20k–¥35k · Tees ¥5.5k–¥6.6k"
    },
    {
      "id": "vin-fromsoft-akiba",
      "category": "vinyl",
      "region": "Tokyo",
      "title": "FromSoftware Hunt: AmiAmi · Kotobukiya · Mandarake · Shosen Books",
      "subtitle": "Target Floors Only — Figma/Gecco, Armored Core Kits & Design Works Artbooks",
      "costEur2": 100,
      "dateAnchor": "",
      "localPrice": "Artbooks ¥3.5k–¥4.8k · AC Kits ¥6.5k–¥13k"
    },
    {
      "id": "nat-nara-omizutori",
      "category": "nature",
      "region": "Kyoto",
      "title": "Nara Bowing Deer + Todai-ji + Omizutori Fire-Torch Ritual",
      "subtitle": "35 Min from Kyoto · Wild Deer Outside Kintetsu-Nara Stn + 1,270-Year Rite",
      "costEur2": 26,
      "dateAnchor": "Nightly Mar 1–13 at 19:00 (Climax Mar 12 at 19:30)",
      "localPrice": "Todai-ji ¥800 · Kasuga ¥700 · Omizutori Free"
    },
    {
      "id": "nat-early-sakura",
      "category": "nature",
      "region": "Kamakura & Fuji",
      "title": "Early Sakura: Kawazu-zakura (Miura · Tokyo · Yodo Kyoto · Izu)",
      "subtitle": "Main Somei Yoshino Blooms Late March; Deep-Pink Kawazu-zakura Peaks Now",
      "costEur2": 20,
      "dateAnchor": "Miura to Mar 3 · Kawazu to Mar 7 · Yodo Early Mar",
      "localPrice": "Parks Free · JR Odoriko to Kawazu ¥6,380 OW"
    },
    {
      "id": "nat-plum-ume",
      "category": "nature",
      "region": "Kyoto",
      "title": "Peak Plum Blossoms (Ume): Jonangu Weeping Plums & Kitano Tenmangu",
      "subtitle": "150 Weeping Plums Over Camellia Moss + 1,500-Tree Illuminated Grove",
      "costEur2": 26,
      "dateAnchor": "",
      "localPrice": "Jonangu ¥1,000 · Kitano ¥1,200/pp"
    },
    {
      "id": "nat-fuji-easy",
      "category": "nature",
      "region": "Tokyo",
      "title": "Zero-Detour Mt. Fuji Views: Tokyo Decks · Kamakura · Shinkansen Seat E",
      "subtitle": "Crisp Late-Winter Air Offers Peak Annual Fuji Visibility",
      "costEur2": 39,
      "dateAnchor": "",
      "localPrice": "Shibuya Sky ¥2,700–¥3,400/pp"
    },
    {
      "id": "nat-hakone",
      "category": "nature",
      "region": "Kamakura & Fuji",
      "title": "Hakone Loop (Lake Ashi · Owakudani · Open-Air Museum) vs. Kawaguchiko",
      "subtitle": "Low-Weather-Risk Fuji + Onsen Detour En Route to Kyoto",
      "costEur2": 105,
      "dateAnchor": "",
      "localPrice": "2-Day Freepass ¥7,100/pp · Museum ¥1,800"
    },
    {
      "id": "nat-kyoto-nature",
      "category": "nature",
      "region": "Kyoto",
      "title": "Arashiyama (Bamboo · Tenryu-ji · Otagi Moss Statues) · Fushimi Inari · Uji",
      "subtitle": "Mist, Moss Gardens, Early-Morning Torii Gates & Matcha Heritage",
      "costEur2": 32,
      "dateAnchor": "",
      "localPrice": "Tenryu-ji ¥500 · Otagi ¥1,000 · Byodo-in ¥700"
    },
    {
      "id": "sel-kbbq",
      "category": "seoul",
      "region": "Seoul",
      "title": "Seoul K-BBQ: Geumdwaeji Sikdang (Gold Pig) or Born & Bred Hanwoo",
      "subtitle": "Bib Gourmand Charcoal Pork (€60/2) vs. Luxury Hanwoo Beef (€230/2)",
      "costEur2": 60,
      "dateAnchor": "",
      "localPrice": "₩30k–₩50k vs ₩165k+/pp"
    },
    {
      "id": "sel-markets",
      "category": "seoul",
      "region": "Seoul",
      "title": "Gwangjang Market + Tongin (Brass Coins) or Mangwon + Myeongdong Kyoja",
      "subtitle": "Covered Late-Winter Market Graze & Bib Gourmand Knife Noodles",
      "costEur2": 35,
      "dateAnchor": "",
      "localPrice": "₩15k–₩30k/pp (carry some cash)"
    },
    {
      "id": "sel-jazz-vinyl",
      "category": "seoul",
      "region": "Seoul",
      "title": "Seoul Music Trail: All That Jazz · Hyundai Vinyl & Plastic · Kompakt · Pungwoldang",
      "subtitle": "Korea's Oldest Jazz Club + Hannam LP Pavilion + Classical Salon",
      "costEur2": 65,
      "dateAnchor": "",
      "localPrice": "Jazz ₩25k–₩45k/pp · Kompakt ₩18k/drink"
    },
    {
      "id": "sel-speakeasies",
      "category": "seoul",
      "region": "Seoul",
      "title": "Seoul Cocktail Bars: Bar Cham (Hanok) & Zest Seoul (#2 Asia)",
      "subtitle": "Restored Seochon Wooden Hanok Bar · Zero-Waste Cheongdam Mixology",
      "costEur2": 85,
      "dateAnchor": "",
      "localPrice": "₩24,000–₩32,000/cocktail"
    },
    {
      "id": "sel-art-arch",
      "category": "seoul",
      "region": "Seoul",
      "title": "Leeum Museum of Art · National Museum (Quiet Contemplation) · DDP",
      "subtitle": "Botta / Nouvel / Koolhaas Pavilions + Twin Bodhisattvas + Zaha Hadid Night View",
      "costEur2": 25,
      "dateAnchor": "",
      "localPrice": "Leeum ₩0–₩18k · Nat. Museum Free"
    },
    {
      "id": "sel-hanok-palace",
      "category": "seoul",
      "region": "Seoul",
      "title": "Changdeokgung Secret Garden · Bukchon Hanok · Ikseon-dong at Dusk",
      "subtitle": "UNESCO Wooded Palace + Aristocratic Lanes + 1920s Courtyard Cafes",
      "costEur2": 12,
      "dateAnchor": "",
      "localPrice": "₩8,000/pp total"
    },
    {
      "id": "sel-seongsu-kbeauty",
      "category": "seoul",
      "region": "Seoul",
      "title": "Seongsu-dong: Warehouse Cafes, Olive Young N, Amore & Niche Perfumery",
      "subtitle": "Cafe Onion · Point of View · Tamburins · Nonfiction · Granhand · Haus Nowhere",
      "costEur2": 50,
      "dateAnchor": "",
      "localPrice": "Cafes ₩12k–₩18k/pp · Scents ₩40k–₩180k"
    },
    {
      "id": "sel-spa-headspa",
      "category": "seoul",
      "region": "Seoul",
      "title": "Wellness: Cimer Spa (Near ICN) · 15-Step Korean Head Spa · Sulwhasoo",
      "subtitle": "Arrival/Departure Thermal Jjimjilbang 10 Min from Airport + Scalp Rituals",
      "costEur2": 140,
      "dateAnchor": "",
      "localPrice": "Cimer ₩40k–₩70k · Head Spa ₩80k–₩150k/pp"
    },
    {
      "id": "drk-benfiddich",
      "category": "drinks",
      "region": "Tokyo",
      "title": "Bar Benfiddich (Nishi-Shinjuku)",
      "subtitle": "Hiroyasu Kayama · Farm-to-Glass Herbs, House Absinthe & Amari · Non-Smoking",
      "costEur2": 86,
      "dateAnchor": "TableCheck drops ~Jan 20 & Feb 20",
      "localPrice": "¥1,000 cover + ¥2,500–¥3,800/drink"
    },
    {
      "id": "drk-highfive",
      "category": "drinks",
      "region": "Tokyo",
      "title": "Bar High Five (Ginza)",
      "subtitle": "Hidetsugu Ueno's Team · Hand-Carved Diamond Ice & Hard-Shake Precision",
      "costEur2": 75,
      "dateAnchor": "",
      "localPrice": "¥1,000 cover + ¥2,200–¥3,200/drink"
    },
    {
      "id": "drk-zoetrope",
      "category": "drinks",
      "region": "Tokyo",
      "title": "Shot Bar Zoetrope (Nishi-Shinjuku)",
      "subtitle": "Rare & Vintage Japanese Whisky Library · Strictly Non-Smoking",
      "costEur2": 65,
      "dateAnchor": "",
      "localPrice": "¥600 cover + ¥1,500–¥3,500+/dram"
    },
    {
      "id": "drk-yamazaki",
      "category": "drinks",
      "region": "Kyoto",
      "title": "Suntory Yamazaki Distillery (Between Kyoto & Osaka)",
      "subtitle": "Japan's First Malt Whisky Distillery · Guided Tour + Rare Paid Tasting Lounge",
      "costEur2": 55,
      "dateAnchor": "Mar Lottery: Jan 13–17, 2027",
      "localPrice": "Tour ¥3,000/pp · Yamazaki 18 / Hibiki 21 pours ¥1.8k–¥3.4k"
    },
    {
      "id": "drk-fushimi-sake",
      "category": "drinks",
      "region": "Kyoto",
      "title": "Fushimi Sake District: Gekkeikan Museum & 18-Brewery Tasting Village",
      "subtitle": "15 Min South of Kyoto · Seamless 10-Min Train Hop After Fushimi Inari",
      "costEur2": 36,
      "dateAnchor": "",
      "localPrice": "Gekkeikan ¥600/pp · 18-Brewery Flight ¥3,280"
    },
    {
      "id": "drk-rocking-chair",
      "category": "drinks",
      "region": "Kyoto",
      "title": "Bar Rocking Chair (Central Kyoto)",
      "subtitle": "100-Year-Old Machiya, Real Wood Fireplace & Courtyard Garden · Asia's 50 Best",
      "costEur2": 66,
      "dateAnchor": "",
      "localPrice": "¥880 cover + ¥2,000–¥2,400/drink"
    },
    {
      "id": "art-nezu",
      "category": "art",
      "region": "Tokyo",
      "title": "Nezu Museum (Minami-Aoyama)",
      "subtitle": "Bamboo Approach · 17,000 sqm Garden with Late-Winter Plums · Pre-Modern Art",
      "costEur2": 16,
      "dateAnchor": "",
      "localPrice": "¥1,400/pp online · ¥1,600 door"
    },
    {
      "id": "art-omotesando",
      "category": "art",
      "region": "Tokyo",
      "title": "Omotesando & Minami-Aoyama Architecture Loop",
      "subtitle": "Herzog & de Meuron · Kengo Kuma · Toyo Ito · SANAA · MVRDV · Tadao Ando",
      "costEur2": 0,
      "dateAnchor": "",
      "localPrice": "¥0 (outdoor + boutiques)"
    },
    {
      "id": "art-roppongi-triangle",
      "category": "art",
      "region": "Tokyo",
      "title": "Roppongi Art Triangle: 21_21 DESIGN SIGHT · Mori Art Museum · Free NACT",
      "subtitle": "'Time' Design Show (Ando) + Mariko Mori Retrospective (Open to 22:00)",
      "costEur2": 48,
      "dateAnchor": "",
      "localPrice": "21_21 ~¥1.5k + Mori ¥2.6k–¥2.8k/pp"
    },
    {
      "id": "art-teamlab-borderless",
      "category": "art",
      "region": "Tokyo",
      "title": "teamLab Borderless at Azabudai Hills (Beats Planets)",
      "subtitle": "Heatherwick Studio Urban Village + 50+ Migrating Digital Installations",
      "costEur2": 48,
      "dateAnchor": "Mar Tickets Open Jan 1, 2027",
      "localPrice": "¥3,400–¥5,800/pp dynamic online"
    },
    {
      "id": "art-kyocera-kyoto",
      "category": "art",
      "region": "Kyoto",
      "title": "Kyoto City KYOCERA Museum of Art (Okazaki)",
      "subtitle": "1933 Heritage Shell + 2020 Sunken Glass Ribbon + Contemporary Cube",
      "costEur2": 29,
      "dateAnchor": "",
      "localPrice": "Collection ¥730 · Higashiyama Cube ¥1,800/pp"
    },
    {
      "id": "art-fukuda-kyoto",
      "category": "art",
      "region": "Kyoto",
      "title": "Fukuda Art Museum (Arashiyama) + Optional Tadao Ando Garden of Fine Arts",
      "subtitle": "Timber-and-Glass Engawa Overlooking Togetsukyo Bridge · 'Today ⇔ Edo' Show",
      "costEur2": 18,
      "dateAnchor": "",
      "localPrice": "Fukuda ¥1,500/pp · Ando Garden ¥200/pp"
    },
    {
      "id": "crf-sumo-osaka",
      "category": "crafts",
      "region": "Osaka",
      "title": "Osaka Sumo Stable Practice (Asageiko) & Free Dohyo-matsuri Ritual",
      "subtitle": "Haru Basho Opens Sun Mar 14 (1 Day Post-Trip) — Catch Peak Training Week",
      "costEur2": 205,
      "dateAnchor": "Asageiko Mar 2–12 · Dohyo-matsuri Sat Mar 13 (10:00)",
      "localPrice": "Tour ¥16k–¥20k/pp · Ring Blessing ¥0"
    },
    {
      "id": "crf-noh-tokyo",
      "category": "crafts",
      "region": "Tokyo",
      "title": "National Noh Theatre (Sendagaya, Tokyo)",
      "subtitle": "Two Verified March 2027 Programs · Personal Seat-Back English Subtitles Included",
      "costEur2": 54,
      "dateAnchor": "Wed Mar 3 & Sat Mar 13, 13:00 (On Sale Feb 10)",
      "localPrice": "¥3,500–¥5,800/pp"
    },
    {
      "id": "crf-tea-uji",
      "category": "crafts",
      "region": "Kyoto",
      "title": "Taiho-an Municipal Tea House (Uji) — Authentic Sukiya Tea Ceremony",
      "subtitle": "Zero Kimono-Factory Gimmicks · Rotating Licensed Urasenke / Omotesenke Masters",
      "costEur2": 21,
      "dateAnchor": "",
      "localPrice": "¥1,500–¥4,000/pp incl. wagashi sweet"
    },
    {
      "id": "crf-kintsugi",
      "category": "crafts",
      "region": "Kyoto",
      "title": "Authentic Urushi Kintsugi Workshop — POJ Studio (Kyoto) / TsuguTsugu (Tokyo)",
      "subtitle": "Food-Safe Traditional Tree-Sap Lacquer & Gold Dusting (Zero Synthetic Epoxy)",
      "costEur2": 185,
      "dateAnchor": "",
      "localPrice": "¥12,000–¥22,000/pp"
    },
    {
      "id": "crf-woodblock",
      "category": "crafts",
      "region": "Kyoto",
      "title": "Takezasado Traditional Woodblock Printing (Kyoto, est. 1891)",
      "subtitle": "Carve & Hand-Print Your Own Mokuhanga Postcards in a Working Machiya",
      "costEur2": 46,
      "dateAnchor": "",
      "localPrice": "¥4,000/pp cash"
    },
    {
      "id": "crf-sakai-knives",
      "category": "crafts",
      "region": "Osaka",
      "title": "Sakai Knife Museum (CUT) & Wada Shoten Blade Finishing Workshop",
      "subtitle": "20 Min South of Namba · Whetstone Sharpening & Burn-In Handle Fitting",
      "costEur2": 208,
      "dateAnchor": "",
      "localPrice": "Museum ¥0 · Workshop ~¥18,000/pp incl. blade"
    },
    {
      "id": "osa-sengoku-castle",
      "category": "osaka",
      "region": "Osaka",
      "title": "Osaka Castle Siege Trail: Megalithic Walls, Free Plum Grove & Sanada Maru",
      "subtitle": "29 Min JR from Kyoto · 1,250 Blooming Plum Trees + Osaka Museum of History + Sanko Shrine",
      "costEur2": 21,
      "dateAnchor": "",
      "localPrice": "Castle ¥1,200 · History Museum ¥600 · Plum Grove & Sanko Free"
    },
    {
      "id": "osa-nakanoshima",
      "category": "osaka",
      "region": "Osaka",
      "title": "Nakanoshima Architecture Island: NAKKA · Ando Book Forest · Central Public Hall",
      "subtitle": "Zero Tourist Crush · Matte-Black Museum + Tadao Ando Concrete Canyon + Optional Umeda Sky",
      "costEur2": 24,
      "dateAnchor": "",
      "localPrice": "NAKKA atrium ¥0 / exhibit ¥1.6k–¥2.5k · Umeda Sky ¥2,000"
    },
    {
      "id": "osa-hozenji-uranamba",
      "category": "osaka",
      "region": "Osaka",
      "title": "Hozenji Yokocho & Ura-Namba Standing-Bar Crawl",
      "subtitle": "Moss-Lantern Alley · Mizuno Bib Gourmand Okonomiyaki · Wanaka Takoyaki · Tachinomi",
      "costEur2": 54,
      "dateAnchor": "",
      "localPrice": "Wanaka ¥1.5k · Mizuno ¥5k · Ura-Namba ¥4k"
    },
    {
      "id": "osa-tenma",
      "category": "osaka",
      "region": "Osaka",
      "title": "Tenma & Ura-Tenma (Chochin Dori) Drinking Labyrinth",
      "subtitle": "1 Stop (2 Min) from JR Osaka · Japan's Longest Arcade + Kushikatsu Shichifukujin",
      "costEur2": 43,
      "dateAnchor": "",
      "localPrice": "Skewers ¥110–¥385 · Highballs ¥300–¥500"
    },
    {
      "id": "osa-horie-vinyl",
      "category": "osaka",
      "region": "Osaka",
      "title": "Horie Orange Street, Amerikamura Vinyl & TORCH TORCH Shinsaibashi",
      "subtitle": "15-Min Walkable Loop · King Kong & Time Bomb Records + BIOTOP / LiLo Coffee",
      "costEur2": 14,
      "dateAnchor": "",
      "localPrice": "Used LPs ¥1.5k–¥4k · Coffee ¥700–¥1,000"
    },
    {
      "id": "wlk-yanesen",
      "category": "walks",
      "region": "Tokyo",
      "title": "Yanaka, Nezu & Sendagi ('Yanesen') Historic Walk",
      "subtitle": "JR Nippori → Nezu Stn (3.5–4.5h) · Grave of Tokugawa Yoshinobu · Asakura Sculpture Museum",
      "costEur2": 30,
      "dateAnchor": "",
      "localPrice": "Asakura Museum ¥500/pp · Nezu Shrine & SCAI Free"
    },
    {
      "id": "wlk-kagurazaka",
      "category": "walks",
      "region": "Tokyo",
      "title": "Kagurazaka Backstreets, Akagi Shrine & Spincoaster Vinyl Bar",
      "subtitle": "Iidabashi → Kagurazaka Stn (3–4h, Late Afternoon to Dusk)",
      "costEur2": 22,
      "dateAnchor": "",
      "localPrice": "Spincoaster ¥900 cover + drinks (cashless)"
    },
    {
      "id": "wlk-daikanyama",
      "category": "walks",
      "region": "Tokyo",
      "title": "Daikanyama & Nakameguro: Hillside Terrace · 1919 Villa · T-Site · epulor",
      "subtitle": "Daikanyama → Nakameguro Stn (3–4h) · Quiet Pre-Sakura Winter Canal",
      "costEur2": 34,
      "dateAnchor": "",
      "localPrice": "Former Asakura House ¥500/pp"
    },
    {
      "id": "wlk-kiyosumi",
      "category": "walks",
      "region": "Tokyo",
      "title": "Kiyosumi-Shirakawa: Edo Garden · MOT (Open 2027) · Warehouse Roasters",
      "subtitle": "Kiyosumi-Shirakawa Loop (3.5–4.5h) · 2 Stops from Reopened Edo-Tokyo Museum",
      "costEur2": 32,
      "dateAnchor": "",
      "localPrice": "Garden ¥150 · MOT ¥500–¥1,400/pp"
    },
    {
      "id": "wlk-kurama-kibune",
      "category": "walks",
      "region": "Kyoto",
      "title": "Kurama to Kibune Mountain Forest Trail & Kurama Onsen",
      "subtitle": "30 Min Eizan Rail from Demachiyanagi (5–6h) · Reopened Outdoor Sulfur Baths",
      "costEur2": 45,
      "dateAnchor": "",
      "localPrice": "Temple ¥500 · Outdoor Onsen ¥1,400–¥1,600/pp"
    },
    {
      "id": "wlk-kyoto-dawn",
      "category": "walks",
      "region": "Kyoto",
      "title": "Kyoto Dawn & Backstreet Loop: Ninenzaka 06:15 · Shirakawa · Yoshida Hill",
      "subtitle": "Higashiyama Before Tour Buses → Kurodani, Mo-an Teahouse & Jazz Kissa",
      "costEur2": 24,
      "dateAnchor": "",
      "localPrice": "Grounds ¥0 · Short Keihan hop ¥220/pp"
    },
    {
      "id": "twn-nikko",
      "category": "towns",
      "region": "Day Trip (<=2h)",
      "title": "Nikko: Tokugawa Ieyasu Mausoleum & Japan's 1906 Gramophone Founder Villa",
      "subtitle": "Toshogu & Taiyuinbyo Shogun Tombs + Kanmangafuchi Gorge + Meiji no Yakata",
      "costEur2": 114,
      "dateAnchor": "",
      "localPrice": "SPACIA X ¥3,540 OW · Toshogu ¥1,600 (cash) · Taiyuinbyo ¥550"
    },
    {
      "id": "twn-sawara",
      "category": "towns",
      "region": "Day Trip (<=2h)",
      "title": "Sawara (Chiba): Zero-Crowd Edo Canal, Winter Kotatsu Boats & Katori Jingu",
      "subtitle": "Heated Canal Boats (Thru Mid-Mar) + 1804 Sake Brewery + Tokugawa Martial Shrine",
      "costEur2": 81,
      "dateAnchor": "",
      "localPrice": "JR ¥1,782 OW · Kotatsu boat ¥1,300 · Ino Museum ¥500"
    },
    {
      "id": "twn-atami-moa",
      "category": "towns",
      "region": "Day Trip (<=2h)",
      "title": "Atami: Hiroshi Sugimoto's MOA Museum of Art, Kiunkaku Villa & Plum Garden",
      "subtitle": "2027 Hokusai Thirty-Six Views Show + Hideyoshi Golden Tea Room + 1919 Villa",
      "costEur2": 127,
      "dateAnchor": "Hokusai Red Fuji & Blue Wave: Feb 26 – Apr 2, 2027",
      "localPrice": "Shinkansen ¥3,740 OW · MOA ¥2,000 · Kiunkaku ¥610"
    },
    {
      "id": "twn-inuyama",
      "category": "towns",
      "region": "Day Trip (<=2h)",
      "title": "Inuyama: Japan's Oldest Wooden Keep (1537) & Frank Lloyd Wright's Imperial Hotel",
      "subtitle": "Built by Nobunaga's Uncle + Nobunaga's Brother's NT Teahouse + Meiji-Mura",
      "costEur2": 196,
      "dateAnchor": "",
      "localPrice": "Castle+Urakuen combo ¥2,000 · Meiji-Mura ¥2,500/pp"
    },
    {
      "id": "twn-omihachiman",
      "category": "towns",
      "region": "Day Trip (<=2h)",
      "title": "Omihachiman: 1585 Canal, Terunobu Fujimori's La Collina & Omi Beef",
      "subtitle": "3 Architectural Eras in One Lakeside Town (Pairs Effortlessly with Azuchi)",
      "costEur2": 36,
      "dateAnchor": "",
      "localPrice": "JR ¥690 OW · Ropeway ¥950 · La Collina Free"
    },
    {
      "id": "twn-himeji-shosha",
      "category": "towns",
      "region": "Day Trip (<=2h)",
      "title": "Himeji Castle + Foot-Only Mt. Shosha Engyo-ji Temple",
      "subtitle": "Grandest Original Sengoku/Edo White Castle + 1,000-Year Cedar Mountaintop Complex",
      "costEur2": 156,
      "dateAnchor": "Shosha Ropeway Closed Feb 5–Oct 28 (Foot Trail Only)",
      "localPrice": "Castle+Koko-en combo ¥2,600 · Engyo-ji ¥800/pp"
    }
  ]
};
