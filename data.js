// Verified Research Pool — Japan & Seoul (27 Feb – 13 Mar 2027, 2 Adults)
// ECB Reference FX (Dec 24, 2026): 1 EUR = 55.19 TRY | 173.21 JPY | 1,427.52 KRW

window.TRIP_DATA = {
  meta: {
    title: "Japan & Seoul",
    dates: "27 Feb – 13 Mar 2027",
    nightsTotal: 14,
    guests: 2,
    origin: "Istanbul (IST)",
    fx: {
      TRY: 55.19,
      JPY: 173.21,
      KRW: 1427.52,
      updated: "ECB Ref · Dec 24, 2026"
    }
  },

  alerts: [
    {
      id: "alert-suntory",
      severity: "critical",
      tag: "Classical · Tokyo",
      title: "Suntory Hall closes Mar 1 – Aug 31, 2027",
      body: "Both Main Hall & Blue Rose close for a 6-month renovation right after Sun Feb 28 (40th Anniversary Finale). Tokyo Bunka Kaikan is also closed all of 2027 — March orchestral concerts run at Tokyo Metropolitan Theatre, Tokyo Opera City, and Muza Kawasaki."
    },
    {
      id: "alert-mahler",
      severity: "highlight",
      tag: "Date Anchors",
      title: "Twin Mahler Anchor Window (Mar 4–7) + Kabukiza opens Mar 5",
      body: "Seoul Phil plays Mahler 5 on Thu Mar 4 – Sat Mar 6; Yomiuri Nippon plays Mahler 1 + Hans Rott in Tokyo on Sat Mar 6 – Sun Mar 7; Ravel Pictures is Wed Mar 3 in Tokyo; Kabukiza March Grand Kabuki opens Fri Mar 5 (zero dark days Mar 5–13). Great routing leverage for Phase 2!"
    },
    {
      id: "alert-bookings",
      severity: "urgent",
      tag: "Book Soon",
      title: "2 Months Out: Kikunoi / Kitcho & Mahler Tickets Open Now",
      body: "Feb 27 – Mar 13 is ~9 weeks away. Kikunoi Honten, Kyoto Kitcho, YNSO Mahler 1, and SPO Mahler 5 windows are active right now. Changdeokgung Secret Garden opens 6 days prior; Leeum opens 14 days prior."
    },
    {
      id: "alert-history",
      severity: "info",
      tag: "2027 Updates",
      title: "Edo-Tokyo Museum REOPENED · Gifu Castle Keep CLOSED",
      body: "Edo-Tokyo Museum reopened Mar 31, 2026 (major win!). Meanwhile Gifu Castle keep is closed May 2026–Oct 2027, Nagoya Castle main tenshu remains closed (Honmaru Palace is open & stunning), and Daitoku-ji Soken-in stays closed until late March."
    },
    {
      id: "alert-logistics",
      severity: "info",
      tag: "Practical 2027",
      title: "Japan Airport Tax-Free Refund · Bukchon 10–17 Curfew · Monday Closures",
      body: "Since Nov 2026, Japan tax-free (≥¥5,500) is refunded at the airport before baggage check (bring passport). Bukchon Hanok Village enforces a strict 10:00–17:00 curfew (₩100k fine). Nearly all history/art museums in both countries close Mondays (Mar 1 & Mar 8)."
    }
  ],

  flightRoutes: [
    {
      id: "route-b",
      badge: "Recommended",
      name: "Route B · Japan First → Seoul Finale (Open-Jaw)",
      routing: "IST → Tokyo (HND) · Shinkansen → Kyoto · KIX → Seoul (GMP) · ICN → IST",
      carriers: "Turkish Airlines / ANA direct IST–HND · Korean Air KIX–GMP (23kg incl.) · TK direct ICN–IST",
      costLow: 1940,
      costMid: 2300,
      costHigh: 2690,
      pros: [
        "Zero backtracking inside Japan; close-in city airports (HND 20m + GMP 25m) save ~2–3 hrs",
        "Shorter direct return flight ICN → IST (~11h45 vs ~13h50 from Tokyo)",
        "Catches Tokyo Ravel (Mar 3), Kawazu-zakura (to Mar 7), Kabukiza (from Mar 5), & warmer mid-March Seoul",
        "Korean Air KIX–GMP includes 23kg checked bag for all Japan vinyl/collectibles"
      ],
      cons: [
        "Misses Seoul Phil Mahler 5 (Mar 4–6) unless you shift Seoul to middle/early",
        "Carrying Japan shopping through Seoul (easy with Korean Air 23kg allowance)"
      ]
    },
    {
      id: "route-a",
      badge: "Shopper / Mahler-Double Option",
      name: "Route A · Seoul First → Japan Finale (Open-Jaw)",
      routing: "IST → Seoul (ICN) · GMP → Osaka (KIX) · Kyoto → Shinkansen → Tokyo · HND → IST",
      carriers: "TK / Korean Air direct IST–ICN · Korean Air GMP–KIX · TK / ANA direct HND–IST",
      costLow: 1940,
      costMid: 2320,
      costHigh: 2700,
      pros: [
        "Do Tokyo LP & FromSoftware shopping at the very end — straight onto direct HND → IST!",
        "Unlocks the rare Mahler Double: Seoul Phil Mahler 5 (Thu Mar 4) → fly to Japan → Tokyo Mahler 1 (Sun Mar 7)!",
        "ANA operates direct IST–HND on Saturdays (matches Sat Mar 13 return)",
        "Both cities are UTC+9 (+6h from Istanbul), so jet lag is identical either way"
      ],
      cons: [
        "Seoul is colder Feb 28–Mar 3 (highs 5–7°C, lows -3°C)",
        "Longer westbound return flight HND → IST (~13h50)"
      ]
    },
    {
      id: "route-c",
      badge: "Promo-Only Fallback",
      name: "Route C · Round-Trip IST ↔ Seoul + Separate Japan Hop",
      routing: "IST ↔ Seoul (ICN) + separate ICN → HND/NRT & KIX → ICN",
      carriers: "TK or Korean Air RT + ZIPAIR / Peach / Korean Air regional",
      costLow: 1680,
      costMid: 2150,
      costHigh: 2680,
      pros: [
        "Can shave €150–€300 if IST–ICN drops to a deep promo fare (~€650/pax)"
      ],
      cons: [
        "Forces TWO intra-Asia flights instead of one (+4–6 hrs lost to airports & immigration)",
        "Self-transfer risk and doubled LCC baggage fees — skip unless €400+ cheaper"
      ]
    }
  ],

  transitBaseline: {
    costFor2: 360,
    jrPassComparison: "Individual SmartEX Shinkansen + Haruka + AREX + day trips ≈ €155–€180/person (€310–€360 total) vs. 14-day JR Pass at €462/person (€924 total). Skipping the JR Pass saves ~€560 for the couple!",
    items: [
      { label: "Tokaido Shinkansen Nozomi (Tokyo ↔ Kyoto, SmartEX)", eur2: 162, local: "¥13,970 × 2" },
      { label: "Kyoto ↔ KIX Airport (JR Haruka online fare)", eur2: 32, local: "¥2,750 × 2" },
      { label: "Seoul AREX Express + 3-Day Climate Card", eur2: 36, local: "₩26,000 × 2" },
      { label: "Day-trip rails (Kamakura, Nara, Azuchi/Hikone, Sekigahara)", eur2: 90, local: "~¥7,800 × 2" },
      { label: "Tokyo/Kyoto Suica/ICOCA urban subway buffer", eur2: 40, local: "~¥3,500 × 2" }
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
        why: "Sleek JR Kyushu flagship on floors 19–27 with Tokyo Tower views; 5 min to Shimbashi (direct Keikyu to Haneda) & walkable to Ginza/Kabukiza.",
        url: "https://www.jrk-hotels.co.jp/en/Hibiya/"
      },
      {
        id: "htl-mitsui-ginza",
        name: "Mitsui Garden Hotel Ginza Premier",
        area: "Ginza 8-chome",
        priceNight: 205,
        range: "€160–€245/nt",
        img: "assets/kabukiza.jpg",
        why: "Piero Lissoni–designed boutique with a dramatic 16F sky lobby; steps from Ginza, Kabukiza, Prime 1 Yurakucho, and Tsukiji.",
        url: "https://www.gardenhotels.co.jp/ginza-premier/en/"
      },
      {
        id: "htl-sequence",
        name: "sequence MIYASHITA PARK",
        area: "Shibuya",
        priceNight: 185,
        range: "€150–€220/nt",
        img: "assets/miyashita-park.jpg",
        why: "Minimalist wood-and-glass design hotel inside Miyashita Park (same complex as Face Records, 5 min to TORCH TORCH & Tower Vinyl!) with rare 14:00 late checkout.",
        url: "https://www.sequencehotels.com/miyashita-park/en/"
      },
      {
        id: "htl-groove",
        name: "HOTEL GROOVE SHINJUKU",
        area: "Shinjuku (18F–38F)",
        priceNight: 220,
        range: "€175–€265/nt",
        img: "assets/omoide-yokocho.jpg",
        why: "High-floor art & music hotel in Kabukicho Tower; direct airport buses outside and effortless access to Disk Union Shinjuku & Shinjuku Pit Inn.",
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
        why: "Craft-focused warm boutique walking distance to Kikunoi Honten, Gion & Kiyomizu-dera, with artisan bakery & panoramic rooftop bar.",
        url: "https://www.nohgahotel.com/kiyomizu/"
      },
      {
        id: "htl-shinmachi",
        name: "Mitsui Garden Kyoto Shinmachi Bettei",
        area: "Karasuma / Central",
        priceNight: 155,
        range: "€125–€185/nt",
        img: "assets/nishiki.jpg",
        why: "Modern machiya townhouse aesthetic with tranquil courtyard & public bath (daiyokujo), steps from Nishiki Market & Kyoto LP shops. Best value.",
        url: "https://www.gardenhotels.co.jp/kyoto-shinmachi/"
      },
      {
        id: "htl-goodnature",
        name: "GOOD NATURE HOTEL KYOTO",
        area: "Shijo-Kawaramachi",
        priceNight: 205,
        range: "€165–€245/nt",
        img: "assets/kyoto-kaiseki.jpg",
        why: "Spacious WELL-certified biophilic boutique right above Good Nature Station market, steps from Kamo River, Pontocho jazz bars, and Hankyu line.",
        url: "https://goodnaturehotels.com/"
      },
      {
        id: "htl-celestine",
        name: "Hotel The Celestine Kyoto Gion",
        area: "Southern Gion",
        priceNight: 230,
        range: "€185–€270/nt",
        img: "assets/ace-kyoto.jpg",
        why: "Understated quiet Japanese luxury in southern Gion with a serene public bath and celebrated breakfast. (Alt: Kengo Kuma's Ace Hotel Kyoto at ~€245/nt.)",
        url: "https://www.celestinehotels.jp/kyoto-gion/"
      }
    ],
    transit: [
      {
        id: "htl-none",
        name: "No Transit Overnight (Base in Tokyo + Kyoto)",
        area: "Fewer hotel moves",
        priceNight: 0,
        range: "€0",
        img: "assets/hikone-castle.jpg",
        why: "Hit Azuchi + Hikone + Sekigahara as easy 45–60 min JR day trips from Kyoto, and Kamakura from Tokyo, with zero extra luggage packing.",
        url: ""
      },
      {
        id: "htl-hikone",
        name: "Hikone Castle Resort & Spa (Lake Biwa)",
        area: "Hikone · Shiga (10m from Maibara Shinkansen)",
        priceNight: 200,
        range: "€150–€250/nt",
        img: "assets/hikone-castle.jpg",
        why: "Directly across the moat facing original wooden Hikone Castle — 15 min from Azuchi Castle ruins and 20 min from Sekigahara Battlefield! Castle-view baths.",
        url: "https://www.hch.jp/en/"
      },
      {
        id: "htl-nikko-nagoya",
        name: "Nikko Style Nagoya",
        area: "Nagoya Station / Meieki",
        priceNight: 165,
        range: "€130–€195/nt",
        img: "assets/nagoya-honmaru.jpg",
        why: "Spacious 30sqm design rooms with a vinyl & craft coffee lounge — perfect 1-night base for Nagoya Honmaru Palace, Tokugawa Art Museum, Atsuta Jingu & Sekigahara.",
        url: "https://nagoya.nikkostyle.jp/en/"
      },
      {
        id: "htl-hakone",
        name: "Hakone Yutowa / Atami Taikanso (Onsen Ryokan)",
        area: "Hakone Gora or Atami Shinkansen",
        priceNight: 260,
        range: "€185–€310/nt (half-board)",
        img: "assets/hakone-ashi.jpg",
        why: "Treat yourselves to 1 Japanese hot-spring ryokan night (dinner + breakfast + private bath!) en route between Tokyo & Kyoto, with winter Mt. Fuji or Kawazu-zakura access.",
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
        why: "Stylish urban boutique right outside Myeongdong Stn & airport limo bus, with a rooftop bar & foot spa facing N Seoul Tower.",
        url: "https://www.lottehotel.com/myeongdong-l7"
      },
      {
        id: "htl-ninetree",
        name: "Nine Tree Premier Hotel Insadong",
        area: "Insadong / Jongno",
        priceNight: 140,
        range: "€115–€165/nt",
        img: "assets/insadong.jpg",
        why: "Clean, modern, unbeatable heritage location walkable to Changdeokgung, Bukchon, Ikseon-dong, and Bar Cham. Leaves huge food/shopping headroom.",
        url: "https://www.ninetreehotels.com/"
      },
      {
        id: "htl-hotel28",
        name: "Hotel28 Myeongdong (SLH)",
        area: "Myeongdong",
        priceNight: 180,
        range: "€145–€215/nt",
        img: "assets/ddp.jpg",
        why: "Korea's first Small Luxury Hotels of the World property — intimate cinema-art design boutique with complimentary minibar right in central Seoul.",
        url: "https://www.hotel28.co.kr/"
      },
      {
        id: "htl-ryse",
        name: "RYSE, Autograph Collection / Mondrian Itaewon",
        area: "Hongdae (AREX) or Hannam/Itaewon",
        priceNight: 220,
        range: "€175–€265/nt",
        img: "assets/seongsu.jpg",
        why: "Design-forward Marriott flagships: RYSE sits on the direct GMP/ICN AREX rail line; Mondrian puts you steps from Leeum, All That Jazz & Hyundai Music Library.",
        url: "https://www.rysehotel.com/"
      }
    ]
  },

  comparisons: {
    kaiseki: {
      title: "Kikunoi Honten vs. Kyoto Kitcho (Arashiyama)",
      subtitle: "3★ Michelin Kaiseki Head-to-Head + My Concierge vs. TableAll Explained",
      verdict: "For a first-time 3★ kaiseki, Kikunoi Honten is the clear sweet spot: warmer hospitality, slightly more expressive flavors, right in Higashiyama (zero 45-min commute), and ~€100–€250/pp less than Kitcho. Choose Kyoto Kitcho (Lunch only!) if you want a once-in-a-lifetime palatial riverside tea-ceremony spectacle and direct TableCheck booking without proxy markups.",
      rows: [
        { dim: "Chef & Philosophy", a: "Yoshihiro Murata — UNESCO washoku ambassador; poetic seasonal dashi, approachable depth", b: "Kunio Tokuoka — Pinnacle of cha-kaiseki, ultra-rare ingredients & antique museum vessels" },
        { dim: "Setting", a: "Secluded Higashiyama cul-de-sac; intimate tatami rooms (sunken horigotatsu) & moss gardens", b: "Palatial shoin pavilions right on the Oi River in Arashiyama (go for Lunch to see the view!)" },
        { dim: "Entry Lunch / Dinner (incl. tax+svc)", a: "¥37,950 (~€219) entry · ¥63,250 (~€366) mid · ¥88,550+ high (10% tax + 15% svc)", b: "Lunch from ¥52,800 (~€305) · Dinner from ¥66,000 (~€382) up to €840+ (10% tax + 20% svc)" },
        { dim: "Late-Feb / Early-Mar Menu", a: "Kisaragi → Yayoi flip: 'kakushi-ume' hidden plum dishes, shirako, Hinamatsuri clams, first bamboo shoots", b: "Peak snow crab / sakura-dai sea bream, Hinamatsuri lacquerware, mountain sansai shoots" },
        { dim: "Dress Code & Closures", a: "Smart casual, NO strong perfume, mandatory clean socks. Irregular closures.", b: "Smart casual, NO fragrance, mandatory clean socks. Closed Wednesdays." }
      ],
      platforms: [
        {
          name: "My Concierge Japan ('Reservation My Concierge')",
          badge: "Better for Entry Tier & Flexibility",
          fee: "~15% concierge fee (~¥5,700 / €33 on entry tier)",
          cancel: "Gentle: 100% meal refund if cancelled by 15:00 JST 3 days prior (service fee non-refundable).",
          how: "100% prepayment upon confirmation. Books 1–2 months out — submit immediately for Feb/Mar 2027.",
          url: "https://myconciergejapan.com/"
        },
        {
          name: "TableAll ('Reservation TableAll')",
          badge: "Better if Sold Out / High Tiers",
          fee: "Flat ¥8,000 (~€46) per seat non-refundable booking fee",
          cancel: "Strict: ¥8,000 fee never refunded; meal penalty starts 14 days out (50% at 14–8d, 70% at 7–3d).",
          how: "Holds dedicated Michelin seat allocations when other channels show full. Beats 15% on ¥63k+ tiers.",
          url: "https://www.tableall.com/"
        },
        {
          name: "Direct / Alternatives (Pocket Concierge & TableCheck)",
          badge: "Zero-Markup Options",
          fee: "Pocket Concierge (Kikunoi, Amex-affiliated) · TableCheck (Kyoto Kitcho direct, 0% proxy markup!)",
          cancel: "Note: Neither Kikunoi nor Kitcho is on OMAKASE. 5★ hotel concierges book free, mid-range usually don't.",
          how: "Kyoto Kitcho must be booked via TableCheck at least 7 days before noon JST.",
          url: "https://kikunoi.jp/english/"
        }
      ]
    },
    popovNote: "Gavriil Popov Verification: Checked English, Japanese (ガヴリール・ポポーフ), Korean, and Wise Music publisher calendars. Confirmed ZERO performances of any Popov work in Japan or South Korea in Feb–Mar 2027 (only global 2027 performance found is Chamber Symphony Op. 2 at Carnegie Hall NY in June). Also note: Shostakovich, Sibelius & Debussy major subscriptions fall just outside your dates (Feb 19–20 and Mar 19–28), making the two Mahler symphonies + Ravel + Prokofiev + Stravinsky your true symphonic jackpot!"
  },

  categories: [
    { id: "classical", label: "Classical & Kabuki", icon: "🎻" },
    { id: "dining", label: "Dining & Jazz", icon: "🎷" },
    { id: "history", label: "Sengoku & Kamakura", icon: "🏯" },
    { id: "vinyl", label: "Vinyl & FromSoft", icon: "💿" },
    { id: "nature", label: "Nature, Blossoms & Fuji", icon: "🌸" },
    { id: "seoul", label: "Seoul (3 Nights)", icon: "🇰🇷" }
  ],

  items: [
    // ======================== CLASSICAL & KABUKI ========================
    {
      id: "cls-spo-mahler5",
      category: "classical",
      region: "Seoul",
      subtag: "MAHLER · Priority Hit",
      dateAnchor: "Thu Mar 4 · Fri Mar 5 · Sat Mar 6, 19:30",
      title: "Seoul Philharmonic — Mahler Symphony No. 5",
      subtitle: "Jaap van Zweden · Seoul Arts Center (Mar 4) & Lotte Concert Hall (Mar 5–6)",
      img: "assets/seoul-arts-center.jpg",
      costEur2: 168,
      costLabel: "€28–€210 for 2 (S-seats ~€168)",
      localPrice: "₩20k–₩150k/pp",
      summary: "Blockbuster highlight of SPO's Complete Mahler Recording Cycle — scheduled for 3 nights due to huge demand. Unforgettable Adagietto in Lotte Concert Hall's vineyard acoustics.",
      details: [
        "Program: Gustav Mahler — Symphony No. 5 in C-sharp minor",
        "Foreign booking: Use NOL World (formerly Global Interpark) for Mar 4 Seoul Arts Center, or Lotte Concert Hall English website for Mar 5 & 6. Passport name must match exactly.",
        "Routing note: Pairs seamlessly if doing Route A (Seoul first, Feb 28–Mar 4/5) — you can even catch Tokyo's Mahler 1 on Sun Mar 7!"
      ],
      urgency: "Book Now",
      links: [
        { label: "Seoul Phil Official", url: "https://www.seoulphil.or.kr/" },
        { label: "Lotte Concert Hall (EN)", url: "https://www.lotteconcerthall.com/eng" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "cls-ynso-mahler1",
      category: "classical",
      region: "Tokyo",
      subtag: "MAHLER · Priority Hit",
      dateAnchor: "Sat Mar 6 & Sun Mar 7, 14:00",
      title: "Yomiuri Nippon Symphony — Mahler 1 'Titan' + Hans Rott",
      subtitle: "Sebastian Weigle · Tokyo Metropolitan Theatre (Ikebukuro)",
      img: "assets/tokyo-metro-theatre.jpg",
      costEur2: 102,
      costLabel: "€58–€102 for 2 (S-seats €102)",
      localPrice: "¥5,000–¥8,800/pp",
      summary: "Connoisseur's dream program: Mahler's Symphony No. 1 paired with the Julius Caesar Prelude by Hans Rott (Mahler's tragic conservatory friend whose ideas directly inspired Mahler 1!) + Mozart Sinfonia Concertante.",
      details: [
        "Artists: Sebastian Weigle (cond.), Fumiaki Miura (vn), Yasuhiro Suzuki (vla)",
        "Tickets went on sale Oct 2026 — check ePlus International (ib.eplus.jp), Japan Concert Tickets proxy, or Ikebukuro box office.",
        "Afternoon 14:00 matinee leaves your whole evening free for jazz or dining!"
      ],
      urgency: "On Sale Now",
      links: [
        { label: "YNSO English", url: "https://yomikyo.or.jp/english/" },
        { label: "Concert Schedule", url: "https://yomikyo.or.jp/concert/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "cls-tmso-ravel",
      category: "classical",
      region: "Tokyo",
      subtag: "RAVEL · Priority Hit",
      dateAnchor: "Wed Mar 3, 19:00",
      title: "Tokyo Metropolitan Symphony — Mussorgsky/Ravel Pictures",
      subtitle: "Keita Matsui · Nerima Bunka Center (~15m from Ikebukuro)",
      img: "assets/tokyo-opera-city.jpg",
      costEur2: 58,
      costLabel: "€46–€58 for 2 (S-seats €58)",
      localPrice: "¥4,000–¥5,000/pp",
      summary: "Confirmed Ravel hit inside your window! TMSO (one of Japan's finest orchestras) performs Ravel's blazing orchestration of Pictures at an Exhibition alongside Dukas Sorcerer's Apprentice & Bizet L'Arlésienne.",
      details: [
        "Foreign-friendly booking: TMSO runs an English online ticket portal (tmso.or.jp/e/).",
        "Incredible bargain at ¥5,000 (~€29) for top-tier S seats!"
      ],
      links: [
        { label: "TMSO English Tickets", url: "https://www.tmso.or.jp/e/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "cls-suntory-finale",
      category: "classical",
      region: "Tokyo",
      subtag: "Historic Finale",
      dateAnchor: "Sun Feb 28, 16:00",
      title: "Suntory Hall 40th Anniversary Finale (Last Concert Before Closure)",
      subtitle: "Suntory Hall Main Hall · Akasaka (Closes Mar 1 – Aug 31, 2027)",
      img: "assets/suntory-hall.jpg",
      costEur2: 90,
      costLabel: "€44–€90 for 2 (S-seats €90)",
      localPrice: "¥3,800–¥7,800/pp",
      summary: "Your ONLY chance to experience Tokyo's legendary vineyard hall before its 6-month renovation shutdown begins the very next morning! Chamber & Opera Academy festival orchestra gala.",
      details: [
        "If landing in Tokyo on Sat Feb 27 (Route B), this Sunday 16:00 matinee is an extraordinary jet-lag-friendly welcome."
      ],
      links: [
        { label: "Suntory Hall", url: "https://www.suntory.com/culture-sports/suntoryhall/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "cls-prokofiev-double",
      category: "classical",
      region: "Tokyo",
      subtag: "PROKOFIEV · 2 Options",
      dateAnchor: "Sun Mar 7, 14:00 OR Thu Mar 11, 19:00",
      title: "Tokyo Prokofiev Nights (TPO All-Prokofiev / YNSO × HIMARI)",
      subtitle: "Tokyo Opera City (Mar 7) & Tokyo Metropolitan Theatre (Mar 11)",
      img: "assets/muza-kawasaki.jpg",
      costEur2: 66,
      costLabel: "€33–€102 for 2",
      localPrice: "¥3,100–¥8,800/pp",
      summary: "Two fierce 20th-century Russian showcases: Sun Mar 7 Tokyo Phil (Sinfonia Concertante + Romeo & Juliet at acoustically stellar Opera City) OR Thu Mar 11 YNSO × prodigy HIMARI (Prokofiev VC2 + Scythian Suite + Khachaturian Spartacus — very scarce).",
      details: [
        "Note: Sun Mar 7 14:00 overlaps with YNSO Mahler 1 (so do Mahler 1 on Sat Mar 6 and TPO Prokofiev on Sun Mar 7!).",
        "Thu Mar 11 HIMARI is mostly sold out on playguides — check YNSO returns or concierge."
      ],
      links: [
        { label: "Tokyo Phil (EN)", url: "https://www.tpo.or.jp/en/" },
        { label: "YNSO Concerts", url: "https://yomikyo.or.jp/concert/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "cls-nagoya-firebird",
      category: "classical",
      region: "Lake Biwa & Nagoya",
      subtag: "STRAVINSKY · Nagoya",
      dateAnchor: "Fri Mar 12, 18:45 & Sat Mar 13, 16:00",
      title: "Nagoya Philharmonic — Stravinsky 'The Firebird' & Hindemith",
      subtitle: "Adrien Perruchon · Aichi Prefectural Arts Theater",
      img: "assets/aichi-arts.jpg",
      costEur2: 80,
      costLabel: "€46–€80 for 2 (S-seats €80)",
      localPrice: "¥4,000–¥7,000/pp",
      summary: "Brilliant excuse for a Nagoya overnight! Stravinsky's The Firebird + Hindemith's Der Schwanendreher viola concerto + world premiere by Noel Hiyamizu.",
      details: [
        "Note: Also Fri Mar 5 (18:45) Nagoya Phil plays Mendelssohn Italian & Scottish symphonies.",
        "Also in Kansai: Kansai Phil plays Brahms German Requiem in Osaka on Fri Mar 12 (19:00, €38–€76 for 2) and Osaka Phil plays Beethoven Emperor + Brahms 4 on Wed Mar 3."
      ],
      links: [
        { label: "Nagoya Phil (EN)", url: "https://www.nagoya-phil.or.jp/en/" },
        { label: "Kansai Phil", url: "https://kansaiphil.jp/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "cls-bach-passion",
      category: "classical",
      region: "Tokyo",
      subtag: "Touring Legend",
      dateAnchor: "Mon Mar 8 – Tue Mar 9 (Tokyo) · Sat Mar 13 (Seoul)",
      title: "Gewandhausorchester Leipzig & Thomanerchor — St. Matthew Passion",
      subtitle: "300th Anniversary Asia Tour (Also René Jacobs St. John Passion Mon Mar 8!)",
      img: "assets/osaka-symphony.jpg",
      costEur2: 266,
      costLabel: "€174–€312 for 2",
      localPrice: "¥15k–¥27k / ₩80k–₩260k",
      summary: "Once-in-a-lifetime historic event: Bach's own Leipzig orchestra & choir performing the St. Matthew Passion 300 years after its 1727 premiere! Plus René Jacobs & B'Rock Orchestra perform St. John Passion at Opera City on Mar 8.",
      details: [
        "Tokyo: Mon Mar 8 (15:00) & Tue Mar 9 (17:00) at Tokyo Metropolitan Theatre. Japanese surtitles.",
        "Seoul: Sat Mar 13 (17:00) at Seoul Arts Center (~3 hrs).",
        "Also Fri Mar 12–Sat Mar 13 in Tokyo: Japan Phil / Pietari Inkinen & Alexander Melnikov — Beethoven Emperor + R. Strauss Ein Heldenleben (€70–€116 for 2)."
      ],
      links: [
        { label: "Japan Arts (EN)", url: "https://www.japanarts.co.jp/en/" },
        { label: "Opera City (EN)", url: "https://www.operacity.jp/en/concert/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "cls-kabukiza",
      category: "classical",
      region: "Tokyo",
      subtag: "KABUKI · English G-marc Tablet",
      dateAnchor: "Daily Fri Mar 5 – Sat Mar 13 (Zero Dark Days!)",
      title: "Kabukiza Theatre (Ginza) — March Grand Kabuki + English Captions",
      subtitle: "Single-Act Ticket (1 hr) OR Full Matinee/Evening · G-marc Synced Subtitles",
      img: "assets/kabukiza.jpg",
      costEur2: 56,
      costLabel: "Single-Act ~€30–€58 for 2 · Full Show €110–€230",
      localPrice: "¥1.5k–¥4k + ¥1,000 G-marc (cash)",
      summary: "Your ONLY classical Kabuki venue in this window (Minamiza Kyoto is staging a Naruto show; National Theatre is demolished). No overhead supertitles, BUT the G-marc handheld tablet gives exact live word-for-word English dialogue & shamisen captions!",
      details: [
        "Honest check: Feb Kabuki closes Feb 26; March Grand Kabuki runs Mar 5–22 with zero dark days during your stay.",
        "Single-Act Tickets (Hitomakumi-seki, 45–90 min): Ideal first taste! Book online via Shochiku English e-tix at 12:00 noon JST the day BEFORE (~€9–€23/pp).",
        "G-marc English Captioning Tablet: ¥1,000 (Single-Act) or ¥1,500 (Full Show) — RENTED CASH ONLY at lobby counter (no deposit)."
      ],
      links: [
        { label: "Kabuki Web (EN)", url: "https://www.kabukiweb.net/" },
        { label: "Kabukiza Guide", url: "https://www.kabukiweb.net/theatres/kabukiza/" }
      ],
      defaultStatus: "undecided"
    },

    // ======================== DINING, JAZZ & NIGHTLIFE ========================
    {
      id: "din-kikunoi",
      category: "dining",
      region: "Kyoto",
      subtag: "3★ Michelin Kaiseki",
      title: "Kikunoi Honten (Higashiyama)",
      subtitle: "Chef Yoshihiro Murata · Private Tatami Garden Rooms · Recommended 3★ Pick",
      img: "assets/kikunoi-kaiseki.jpg",
      costEur2: 505,
      costLabel: "€505–€840 for 2 (entry–mid incl. fee)",
      localPrice: "¥37,950–¥63,250/pp + fee",
      summary: "Warm, poetic 3★ Kyoto kaiseki celebrating the late-Feb/early-Mar Kisaragi→Yayoi shift (hidden plum blossoms, Hinamatsuri clams, first bamboo shoots). Better value & easier Higashiyama location than Kitcho.",
      details: [
        "My Concierge vs. TableAll: On the ¥37,950 entry tier, My Concierge (~15% = ~€33/pp, gentle 3-day cancellation) beats TableAll (flat ¥8,000 = €46/pp, strict 14-day cancellation). Try Pocket Concierge too!",
        "Dress code: Smart casual, NO strong perfume, mandatory clean socks for tatami.",
        "URGENT: Submit booking request immediately — 2-month window is open now!"
      ],
      urgency: "Book ASAP",
      links: [
        { label: "Kikunoi English", url: "https://kikunoi.jp/english/" },
        { label: "My Concierge Japan", url: "https://myconciergejapan.com/" },
        { label: "TableAll", url: "https://www.tableall.com/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "din-kitcho",
      category: "dining",
      region: "Kyoto",
      subtag: "3★ Michelin · Ultra-Splurge",
      title: "Kyoto Kitcho Arashiyama (Lunch)",
      subtitle: "Chef Kunio Tokuoka · Palatial Oi River Pavilions · Direct TableCheck",
      img: "assets/kyoto-kaiseki.jpg",
      costEur2: 610,
      costLabel: "Lunch from €610 for 2 · Dinner €765+",
      localPrice: "¥52,800+ Lunch / ¥66,000+ Dinner/pp",
      summary: "The absolute apex of ceremonial cha-kaiseki served on museum-grade antiques overlooking Arashiyama's river & mountains. Go for LUNCH to enjoy the view — and book directly via TableCheck with 0% proxy markup.",
      details: [
        "Closed Wednesdays. Must reserve at least 7 days ahead before noon JST.",
        "Pair seamlessly with an early morning Arashiyama Bamboo Grove & Tenryu-ji stroll (steps away!).",
        "Typically pick EITHER Kikunoi Honten OR Kyoto Kitcho for your 1 mega-splurge Kyoto meal."
      ],
      urgency: "Book ASAP",
      links: [
        { label: "Kyoto Kitcho Official", url: "https://kyoto-kitcho.com/restaurant/arashiyama" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "din-pit-inn",
      category: "dining",
      region: "Tokyo",
      subtag: "Iconic Live Jazz",
      title: "Shinjuku Pit Inn & Body & Soul (Shibuya)",
      subtitle: "Tokyo's Two Hallowed Live Japanese Jazz Shrines",
      img: "assets/omoide-yokocho.jpg",
      costEur2: 65,
      costLabel: "€40–€75 for 2 (Pit Inn €35–€58 · Body & Soul €60–€75)",
      localPrice: "¥3,000–¥5,500/pp + drinks",
      summary: "Shinjuku Pit Inn (est. 1965) is pure, unpretentious Japanese jazz genius (matinees from €8/pp!). Body & Soul in Shibuya offers a warm, custom-acoustic subterranean room where one cover covers BOTH sets.",
      details: [
        "Want plush NYC-style supper club with global headliners instead? Add Blue Note Tokyo (Aoyama, €80–€175 for 2 + food/drinks, strict booking) or Cotton Club Tokyo.",
        "Want raw local jam sessions? Jazz Spot Intro (Takadanobaba, €24–€40 for 2)."
      ],
      links: [
        { label: "Shinjuku Pit Inn", url: "http://pit-inn.com/" },
        { label: "Body & Soul", url: "https://www.bodyandsoul.co.jp/" },
        { label: "Blue Note Tokyo", url: "https://www.bluenote.co.jp/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "din-jazz-kissa",
      category: "dining",
      region: "Tokyo",
      subtag: "Vinyl Jazz Kissa",
      title: "Jazz Kissa Eagle (Yotsuya) & Bar Martha (Ebisu)",
      subtitle: "Authentic Analog Listening Sanctuary (Note: Shinjuku Dug Permanently Closed!)",
      img: "assets/ochanomizu.jpg",
      costEur2: 28,
      costLabel: "€12–€50 for 2 (Eagle ~€16 · Bar Martha ~€45)",
      localPrice: "¥800–¥4,000/pp (cash at Eagle)",
      summary: "Essential Japanese cultural ritual: towering vintage JBL speakers spinning pristine vinyl in wood-paneled rooms. Eagle (est. 1967, silent daytime / cozy bar evening, cash only) or Bar Martha (Ebisu, whisky + whisper-quiet late-night audiophile heaven).",
      details: [
        "Trip-saver update: Legendary Shinjuku Dug has permanently closed — go to Eagle (Yotsuya), Jazz Kissa Eigakan (Hakusan), or Bar Martha instead.",
        "Etiquette: Strictly no photos and whisper-quiet voices during listening hours."
      ],
      links: [
        { label: "Jazz Kissa Eagle", url: "https://www.jazz-eagle.com/" },
        { label: "Bar Martha", url: "http://www.martha-records.com/martha/index.html" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "din-kyoto-jazz",
      category: "dining",
      region: "Kyoto",
      subtag: "Kyoto Jazz & Kissa",
      title: "Hello Dolly (Pontocho) · Le Club Jazz · Lush Life",
      subtitle: "Lantern-Lit River Alley Jazz Bar + Smoke-Free Live Club + 1960s Vinyl Kissa",
      img: "assets/pontocho.jpg",
      costEur2: 45,
      costLabel: "€15–€55 for 2",
      localPrice: "¥900–¥3,000/pp + drinks",
      summary: "Hello Dolly hides 1950s red-velvet charm right on Pontocho Alley (vinyl weekdays, live jazz Fri/Sat!). Pair with smoke-free Le Club Jazz (Sanjo) or daytime vinyl sanctuary Jazz Cafe Lush Life.",
      details: [
        "Hello Dolly: Daily 17:30–00:30; Fri/Sat live sets at 20:00, 21:30, 23:00 (~€18–€28/pp total).",
        "Live Spot Rag (Kiyamachi) is another strong option for touring jazz/fusion acts."
      ],
      links: [
        { label: "Le Club Jazz", url: "http://web.kyoto-inet.or.jp/people/ktsin/" },
        { label: "Live Spot Rag", url: "https://www.ragnet.co.jp/livespot/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "din-tokyo-local",
      category: "dining",
      region: "Tokyo",
      subtag: "Standout Non-Splurge",
      title: "Tokyo Local Food Set: Manten Sushi · Toritama · Sasagin · Aoki · Ramen",
      subtitle: "High-Craft Tokyo Eating Without 3★ Prices (€15–€102 for 2)",
      img: "assets/nigiri.jpg",
      costEur2: 102,
      costLabel: "Manten Omakase €102 for 2 · Izakaya/Yakitori €60–€85 · Ramen €16",
      localPrice: "¥1,200–¥8,800/pp",
      summary: "Manten Sushi Marunouchi serves ~20-course Edomae omakase (incl. uni!) for a flat ¥8,800 (€51/pp). Round out your Tokyo nights with Toritama binchotan yakitori, Sasagin sake izakaya, Tonkatsu Aoki Ginza, and Konjiki Hototogisu clam-truffle ramen.",
      details: [
        "Manten Sushi (Marunouchi): Reserve ahead via TableCheck (~€102 for 2 flat).",
        "Toritama (Shirokane): Artisanal charcoal yakitori rare cuts (~€26–€43/pp). Reserve via Pocket Concierge/Tabelog.",
        "Uoshin Nogizaka (lively seafood izakaya near Roppongi/Aoyama) or Sasagin (Yoyogi-Uehara, refined sake izakaya).",
        "Walk-in lunches: Tonkatsu Aoki (Ginza, €15/pp) & Konjiki Hototogisu / Fuunji tsukemen (€8/pp)."
      ],
      links: [
        { label: "Manten Sushi", url: "https://www.mantensushi.com/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "din-kyoto-local",
      category: "dining",
      region: "Kyoto",
      subtag: "Standout Non-Splurge",
      title: "Kyoto Local Food Set: Mishima-tei Lunch · Hiro Wagyu · Manzara · Nishiki",
      subtitle: "1873 Sukiyaki Lunch Hack · Pontocho Wagyu · Machiya Obanzai · Dashi Ramen",
      img: "assets/nishiki.jpg",
      costEur2: 114,
      costLabel: "Mishima-tei Lunch €114 for 2 · Hiro/Manzara €65–€110 · Ramen €20",
      localPrice: "¥1,400–¥9,922/pp",
      summary: "Beat dinner prices with Mishima-tei Honten's historic 1873 tableside Kyoto Wagyu sukiyaki lunch (€57/pp vs €120+ dinner!). Plus Yakiniku Hiro Pontocho Annex, Manzara machiya obanzai, Kyogoku Kaneyo eel omelet, Nishiki Market graze & Menya Inoichi ramen.",
      details: [
        "Mishima-tei Honten (Teramachi, steps from Nishiki): Book lunch ahead!",
        "Yakiniku Hiro Pontocho Annex: Butcher-owned Kuroge Wagyu in a century-old townhouse (~€35–€64/pp).",
        "Menya Inoichi (Bib Gourmand shaved-katsuobushi dashi ramen, on-site digital queue) & Kyoto Gogyo burnt miso ramen."
      ],
      links: [
        { label: "Mishima-tei", url: "https://kyoto-mishimatei.com/" },
        { label: "Yakiniku Hiro", url: "https://yakiniku-hiro.com/" },
        { label: "Manzara Honten", url: "https://manzara.co.jp/" }
      ],
      defaultStatus: "undecided"
    },

    // ======================== SENGOKU HISTORY & KAMAKURA ========================
    {
      id: "his-azuchi",
      category: "history",
      region: "Lake Biwa & Nagoya",
      subtag: "S-TIER · Oda Nobunaga",
      title: "Azuchi Castle Ruins & Nobunaga no Yakata (Lake Biwa)",
      subtitle: "Nobunaga's Revolutionary Straight Staircase + 1:1 Gilded 5th/6th Floor Replica",
      img: "assets/azuchi-ruins.jpg",
      costEur2: 22,
      costLabel: "€15–€25 for 2 (entries + bike rental)",
      localPrice: "Ruins ¥700 + Yakata ¥610/pp",
      summary: "Absolute pilgrimage for a Nobunaga devotee: climb his grand ceremonial stone Otemichi up Mt. Azuchi to the empty Tenshudai overlooking Lake Biwa's winter marshes, then cycle 10 min to Nobunaga no Yakata to stand inside the jaw-dropping full-scale gilded Expo '92 keep replica!",
      details: [
        "Access: JR Kyoto → JR Azuchi (~45m, ¥770). Rent bikes right outside JR Azuchi Station (~¥500–¥1,000) or 5-min taxi.",
        "Hike: Moderate steep stone steps (60–90 min; wear grippy shoes, winter bare trees give better lake views!).",
        "CLOSURE ALERT: Ruins open daily, but Nobunaga no Yakata & Archaeological Museum are CLOSED MONDAYS (Mar 1 & Mar 8)."
      ],
      links: [
        { label: "Nobunaga no Yakata", url: "http://bungei.or.jp/" },
        { label: "Azuchi Arch. Museum", url: "https://azuchi-museum.or.jp/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "his-hikone",
      category: "history",
      region: "Lake Biwa & Nagoya",
      subtag: "S-TIER · Original Keep & Ii Clan",
      title: "Hikone Castle, Genkyuen Garden & Ii 'Red Devils' Museum",
      subtitle: "1 of 12 Surviving Original Wooden Keeps · 15 Min North of Azuchi on Lake Biwa",
      img: "assets/hikone-castle.jpg",
      costEur2: 18,
      costLabel: "€18 for 2 (All-in-One Combo)",
      localPrice: "¥1,500/pp combo",
      summary: "Pairs effortlessly with Azuchi into Japan's #1 Sengoku-to-Edo day trip! Climb steep original wooden ladders inside a National Treasure keep built for Tokugawa's famed 'Red Devils' Ii clan, see genuine red-lacquered samurai armor, and stroll lakeside Genkyuen Garden (wife will love it too!).",
      details: [
        "Access: 15 min from JR Azuchi, or 48 min direct JR Special Rapid from Kyoto (15-min walk from station).",
        "Open daily 8:30–17:00 year-round."
      ],
      links: [
        { label: "Hikone Castle Official", url: "https://hikonecastle.com/" },
        { label: "Hikone Castle Museum", url: "https://hikone-castle-museum.jp/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "his-sekigahara",
      category: "history",
      region: "Lake Biwa & Nagoya",
      subtag: "S-TIER · 1600 Decisive Battle",
      title: "Sekigahara Battlefield & 2020 Memorial Museum (Gifu)",
      subtitle: "360° Ground-Vision Tactical Map · 4D Battle Theater · Sasao-yama Valley",
      img: "assets/sekigahara-museum.jpg",
      costEur2: 18,
      costLabel: "€6–€24 for 2 (+ optional e-bike/guide)",
      localPrice: "Museum ¥500/pp · Group guide ¥1,000",
      summary: "Japan's finest modern military museum transforms the 1600 valley where 160,000 samurai clashed into a living 3D wargame. Do the 4D theater & 5F battlefield observatory first, then walk/e-bike Ieyasu's Final Encampment, Kessenchi & Ishida Mitsunari's Sasao-yama camp.",
      details: [
        "Access: 15m from Maibara Shinkansen, 35m from Nagoya, 55m from Kyoto; 10-min flat walk from JR Sekigahara Stn.",
        "CLOSURE & BOOKING: CLOSED MONDAYS. Reserve 1F Ground Vision / 4D Theater online ahead!",
        "Winter note: Late Feb snow can pause e-bike rentals; skip steep muddy Mt. Matsuo hike if wet. Local volunteer guides cost only ¥1,000/group!"
      ],
      links: [
        { label: "Sekigahara Museum", url: "https://sekigahara.pref.gifu.lg.jp/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "his-nagoya",
      category: "history",
      region: "Lake Biwa & Nagoya",
      subtag: "A-TIER · Tokugawa & Nobunaga",
      title: "Nagoya Sengoku Trio: Honmaru Palace · Tokugawa Art Museum · Atsuta Jingu",
      subtitle: "Gold-Leaf Shogun Palace + Ieyasu's Real Heirlooms + Nobunaga's 1560 Victory Wall",
      img: "assets/nagoya-honmaru.jpg",
      costEur2: 40,
      costLabel: "€40 for 2 (all 3 sites)",
      localPrice: "Castle ¥1k + Tokugawa ¥2k + Kusanagi ¥500/pp",
      summary: "Even with Nagoya's concrete tenshu closed, the reconstructed cypress-and-gold Honmaru Palace is dazzling (photos allowed!), Tokugawa Art Museum displays Ieyasu's real armor & swords, and forest-shrouded Atsuta Jingu houses Nobunaga's 1560 Okehazama gratitude wall + Sword Museum.",
      details: [
        "2027 Skip Alerts: SKIP Gifu Castle (keep closed May 2026–Oct 2027!) and SKIP Okehazama Battlefield (suburban houses/markers).",
        "Tokugawa Art Museum is CLOSED MONDAYS; Kusanagi Sword Museum closes final Wed/Thu of month.",
        "Makes an awesome 1-night transit stop OR brisk day trip from Kyoto (34 min Nozomi!)."
      ],
      links: [
        { label: "Nagoya Castle (EN)", url: "https://www.nagoyajo.city.nagoya.jp/en/" },
        { label: "Tokugawa Art Museum", url: "https://www.tokugawa-art-museum.jp/" },
        { label: "Atsuta Jingu", url: "https://www.atsutajingu.or.jp/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "his-nijo-honnoji",
      category: "history",
      region: "Kyoto",
      subtag: "S-TIER · Tokugawa Rise & Fall",
      title: "Nijo Castle, Honno-ji Temple & Ryozen Bakumatsu Museum",
      subtitle: "Nightingale Floors (1603→1867) + Nobunaga's Cenotaph + Sakamoto Ryoma",
      img: "assets/nijo-castle.jpg",
      costEur2: 35,
      costLabel: "€15–€35 for 2 (Nijo €15 + Honno-ji €8 + Ryozen €12)",
      localPrice: "Nijo ¥1,300 · Honno-ji ¥700 · Ryozen ¥1,000/pp",
      summary: "Nijo Castle is an absolute top-3 trip highlight: walk squeaking nightingale floors into the exact hall where Tokugawa Yoshinobu ended the shogunate in 1867. Swing 30 min into downtown Honno-ji for Nobunaga's mausoleum, and add Ryozen Museum for Bakumatsu/Shinsengumi fans!",
      details: [
        "Optional newly reopened Nijo Honmaru Palace (+¥1,000/pp via online reservation).",
        "2027 Alert: Daitoku-ji Soken-in is CLOSED until late Mar 2027; skip the urban 1582 street-marker plaque.",
        "Ryozen Museum is CLOSED MONDAYS (right beside Sakamoto Ryoma's hillside grave in Higashiyama)."
      ],
      links: [
        { label: "Nijo Castle (EN)", url: "https://nijo-jocastle.city.kyoto.lg.jp/?lang=en" },
        { label: "Honno-ji", url: "https://www.kyoto-honnouji.jp/" },
        { label: "Ryozen Museum", url: "https://www.ryozen-museum.or.jp/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "his-edo-tokyo",
      category: "history",
      region: "Tokyo",
      subtag: "S-TIER · REOPENED 2026!",
      title: "Edo-Tokyo Museum · Tokyo National Museum · Edo Castle Ruins",
      subtitle: "Freshly Reopened City History Masterpiece + Samurai Armor + Showa-kan",
      img: "assets/edo-tokyo-museum.jpg",
      costEur2: 26,
      costLabel: "€21–€26 for 2 (Edo-Tokyo €9 + TNM €12 + Showa-kan €5)",
      localPrice: "Edo-Tokyo ¥800 · TNM ¥1,000 · East Gardens Free",
      summary: "Huge 2027 win: Edo-Tokyo Museum officially REOPENED March 31, 2026 (full-scale Nihonbashi bridge & 1/200 Edo Castle models!). Pair with TNM Honkan's breathtaking samurai armor/katana rooms (open until 20:00 Fri/Sat!), Imperial Palace Tenshudai ruins, and Showa-kan for WWII civilian Tokyo.",
      details: [
        "Closures: Edo-Tokyo Museum, TNM, and Showa-kan are CLOSED MONDAYS. Imperial Palace East Gardens is CLOSED MONDAYS & FRIDAYS.",
        "Yushukan War Museum (5m from Showa-kan, ¥1,000) holds rare WWII/samurai artifacts but carries a known nationalist framing — best balanced with Showa-kan."
      ],
      links: [
        { label: "Edo-Tokyo Museum", url: "https://www.edo-tokyo-museum.or.jp/en/" },
        { label: "Tokyo National Museum", url: "https://www.tnm.jp/" },
        { label: "Showa-kan", url: "https://www.showakan.go.jp/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "his-kamakura",
      category: "history",
      region: "Kamakura & Fuji",
      subtag: "S-TIER · Wife's Request + 1st Shogunate",
      title: "Kamakura & Enoshima Day Trip (First Shogunate + Fuji Sunset)",
      subtitle: "Minamoto no Yoritomo's Shogunate · Hojo Zen Temples · Great Buddha · Plum Blossoms",
      img: "assets/kamakura-buddha.jpg",
      costEur2: 42,
      costLabel: "€35–€48 for 2 (temples + matcha + Enoshima)",
      localPrice: "JR ~¥1,040 + temples ¥300–¥500",
      summary: "The ultimate couple's day trip (55 min from Tokyo): Kita-Kamakura's Hojo-regent Zen halls (Engaku-ji & Kencho-ji), Yoritomo's Tsurugaoka Hachimangu, Hokokuji bamboo matcha, 1252 Great Buddha, Hase-dera plum blossoms & ocean terrace — finishing on Enoshima for Mt. Fuji silhouetted over Sagami Bay at sunset!",
      details: [
        "Smart flow: JR Yokosuka to Kita-Kamakura (8:30 Engaku-ji → Kencho-ji → Tsurugaoka → Komachi-dori lunch) → Enoden tram to Hase (Great Buddha + Hase-dera) → Enoden to Enoshima sunset!",
        "Note: Kencho-ji is cash only (¥500); Hokokuji last matcha order is 15:30.",
        "Bonus nearby: Miura Kaigan Kawazu-zakura Festival runs through Wed Mar 3!"
      ],
      links: [
        { label: "Tsurugaoka Hachimangu", url: "https://www.hachimangu.or.jp/" },
        { label: "Hase-dera", url: "https://www.hasedera.jp/" },
        { label: "Enoshima Sea Candle", url: "https://enoshima-seacandle.com/en/" }
      ],
      defaultStatus: "undecided"
    },

    // ======================== VINYL LPs & FROMSOFTWARE ========================
    {
      id: "vin-ochanomizu",
      category: "vinyl",
      region: "Tokyo",
      subtag: "Classical & Jazz Vinyl Mecca",
      title: "Ochanomizu & Jinbocho Vinyl Walk: Disk Union Classical/Jazz · CLASSICUS · Eterna",
      subtitle: "4 World-Class Classical & Jazz LP Vaults Within a 10-Minute Walk!",
      img: "assets/ochanomizu.jpg",
      costEur2: 120,
      costLabel: "Optional LP Budget ~€60–€200 (LPs €9–€45+ ea)",
      localPrice: "NM Classical ¥1.5k–¥4k · Jazz ¥3.5k–¥12k",
      summary: "Tailor-made paradise for your taste: Disk Union Ochanomizu Classical Hall + Disk Union Jazz TOKYO (50,000+ jazz items, Three Blind Mice/Blue Note obi pressings) + CLASSICUS (1950s/60s Decca SXL/EMI ASD) + Eterna Trading (Melodiya/Supraphon Russian pressings — Shostakovich/Mahler goldmine!).",
      details: [
        "Closures: CLASSICUS closed Sun & Mon; Eterna Trading closed Sun; Disk Union open daily 12:00–20:00 (11:00 wknds).",
        "Packing hack: Buy Disk Union's ¥200 heavy LP mailers & ¥2,000 canvas LP tote; carry vinyl in cabin luggage (never soft checked bags!).",
        "Nov 2026 Tax-Free rule: ≥¥5,500 same shop/day; bring passport, refund claimed at airport before baggage drop."
      ],
      links: [
        { label: "Disk Union Shops", url: "https://diskunion.net/st/shop/" },
        { label: "CLASSICUS", url: "https://classicus.jp/" },
        { label: "Eterna Trading", url: "https://www.eterna-trading.jp/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "vin-shibuya-shinjuku",
      category: "vinyl",
      region: "Tokyo",
      subtag: "Shibuya & Shinjuku Crates",
      title: "Shibuya Vinyl District (Tower Vinyl · HMV · Face Records) & Shinjuku Disk Union",
      subtitle: "Udagawacho Classics + Shinjuku Jazz/Classical/Rock + Game OST Vault",
      img: "assets/tower-records.jpg",
      costEur2: 90,
      costLabel: "Optional LP Budget ~€50–€150",
      localPrice: "New LPs ¥4k–¥6.5k · Used ¥1.5k–¥15k",
      summary: "Shibuya pairs effortlessly with TORCH TORCH (2–5 min walk!): Tower Vinyl 6F (70,000+ LPs + listening decks), HMV Record Shop Udagawacho, Face Records (Miyashita Park & original), and RECOfan. In Shinjuku, hit Disk Union Jazz, Classical, Rock, AND the Game Music Store for FromSoft OST vinyls!",
      details: [
        "Disk Union Shinjuku Anime/Game Music (1F, 3-31-4 Shinjuku) is Tokyo's single best hunting ground for Elden Ring / Bloodborne / Dark Souls vinyl & CD soundtracks!",
        "Indie bonus: Flash Disc Ranch & Jet Set in Shimokitazawa if you visit that neighborhood."
      ],
      links: [
        { label: "Tower Vinyl Shibuya", url: "https://tower.jp/site/vinyl" },
        { label: "Face Records", url: "https://www.facerecords.com/" },
        { label: "HMV Shibuya", url: "https://www.hmv.co.jp/recordshop/news/shibuya/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "vin-kyoto",
      category: "vinyl",
      region: "Kyoto",
      subtag: "Kyoto Walkable Crate Loop",
      title: "Kyoto Vinyl Trail: La Voce (Classical) · Joe's Garage · 100000t · Jet Set",
      subtitle: "Compact Nakagyo-ku Afternoon Loop Steps from Kawaramachi",
      img: "assets/shimokitazawa.jpg",
      costEur2: 60,
      costLabel: "Optional LP Budget ~€30–€90",
      localPrice: "¥1,500–¥8,000/LP",
      summary: "Don't miss La Voce Kyoto — Kyoto's dedicated audiophile classical LP specialist (cross-listed with Disk Union!). Then hit Joe's Garage (open until 22:00!), 100000t alonetoco + WORKSHOP Records (2F/3F same building), Jet Set Kyoto, and incense-scented Meditations.",
      details: [
        "Closures: La Voce & ART ROCK NO.1 closed Wed; WORKSHOP closed Thu; Meditations closed Tue.",
        "Bonus nearby: Mandarake Kyoto (Takashimaya T8 4F) & Maruzen Kyoto BAL bookstore are a 5-min walk away."
      ],
      links: [
        { label: "La Voce Kyoto", url: "https://lavocekyoto.jp/" },
        { label: "Jet Set Kyoto", url: "https://www.jetsetrecords.net/" },
        { label: "Meditations", url: "https://www.meditations.jp/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "vin-torch-prime1",
      category: "vinyl",
      region: "Tokyo",
      subtag: "FromSoftware Flagships",
      title: "TORCH TORCH (Shibuya PARCO 5F) & Prime 1 Studio (Yurakucho Marui 7F)",
      subtitle: "Official FromSoft Silver 925 Rings + Museum-Scale Bloodborne/Elden Ring Statues",
      img: "assets/shibuya-parco.jpg",
      costEur2: 140,
      costLabel: "Free to browse · Rings €115–€200 · Tees €31–€38",
      localPrice: "Silver rings ¥20k–¥35k · Tees ¥5.5k–¥6.6k",
      summary: "THE #1 FromSoftware pilgrimage with zero generic anime fluff. TORCH TORCH (exact floor: Shibuya PARCO 5F!) crafts official Dark Souls, Bloodborne & Elden Ring lore-accurate silver rings & heavyweight tees. Prime 1 Studio's relocated Yurakucho gallery displays giant 1/4 polystone Bloodborne/Demon's Souls statues!",
      details: [
        "2026 Relocation Alert: Prime 1 Studio's old Shinjuku Marui Annex 7F gallery permanently closed July 2026 — go to Yurakucho Marui 7F (1 min from JR Yurakucho / Ginza) instead!",
        "Shibuya PARCO 5F sits right above/below great design stores and 3 min from HMV & Face Records."
      ],
      links: [
        { label: "TORCH TORCH", url: "https://torchtorch.jp/" },
        { label: "Prime 1 Studio", url: "https://www.prime1studio.com/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "vin-fromsoft-akiba",
      category: "vinyl",
      region: "Tokyo",
      subtag: "Surgical Route · Zero Anime Fluff",
      title: "FromSoftware Surgical Hunt: AmiAmi · Kotobukiya · Mandarake · Shosen Books",
      subtitle: "Exact Floors for Gecco/Figma/S.H.Figuarts, Armored Core Kits & Design Works Artbooks",
      img: "assets/mandarake.jpg",
      costEur2: 100,
      costLabel: "Optional Collectibles ~€25–€150 (Artbooks €18–€27 · Figures €50–€95)",
      localPrice: "Artbooks ¥3.5k–¥4.8k · AC Kits ¥6.5k–¥13k",
      summary: "Skip the idol/otaku chaos with surgical floor targets: AmiAmi Figure Tower & Radio Kaikan 4F + Astop rental cubes (Figma Bloodborne/Sekiro, S.H.Figuarts Malenia, rare Gecco statues), Kotobukiya 2F (Armored Core kits), Shosen Book Tower 3F/8F (Elden Ring Art Books I–III), and Mandarake Complex 3F/6F/8F only.",
      details: [
        "Mandarake Complex Akihabara: Hit ONLY 3F (Design Works artbooks), 6F (games/OSTs), 8F (high-end graded figures). Skip 2F/4F/5F.",
        "Optional Nakano Broadway (5m from Shinjuku): Hit ONLY 2F Galaxy (retro King's Field/Armored Core/Collector's Eds), 3F–4F Artbooks, and 4F Special 4.",
        "Check collabocafe.com in late Jan 2027 in case a Nightreign / FromSoft pop-up drops!"
      ],
      links: [
        { label: "AmiAmi", url: "https://www.amiami.jp/" },
        { label: "Kotobukiya", url: "https://www.kotobukiya.co.jp/" },
        { label: "Shosen Book Tower", url: "https://www.shosen.co.jp/tower/" }
      ],
      defaultStatus: "undecided"
    },

    // ======================== NATURE, BLOSSOMS & FUJI ========================
    {
      id: "nat-nara-omizutori",
      category: "nature",
      region: "Kyoto",
      subtag: "UNMISSABLE · Mar 1–14 Nightly!",
      dateAnchor: "Every Evening Mar 1–13 at 19:00 (Climax Mar 12 at 19:30)",
      title: "Nara Bowing Deer + Tōdai-ji + Omizutori Giant Fire Torches",
      subtitle: "35 Min from Kyoto · Wild Deer Right Outside Kintetsu-Nara Stn + 1,270-Year Fire Ritual",
      img: "assets/omizutori.jpg",
      costEur2: 26,
      costLabel: "€20–€30 for 2 (Tōdai-ji + deer crackers; Omizutori FREE!)",
      localPrice: "Tōdai-ji ¥800 · Kasuga ¥700 · Omizutori Free",
      summary: "Yes — wild bowing deer genuinely roam 5 minutes from Kintetsu-Nara Station! Pair daytime Nara Park, colossal wooden Tōdai-ji Great Buddha & lantern-lined Kasuga Taisha with the breathtaking FREE nightly Omizutori fire ritual (Mar 1–14) where monks swing blazing 7m pine torches off Nigatsu-dō's balcony!",
      details: [
        "Take Kintetsu Railway (NOT JR) — Kintetsu-Nara drops you 5 min from the deer (35m Ltd Exp ¥1,280 or 45m Exp ¥760).",
        "Omizutori Otaimatsu runs at 19:00 (~20m) on Mar 1–11 & 13, and 19:30 (~45m extra-giant torches) on Fri Mar 12. Arrive 40m early, dress warmly!",
        "Add historic Uji (Byōdō-in Phoenix Hall + stone-ground matcha) on the way south if starting early."
      ],
      links: [
        { label: "Tōdai-ji Official", url: "https://www.todaiji.or.jp/en/" },
        { label: "Kasuga Taisha", url: "https://www.kasugataisha.or.jp/en/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "nat-early-sakura",
      category: "nature",
      region: "Kamakura & Fuji",
      subtag: "Early Deep-Pink Sakura",
      dateAnchor: "Kawazu to Sun Mar 7 · Miura to Wed Mar 3 · Yodo Kyoto Early Mar",
      title: "Early Sakura Hunt: Kawazu-zakura (Izu / Miura / Tokyo / Yodo Kyoto)",
      subtitle: "Main Sakura Blooms Late March — Catch Vivid Deep-Pink Early Cherry Blossoms Instead!",
      img: "assets/kawazu-zakura.jpg",
      costEur2: 20,
      costLabel: "City/Miura €0–€22 for 2 · Izu Kawazu Day Trip ~€145 for 2",
      localPrice: "Parks Free · JR Odoriko to Kawazu ¥6,380 OW",
      summary: "Regular Somei Yoshino sakura opens ~Mar 20–26, BUT your dates hit peak Kawazu-zakura! Easy low-effort options: Miura Kaigan Festival (70m from Tokyo, near Kamakura, thru Mar 3!), Tokyo's Kiba Park / Shinjuku Gyoen, and Kyoto's 200-tree Yodo Suiro canal. Big splurge: Kawazu River Izu (8,000 trees + night light-up thru Mar 7).",
      details: [
        "Miura Kaigan (thru Mar 3): 1,000 pink Kawazu-zakura + yellow nanohana + bright red Keikyu trains (~€5.50 each way from Shinagawa).",
        "Kyoto early sakura (Week 2!): Yodo Suiro canal (20m Keihan train) + Chōtoku-ji deep-pink Okame-zakura gate.",
        "Shinjuku Gyoen: Closed Mondays; ¥500 entry."
      ],
      links: [
        { label: "Kawazu Festival", url: "https://kawazuzakura.jp/" },
        { label: "Shinjuku Gyoen", url: "https://www.env.go.jp/garden/shinjukugyoen/english/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "nat-plum-ume",
      category: "nature",
      region: "Kyoto",
      subtag: "ABSOLUTE PEAK · Late Feb–Early Mar",
      title: "Peak Plum Blossoms (Ume): Jōnangū Weeping Plums & Kitano Tenmangū",
      subtitle: "150 Weeping Pink Plums Over Red Camellia Moss + 1,500-Tree Illuminated Grove",
      img: "assets/jonangu-plum.jpg",
      costEur2: 26,
      costLabel: "€26 for 2 (both Kyoto groves, incl. plum tea & sweet!)",
      localPrice: "Jōnangū ¥1,000 · Kitano ¥1,200/pp",
      summary: "Japan's original classical hanami flower is at absolute zenith during your exact trip! Jōnangū Shrine's cascading weeping plum blossoms over moss carpeted in fallen crimson camellias is jaw-dropping. Kitano Tenmangū adds 1,500 fragrant trees, plum tea, and Fri–Sun evening illuminations!",
      details: [
        "Tokyo peak ume options (easy add-ons): Yushima Tenjin Plum Festival (thru Mar 8, Free) & Koishikawa Kōrakuen Garden (¥300).",
        "Lake Biwa bonus (thru ~Mar 10): Nagahama Bonbai Exhibition — 90 ancient 400-year-old plum bonsai inside an 1887 Meiji villa (¥900)."
      ],
      links: [
        { label: "Jōnangū Shrine", url: "https://www.jonangu.com/" },
        { label: "Kitano Tenmangū", url: "https://kitanotenmangu.or.jp/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "nat-fuji-easy",
      category: "nature",
      region: "Tokyo",
      subtag: "65–70%+ Clear Winter Visibility!",
      title: "Mt. Fuji Zero-Detour Views: Tokyo Decks · Kamakura Coast · Shinkansen Seat E",
      subtitle: "Late Feb / Early Mar Has Some of the Clearest Fuji Air All Year",
      img: "assets/inamuragasaki-fuji.jpg",
      costEur2: 39,
      costLabel: "Free (Bunkyo / TMG / Enoshima / Shinkansen) · Shibuya Sky €31–€39 for 2",
      localPrice: "Shibuya Sky ¥2,700–¥3,400/pp",
      summary: "You don't even need a dedicated Fuji day unless you want an onsen! Catch crisp morning/sunset Fuji free from Tokyo's Bunkyo Civic Center (25F) or TMG Building, over the Pacific at Kamakura's Inamuragasaki/Enoshima, and right from the Tokaido Shinkansen (book Seat E ordinary / Seat D Green Car!).",
      details: [
        "Shinkansen trick: Watch right-side windows 40–50 min after leaving Tokyo Station (past Mishima / Shin-Fuji).",
        "Shibuya Sky sunset slots (from 15:00, ¥3,400) sell out weeks ahead — reserve early if wanted!"
      ],
      links: [
        { label: "Shibuya Sky", url: "https://www.shibuya-scramble-square.com/sky/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "nat-hakone",
      category: "nature",
      region: "Kamakura & Fuji",
      subtag: "Optional Onsen / Fuji Loop",
      title: "Hakone Loop (Lake Ashi · Owakudani · Open-Air Museum) vs. Kawaguchiko",
      subtitle: "Best Low-Weather-Risk Fuji + Hot-Spring Detour En Route to Kyoto",
      img: "assets/hakone-ashi.jpg",
      costEur2: 105,
      costLabel: "Day Loop ~€105 for 2 (Freepass + Open-Air Museum)",
      localPrice: "2-Day Hakone Freepass ¥7,100/pp · Museum ¥1,800",
      summary: "Hakone wins over Kawaguchiko for a tight trip: seamless Odawara Shinkansen link to Kyoto, volcanic ropeway, Lake Ashi torii gate, world-class Picasso/Open-Air Museum, and private onsen ryokans — still unforgettable even if clouds veil Fuji! (Pick Kawaguchiko/Chureito Pagoda only if chasing the giant postcard Fuji shot on a guaranteed clear morning.)",
      details: [
        "Pairs naturally if you choose the 1-night Hakone Yutowa onsen ryokan in the Hotels tab.",
        "Kawaguchiko alternative: JR Fuji Excursion direct from Shinjuku (2h, ¥4,130 OW, mandatory booking)."
      ],
      links: [
        { label: "Hakone Freepass", url: "https://www.odakyu.jp/english/passes/hakone/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "nat-kyoto-nature",
      category: "nature",
      region: "Kyoto",
      subtag: "Kyoto Late-Winter Atmosphere",
      title: "Arashiyama (Bamboo · Tenryū-ji · Otagi Moss Statues) · Fushimi Inari · Uji",
      subtitle: "Crisp Mist, Glowing Emerald Moss & Fraction of April Crowds",
      img: "assets/arashiyama-bamboo.jpg",
      costEur2: 32,
      costLabel: "€20–€36 for 2 (entries)",
      localPrice: "Tenryū-ji ¥500 · Otagi ¥1,000 · Byōdō-in ¥700",
      summary: "Hit Arashiyama Bamboo Grove at 7:00 AM, wander Tenryū-ji's UNESCO pond garden & whimsical 1,200 moss-covered Rakan statues at Otagi Nenbutsu-ji. Walk Fushimi Inari's lantern-lit vermilion gates at dawn/dusk, and catch Hinamatsuri Nagashibina floating dolls at Shimogamo Shrine on Wed Mar 3!",
      details: [
        "Bonus eastern walk: Nanzen-ji brick aqueduct + Philosopher's Path + Eikandō wooden corridors.",
        "Uji (20m south on JR Nara line): Byōdō-in Phoenix Hall (the ¥10 coin temple!) + Tsuen Tea (est. 1160) & Nakamura Tokichi matcha."
      ],
      links: [
        { label: "Tenryū-ji (EN)", url: "https://www.tenryuji.com/en/" },
        { label: "Byōdō-in Uji", url: "https://www.byodoin.or.jp/en/" }
      ],
      defaultStatus: "undecided"
    },

    // ======================== SEOUL (3 NIGHTS / 20–25% SLICE) ========================
    {
      id: "sel-kbbq",
      category: "seoul",
      region: "Seoul",
      subtag: "K-BBQ · CatchTable Global",
      title: "Seoul K-BBQ Picks: Geumdwaeji Sikdang (Gold Pig) OR Born & Bred Hanwoo",
      subtitle: "Michelin Bib Gourmand Charcoal Pork (€55/2) vs. Luxury Hanwoo Beef Temple (€230/2)",
      img: "assets/kbbq.jpg",
      costEur2: 60,
      costLabel: "Gold Pig ~€55–€70 for 2 · Born & Bred Casual ~€230 for 2",
      localPrice: "₩30k–₩50k vs ₩165k+/pp",
      summary: "Zero tourist traps: Geumdwaeji Sikdang (Sindang) grills heritage bone-in pork over briquettes with seared basil leaves; Born & Bred (Majang) is Seoul's cathedral of top-grade Hanwoo beef (casual grill or basement Speakeasy Omakase). Both bookable in English on CatchTable Global!",
      details: [
        "Skip Mongtan unless you love morning paper-waitlist queues.",
        "Optional modern Korean splurge instead: Onjium (1★ Joseon royal-court atelier overlooking Gyeongbokgung, €140 lunch) or Mingles (3★, €225 lunch) — both on CatchTable Global."
      ],
      links: [
        { label: "Geumdwaeji (Gold Pig)", url: "https://gold-pig.com" },
        { label: "Born & Bred", url: "https://bandb.co.kr" },
        { label: "CatchTable Global", url: "https://www.catchtable.net" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "sel-markets",
      category: "seoul",
      region: "Seoul",
      subtag: "Street Food & Markets",
      title: "Gwangjang Market + Tongin (Brass Coins) or Mangwon + Myeongdong Kyoja",
      subtitle: "Steaming Late-Winter Market Graze & Cult Bib Gourmand Dumplings",
      img: "assets/gwangjang.jpg",
      costEur2: 35,
      costLabel: "€25–€42 for 2 (multi-stall tasting)",
      localPrice: "₩15k–₩30k/pp (bring some KRW cash)",
      summary: "At Gwangjang Market, target authentic legends (Buchon Yukhoe Michelin beef tartare, Gohyang Kalguksu knife noodles, center-aisle sizzling bindaetteok) and skip aggressive perimeter stalls. Pair with Seochon's brass-coin dosirak at Tongin Market (closed Mon) or ultra-local Mangwon Market.",
      details: [
        "Easy lunch add-on: Myeongdong Kyoja (est. 1966, €9 silky kalguksu & mandu + punchy garlic kimchi, fast walk-in).",
        "Evening grit: Euljiro Nogari Alley ('Hipjiro') for €3.50 draft beer & chargrilled pollack before Euljiro's hidden LP bars."
      ],
      links: [
        { label: "Visit Seoul Markets", url: "https://english.visitseoul.net" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "sel-jazz-vinyl",
      category: "seoul",
      region: "Seoul",
      subtag: "Live Jazz · Vinyl · Classical Salon",
      title: "Seoul Music Trail: All That Jazz · Hyundai Vinyl & Plastic · Kompakt · Pungwoldang",
      subtitle: "Korea's Oldest Jazz Club + Hannam LP Pavilion + Hidden Classical Salon!",
      img: "assets/hyundai-music.jpg",
      costEur2: 65,
      costLabel: "Live Jazz + Drinks ~€50–€70 for 2 · Vinyl/Pungwoldang Free",
      localPrice: "Jazz ~₩25k–₩45k/pp · Kompakt ~₩18k/drink",
      summary: "Built specifically for your ears: All That Jazz (Itaewon, est. 1976) or Boogie Woogie for nightly live jazz; Hyundai Card Vinyl & Plastic (open to all!) + Music Library upstairs (free for tourists via DIVE app + passport!); Kompakt Record Bar; Hoehyeon Underground vintage LP arcade; and Pungwoldang — Seoul's secret classical music & opera listening salon in Apgujeong!",
      details: [
        "Hyundai Card Music Library is CLOSED MONDAYS (10-min walk from Leeum Museum — effortless combo!).",
        "Bonus daytime LP café: Music Complex Seoul (Insadong, personal turntable at every table, ~€14 incl. drink) + Seoul Record (est. 1976, near Ikseon-dong)."
      ],
      links: [
        { label: "All That Jazz", url: "https://allthatjazz.kr" },
        { label: "Hyundai Card DIVE", url: "https://dive.hyundaicard.com" },
        { label: "Kompakt Record Bar", url: "https://kompakt.kr" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "sel-speakeasies",
      category: "seoul",
      region: "Seoul",
      subtag: "Asia's 50 Best Bars",
      title: "World-Class Seoul Cocktail Bars: Bar Cham (Hanok) & Zest Seoul (#2 Asia)",
      subtitle: "Restored Wooden Hanok Mixology in Seochon · Zero-Waste Korean Botanicals",
      img: "assets/ikseon.jpg",
      costEur2: 85,
      costLabel: "€75–€100 for 2 (2 cocktails each)",
      localPrice: "₩24,000–₩32,000/cocktail",
      summary: "Two Asia's 50 Best icons with totally different moods: Bar Cham (Seochon, closed Tue) pours soulful indigenous Korean spirit cocktails inside a glowing traditional wooden hanok; Zest Seoul (Cheongdam, #2 in Asia 2025 & 2026!) delivers cutting-edge Jeju-botanical mixology. (Central alt: Charles H. subterranean speakeasy at Four Seasons.)",
      details: [
        "Reserve both via CatchTable Global ahead of time (especially Fri/Sat!)."
      ],
      links: [
        { label: "CatchTable Global", url: "https://www.catchtable.net" },
        { label: "Charles H. Seoul", url: "https://www.fourseasons.com/seoul/dining/lounges/charles-h/" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "sel-art-arch",
      category: "seoul",
      region: "Seoul",
      subtag: "Architecture & Masterpieces",
      title: "Leeum Museum of Art · National Museum (Quiet Contemplation) · DDP at Night",
      subtitle: "Botta / Nouvel / Koolhaas Trio + Twin National Treasure Bodhisattvas + Zaha Hadid",
      img: "assets/leeum.jpg",
      costEur2: 25,
      costLabel: "€0–€25 for 2 (Leeum Special €25 · Nat. Museum & DDP Free!)",
      localPrice: "Leeum ₩0–₩18k · Nat Museum Free",
      summary: "Architectural feast in Hannam/Yongsan: Leeum Museum unites Mario Botta, Jean Nouvel & Rem Koolhaas around Goryeo celadon & contemporary art (book online 14 days prior!). Pair with the National Museum's hushed Room of Quiet Contemplation (free, open until 21:00 Wed/Sat) and Zaha Hadid's LED-lit DDP after dark.",
      details: [
        "CLOSURE ALERT: Leeum Museum is CLOSED MONDAYS. Reserve at ticket.leeum.org exactly 14 days prior.",
        "Walk 10 min from Leeum right to Hyundai Card Music Library & Hannam's Nonfiction/Tamburins boutiques."
      ],
      links: [
        { label: "Leeum Tickets", url: "https://ticket.leeum.org" },
        { label: "National Museum Korea", url: "https://www.museum.go.kr" },
        { label: "DDP", url: "https://ddp.or.kr" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "sel-hanok-palace",
      category: "seoul",
      region: "Seoul",
      subtag: "Joseon Heritage & Alleys",
      title: "Changdeokgung Secret Garden · Bukchon Hanok · Ikseon-dong at Dusk",
      subtitle: "UNESCO Wooded Palace + Aristocratic Tile Lanes + Atmospheric 1920s Hanok Cafés",
      img: "assets/changdeokgung.jpg",
      costEur2: 12,
      costLabel: "€11 for 2 (Palace + Secret Garden; Villages Free)",
      localPrice: "₩8,000/pp total",
      summary: "Seoul's most poetic royal palace flows organically through wooded hills — its Huwon (Secret Garden) pavilions & lotus ponds look sublime in crisp late-winter light. Follow with Bukchon + Samcheong-dong galleries, then slip into Ikseon-dong's lantern-lit hanok bakeries & tea houses at dusk!",
      details: [
        "CRITICAL BOOKING: Secret Garden online tickets drop at 10:00 AM KST exactly 6 days prior (English tours 10:30, 11:30, 14:30; +15:30 from Mar 1). CLOSED MONDAYS.",
        "CRITICAL CURFEW: Bukchon 'Red Zone' allows sightseeing 10:00–17:00 ONLY (₩100k fine outside!). Ikseon-dong has NO curfew — visit in the evening!"
      ],
      links: [
        { label: "Secret Garden Tickets", url: "https://ticket.uforus.co.kr" },
        { label: "Royal Palaces (EN)", url: "https://royal.khs.go.kr" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "sel-seongsu-kbeauty",
      category: "seoul",
      region: "Seoul",
      subtag: "Wife's Highlight · Design & K-Beauty",
      title: "Seongsu-dong Creative District: Cafés, Olive Young N, Amore & Niche Perfumery",
      subtitle: "Brick Warehouse Bakeries · K-Beauty Playgrounds · Tamburins · Granhand · Haus Nowhere",
      img: "assets/seongsu.jpg",
      costEur2: 50,
      costLabel: "Cafés ~€24 for 2 + Optional K-Beauty/Perfume Shopping",
      localPrice: "Cafés ₩12k–₩18k/pp · Niche scents ₩40k–₩180k",
      summary: "Seoul's hottest creative neighborhood (reborn shoemaking warehouses): Cafe Onion & Daelim Changgo bakeries, Point of View stationery, Olive Young N flagship beauty playground, Amore Seongsu free skincare testing lab, plus Korean niche perfumers Tamburins, Nonfiction & Granhand (free custom bottle stamping!) and surreal Gentle Monster Haus Nowhere.",
      details: [
        "Bring your physical passport to Olive Young N Seongsu & flagship stores for instant tax-free deductions!",
        "Great daytime anchor before heading west to Apgujeong (Pungwoldang classical salon & Zest) or Sindang (Gold Pig K-BBQ)."
      ],
      links: [
        { label: "Olive Young Global", url: "https://global.oliveyoung.com" },
        { label: "Tamburins", url: "https://www.tamburins.com" },
        { label: "Granhand", url: "https://granhand.com" }
      ],
      defaultStatus: "undecided"
    },
    {
      id: "sel-spa-headspa",
      category: "seoul",
      region: "Seoul",
      subtag: "Spa · Jjimjilbang · Head Spa",
      title: "Wellness & Relaxation: Cimer Luxury Spa (ICN) · 15-Step Korean Head Spa · Sulwhasoo",
      subtitle: "Arrival/Departure Thermal Jjimjilbang Next to Incheon Airport + Cult Scalp Rituals",
      img: "assets/jjimjilbang.jpg",
      costEur2: 140,
      costLabel: "Cimer €56–€98 for 2 · Head Spa €110–€210 for 2 · Sparex €26",
      localPrice: "Cimer ₩40k–₩70k · Head Spa ₩80k–₩150k/pp",
      summary: "Smartest jet-lag / finale hack: Cimer at Paradise City sits 5–10 min by free shuttle from Incheon Airport with luxury thermal pools & amethyst/hinoki sauna domes! In town, book a viral 60-min 15-step Korean Scalp/Head Spa (microscope check, herbal mist, waterfall rinse & shoulder massage), Sparex Dongdaemun (€13 traditional jjimjilbang), or splurge on Sulwhasoo Flagship Ginseng Spa.",
      details: [
        "Cimer: 4-hr Jjimjil Spa €28/pp; 6-hr Aqua + Jjimjil €42–€49/pp.",
        "Korean Head Spa: Book 1–2 weeks ahead via salon site/Klook/Creatrip (Park Jun Beauty Lab, EcoJardin, or private Seongsu/Gangnam studios).",
        "Sulwhasoo Flagship Spa (Bukchon/Dosan): Private hanbang herbal suites from ~€135–€210/pp (advance reservation required)."
      ],
      links: [
        { label: "Cimer Paradise City", url: "https://www.p-city.com" },
        { label: "Sulwhasoo Spa", url: "https://www.sulwhasoo.com" }
      ],
      defaultStatus: "undecided"
    }
  ]
};
