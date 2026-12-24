export interface PageSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface PageFaq {
  q: string;
  a: string;
}

export interface SubPageData {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  badge: string;
  subtitle: string;
  showUnblockedCta?: boolean;
  sections: PageSection[];
  faqs: PageFaq[];
  relatedSlugs: string[];
}

export const SUB_PAGES: SubPageData[] = [
  {
    slug: 'unblocked',
    metaTitle: 'Traffic Jam 3D Unblocked – Play Free on Chromebook & School Wi-Fi',
    metaDescription:
      'Play Traffic Jam 3D Unblocked directly in your browser with zero downloads. Fast HTML5 highway racing that runs smoothly on school Chromebooks, PC, and Mac.',
    h1: 'Traffic Jam 3D Unblocked',
    badge: 'Unblocked HTML5 Edition',
    subtitle: 'Play the full 80-level highway racer on school Chromebooks or office browsers without plugins or downloads.',
    showUnblockedCta: false,
    sections: [
      {
        heading: 'Why This Unblocked Edition Loads Fast on Restricted Networks',
        paragraphs: [
          'Many classic game portals get blocked by school or workplace filters because they rely on heavy ad scripts or third-party game CDNs. This lightweight Traffic Jam 3D Unblocked page is served over clean HTTPS static hosting with Click-to-Play lazy loading, so the page opens immediately even on low-power Chromebooks.',
          'All four core modes—Career (80 levels), Infinite, Time Against, and Free Mode—are available directly inside the viewport above without installing an APK or Chrome extension.',
        ],
        bullets: [
          'Works on school Chromebooks, Windows laptops, and macOS browsers (Chrome, Edge, Safari, Firefox).',
          'Full keyboard support: Arrow keys or WASD to steer, N for Nitro boost, C to switch camera angle.',
          'Click the Fullscreen button under the game viewport for distraction-free racing.',
        ],
      },
      {
        heading: 'Unblocked 66 / 76 / Chromebook Troubleshooting',
        paragraphs: [
          'If your browser freezes or drops frames on an older Chromebook, switch the camera to hood view (press C) and close extra background tabs. Clearing site cache or pressing Restart under the frame fixes most stalled WebGL loads.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I play Traffic Jam 3D Unblocked on a school Chromebook?',
        a: 'Yes. The game runs natively in Chrome using HTML5/WebGL with no downloads, Java, or Flash required.',
      },
      {
        q: 'Does my Career progress save in this unblocked version?',
        a: 'Progress is stored in your browser localStorage as long as you do not play in Incognito/Guest mode or wipe site cookies.',
      },
    ],
    relatedSlugs: ['freezenova', 'totally-science', 'coolmath', 'online'],
  },
  {
    slug: 'poki',
    metaTitle: 'Traffic Jam 3D Poki – Play Free Online Highway Racer',
    metaDescription:
      'Looking for Traffic Jam 3D on Poki? Play the full browser highway racing game right here with 80 Career levels, 20 unlockable cars, and instant full-screen controls.',
    h1: 'Traffic Jam 3D Poki',
    badge: 'Poki-Style Browser Play',
    subtitle: 'Play Traffic Jam 3D directly in your browser with the same smooth HTML5 experience players expect from Poki racing titles.',
    sections: [
      {
        heading: 'Playing Traffic Jam 3D Like on Poki',
        paragraphs: [
          'Players who love Poki highway racers such as Traffic Rider, Drive Mad, or Moto X3M often search for Traffic Jam 3D Poki expecting an instant, zero-install browser experience. Right here you can launch the complete 3D highway traffic dodger in one click.',
          'Choose between Highway, Desert, and City environments, switch lighting from morning to sunset or night, and chain close overtakes above 100 km/h to earn bonus coins for your garage.',
        ],
        bullets: [
          'Instant browser play with zero account signup required.',
          '80 structured Career missions plus Infinite, Time Against, and Free testing modes.',
          '20 upgradeable vehicles from starter hatchbacks up to the 1,000,000-coin supercar.',
        ],
      },
      {
        heading: 'How It Compares to Other Poki Driving Games',
        paragraphs: [
          'Unlike pure stunt or parking puzzles, Traffic Jam 3D focuses on high-speed lane weaving and Performance Rating (PR) progression. You must upgrade your engine, brakes, and handling to clear PR milestones like Level 50 (300 PR) and Level 80 (400 PR).',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Traffic Jam 3D free to play here like on Poki?',
        a: 'Yes, 100% free in your desktop or mobile browser with all 80 Career levels and 4 game modes.',
      },
      {
        q: 'What are the keyboard controls?',
        a: 'Use Arrow keys or WASD to steer and brake, N for Nitro boost, and C to cycle camera views.',
      },
    ],
    relatedSlugs: ['crazygames', 'y8', 'unblocked', 'all-cars'],
  },
  {
    slug: 'crazygames',
    metaTitle: 'Traffic Jam 3D CrazyGames – Play Free Browser Racing',
    metaDescription:
      'Play Traffic Jam 3D online with fast CrazyGames-style loading, full-screen support, 80 Career missions, and Nitro highway overtakes.',
    h1: 'Traffic Jam 3D CrazyGames',
    badge: 'Instant WebGL Edition',
    subtitle: 'Launch the full 3D highway traffic racer in one click—smooth 60 FPS controls, full-screen mode, and zero downloads.',
    sections: [
      {
        heading: 'Smooth Browser Performance Without Heavy Portal Overhead',
        paragraphs: [
          'Fans searching for Traffic Jam 3D CrazyGames want responsive steering, clean full-screen framing, and fast restarts after a highway crash. This dedicated page strips away cluttered sidebars so the 16:9 game window gets maximum screen space.',
          'Use the Restart button directly below the viewport whenever you want an instant reset during Time Against or high-speed Infinite runs.',
        ],
      },
      {
        heading: 'Core Features Included',
        paragraphs: [
          'Every track, time-of-day setting, and garage upgrade is unlocked through normal gameplay:',
        ],
        bullets: [
          'Tracks: Highway, Desert, and City with one-way or two-way oncoming traffic.',
          'Modes: Career (80 stages), Infinite cash-farming mode, Time Against (100s clock + overtake bonuses), and Free Mode.',
          'Upgrades: Engine power, braking response, handling, Nitro capacity, paint, and custom wheels.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does the game pause when I click outside the frame?',
        a: 'Browser focus pauses WebGL input automatically. Click back inside the highway viewport or use Fullscreen mode to lock keyboard controls.',
      },
      {
        q: 'Does this version support two-way traffic bonus coins?',
        a: 'Yes. Driving in oncoming lanes above 100 km/h multiplies your coin payout in Infinite and Time Against modes.',
      },
    ],
    relatedSlugs: ['poki', 'freezenova', 'unblocked', 'money-tips'],
  },
  {
    slug: 'freezenova',
    metaTitle: 'Traffic Jam 3D FreezeNova – Play Unblocked Online Free',
    metaDescription:
      'Play Traffic Jam 3D FreezeNova edition online for free. Fast-loading unblocked highway racing with 80 Career levels, Nitro boosts, and Chromebook support.',
    h1: 'Traffic Jam 3D FreezeNova',
    badge: 'FreezeNova Fan Edition',
    subtitle: 'Play the popular FreezeNova highway traffic racer directly in your browser—fast loading on Chromebooks and desktop.',
    sections: [
      {
        heading: 'Play the FreezeNova Traffic Jam 3D Experience Anywhere',
        paragraphs: [
          'FreezeNova popularized Traffic Jam 3D among students and casual PC players looking for crisp 3D racing in a single browser tab. If FreezeNova is blocked on your network or slow to load, you can play the exact same 3D highway racing loop right here.',
          'Start with the introductory Career stages to learn braking distances, then switch to Infinite two-way traffic once you buy your first mid-tier sports coupe.',
        ],
      },
      {
        heading: 'Best Settings for Smooth Gameplay',
        paragraphs: [
          'To keep frame rates locked during dense highway traffic:',
        ],
        bullets: [
          'Press C to test cockpit vs. chase camera—chase view gives the widest lane visibility for spotting trucks early.',
          'Trigger Nitro (N) only on straightaways after clearing two lanes of traffic.',
          'Use our Play Unblocked button if your school network filters standard portals.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is this the same gameplay as Traffic Jam 3D on FreezeNova?',
        a: 'Yes—it features the same 80-level Career campaign, 20 garage vehicles, Infinite mode, and near-miss coin multipliers.',
      },
      {
        q: 'Can I play FreezeNova Traffic Jam 3D without installing anything?',
        a: 'Yes, click Play Now above to run directly in Chrome, Edge, Firefox, or Safari.',
      },
    ],
    relatedSlugs: ['unblocked', 'totally-science', 'crazygames', 'new-version'],
  },
  {
    slug: 'totally-science',
    metaTitle: 'Totally Science Traffic Jam 3D – Play Free in Browser',
    metaDescription:
      'Play Totally Science Traffic Jam 3D online for free. Clean, fast HTML5 highway racing with zero downloads and full keyboard controls.',
    h1: 'Totally Science Traffic Jam 3D',
    badge: 'Student-Friendly Edition',
    subtitle: 'Instant access to Traffic Jam 3D when Totally Science mirrors are down or slow—play directly in your browser.',
    sections: [
      {
        heading: 'Reliable Mirror for Totally Science Players',
        paragraphs: [
          'Totally Science is a go-to bookmark for classroom-break browser games, but mirror domains frequently rotate or hit bandwidth limits. This static GitHub Pages hub keeps Traffic Jam 3D online 24/7 with fast CDN delivery.',
          'Click Play Now above to jump straight into highway traffic weaving, or explore our All Cars and Money Tips pages below to plan your upgrades faster.',
        ],
      },
      {
        heading: 'Quick Progression Roadmap',
        paragraphs: [
          'Avoid wasting coins upgrading your very first starter car past Level 15. Instead, farm Infinite mode in two-way traffic to jump straight to a high-PR sports car that carries you cleanly through Level 40 and beyond.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need a VPN to play Totally Science Traffic Jam 3D here?',
        a: 'No. Because this site is hosted on standard HTTPS static infrastructure, it loads directly in most browsers without a VPN.',
      },
    ],
    relatedSlugs: ['unblocked', 'freezenova', 'coolmath', 'money-tips'],
  },
  {
    slug: 'y8',
    metaTitle: 'Traffic Jam 3D Y8 – Play Free Online Highway Racing',
    metaDescription:
      'Play Traffic Jam 3D Y8 style online for free. Classic 3D browser car racing with 80 Career missions, Nitro boosts, and 20 unlockable cars.',
    h1: 'Traffic Jam 3D Y8',
    badge: 'Classic Browser Racing',
    subtitle: 'Enjoy classic Y8-style 3D browser highway racing with instant Click-to-Play launch and zero plugin warnings.',
    sections: [
      {
        heading: 'Modern HTML5 Upgrade Over Legacy Browser Plugins',
        paragraphs: [
          'Long-time Y8 racing fans remember needing Unity Web Player or Flash to play 3D traffic racers. Today Traffic Jam 3D runs 100% natively in HTML5 WebGL—meaning instant play on modern Chrome, Firefox, and Edge with full 60 FPS highway graphics.',
          'Race across Highway, Desert, and City maps, weave through buses and box trucks, and beat tight checkpoint timers in Career Mode.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does Traffic Jam 3D Y8 need Flash or Unity Web Player?',
        a: 'No. It runs completely in modern HTML5/WebGL inside your browser.',
      },
    ],
    relatedSlugs: ['poki', 'crazygames', 'online', 'all-cars'],
  },
  {
    slug: 'coolmath',
    metaTitle: 'Traffic Jam 3D Coolmath Games & Math Playzone – Play Free',
    metaDescription:
      'Searching for Traffic Jam 3D on Coolmath Games or Math Playzone? Play the full free browser highway racer right here with clean controls and zero downloads.',
    h1: 'Traffic Jam 3D Coolmath & Math Playzone',
    badge: 'Clean Browser Edition',
    subtitle: 'Instant browser access to Traffic Jam 3D when you cannot find it on Coolmath Games or Math Playzone.',
    sections: [
      {
        heading: 'Why Players Search Coolmath & Math Playzone for Traffic Jam 3D',
        paragraphs: [
          'Traffic Jam 3D is not part of the official Coolmath Games catalog, which leaves players looking for a clean, safe, browser-only alternative. This page gives you the full 3D highway racing experience without pop-ups, downloads, or signups.',
          'It is a pure reaction-time and spatial-judgment driving game: read traffic gaps two lanes ahead, time your Nitro bursts, and manage your speed before blind crests.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Traffic Jam 3D available on Coolmath Games?',
        a: 'No, it is not hosted on the official Coolmath catalog, which is why players use clean HTML5 mirrors like this page to play in the browser.',
      },
    ],
    relatedSlugs: ['unblocked', 'totally-science', 'freezenova', 'online'],
  },
  {
    slug: 'online',
    metaTitle: 'Traffic Jam 3D Online – Play Free Full Screen in Browser',
    metaDescription:
      'Play Traffic Jam 3D online in full screen for free. Zero downloads, instant HTML5 launch, keyboard shortcuts, and 80 highway racing levels.',
    h1: 'Traffic Jam 3D Online (Full Screen)',
    badge: 'Full Screen Web Edition',
    subtitle: 'Click Play Now and hit Fullscreen below the viewport for maximum highway visibility and crisp 60 FPS steering.',
    sections: [
      {
        heading: 'How to Get the Best Full Screen Online Experience',
        paragraphs: [
          'Traffic Jam 3D rewards early lane reads. Playing in Fullscreen mode expands the horizon so you can spot slow-moving trucks and sudden lane changers a full second earlier than in a cramped window.',
        ],
        bullets: [
          'Click Play Now, then press the Fullscreen button on the bottom-right toolbar (press Esc anytime to exit).',
          'Enable Hardware Acceleration in Chrome/Edge settings if you notice stutter on integrated graphics.',
          'Use short taps on Left/Right arrows instead of holding them down to avoid oversteering at 180+ km/h.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I play Traffic Jam 3D online without an account?',
        a: 'Yes. No login, email, or download is needed—just click Play Now.',
      },
    ],
    relatedSlugs: ['unblocked', 'poki', 'all-cars', 'new-version'],
  },
  {
    slug: 'all-cars',
    metaTitle: 'Traffic Jam 3D All Cars List, PR Ratings & Motorcycle Guide',
    metaDescription:
      'Complete guide to all 20 unlockable cars in Traffic Jam 3D, PR upgrade tiers for Levels 50 & 80, best value cars to buy, and whether there is a motorcycle mode.',
    h1: 'Traffic Jam 3D All Cars & PR Guide',
    badge: 'Garage & Upgrade Blueprint',
    subtitle: 'Compare car tiers, Performance Rating (PR) gates, and the smartest buying order to reach the 1,000,000-coin supercar.',
    sections: [
      {
        heading: 'All 20 Unlockable Vehicles & Smart Buying Order',
        paragraphs: [
          'Traffic Jam 3D features 20 unlockable vehicles ranging from starter economy sedans to hypercars costing up to 1,000,000 coins. Because Career Mode enforces strict Performance Rating (PR) gates—such as 300 PR for Level 50 and 400 PR for Level 80—buying every single car in order slows your progression.',
          'Instead, skip every second tier, invest in Engine + Handling upgrades on your best mid-tier car, and save your Infinite mode earnings for high-PR supercars.',
        ],
        table: {
          headers: ['Garage Tier', 'Typical PR Range', 'Best Career Range', 'Upgrade Priority'],
          rows: [
            ['Starter Sedans & Hatchbacks', '80 – 160 PR', 'Levels 1 – 20', 'Engine & Brakes only (save coins)'],
            ['Street Coupes & Muscle Cars', '170 – 280 PR', 'Levels 21 – 45', 'Handling + Nitro for checkpoint timers'],
            ['Sports & GT Supercars', '290 – 380 PR', 'Levels 46 – 70 (Clears 300 PR gate)', 'Balanced Engine, Handling, Nitro'],
            ['Hypercars (Up to 1M Coins)', '390 – 450+ PR', 'Levels 71 – 80 (Clears 400 PR gate)', 'Max top speed & brakes for dense traffic'],
          ],
        },
      },
      {
        heading: 'Does Traffic Jam 3D Have a Motorcycle?',
        paragraphs: [
          'Many players search for "Traffic Jam 3D motorcycle" after playing Traffic Rider. The standard browser version of Traffic Jam 3D is exclusively a 4-wheel car highway racer (20 cars, no motorcycles). If you want the narrowest lane-splitting feel inside Traffic Jam 3D, pick compact sports coupes with high handling ratings—they thread tight gaps almost like a bike.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many cars are in Traffic Jam 3D?',
        a: 'There are 20 unlockable cars in the browser garage, scaling from starter sedans up to a 1,000,000-coin hypercar.',
      },
      {
        q: 'How do I unlock all cars faster?',
        a: 'Farm Infinite Mode on Two-Way Highway tracks while holding speeds above 100 km/h and chaining close passes—see our Money Tips guide for the exact multiplier method.',
      },
    ],
    relatedSlugs: ['money-tips', 'new-version', 'online', 'unblocked'],
  },
  {
    slug: 'money-tips',
    metaTitle: 'Traffic Jam 3D Money Tips – Fastest Way to Earn Coins (No Hacks)',
    metaDescription:
      'Learn how to earn massive coins fast in Traffic Jam 3D using Infinite Two-Way near-miss multipliers, 100+ km/h speed bonuses, and smart PR upgrades.',
    h1: 'Traffic Jam 3D Fast Money & Coin Farming Tips',
    badge: 'Pro Earning Strategy',
    subtitle: 'No risky hacks or broken mods needed—use the built-in Two-Way + 100 km/h near-miss multipliers to unlock supercars fast.',
    sections: [
      {
        heading: 'The Fastest Legit Coin Farming Method',
        paragraphs: [
          'Players searching for "Traffic Jam 3D unlimited money" or "money glitch" usually hit a wall around Level 40–50 when car prices jump sharply. Third-party hack downloads are unsafe and do not work on browser saves—but the game actually has a huge built-in payout multiplier that most players ignore:',
        ],
        bullets: [
          'Select Infinite Mode + Two-Way Traffic on the Highway track (widest visibility and straightest lanes).',
          'Keep your speed continuously above 100 km/h—high-speed distance generates a steady bonus multiplier.',
          'Drive in the oncoming lanes whenever safe: oncoming-lane time pays a dedicated cash bonus.',
          'Chain close passes (near-misses): skimming past cars at high speed stacks combo payouts much faster than replaying Career missions.',
        ],
      },
      {
        heading: 'Avoid Free Mode When Farming Coins',
        paragraphs: [
          'Free Mode removes timers and crash penalties, which makes it great for testing a new car’s handling—but it awards zero coins. Always switch back to Infinite or Career Mode when saving for your next vehicle.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is there an unlimited money cheat code in Traffic Jam 3D?',
        a: 'No official cheat code exists in the browser version. The fastest reliable method is Infinite Two-Way near-miss combo farming above 100 km/h.',
      },
      {
        q: 'Which mode pays the most coins per minute?',
        a: 'Infinite Mode with Two-Way traffic enabled pays the highest coins per minute once you can survive 2+ minutes without crashing.',
      },
    ],
    relatedSlugs: ['all-cars', 'new-version', 'unblocked', 'online'],
  },
  {
    slug: 'mobile',
    metaTitle: 'Traffic Jam 3D Mobile, APK & Car Escape – Browser vs App Guide',
    metaDescription:
      'Play Traffic Jam 3D on mobile browsers with no APK download, and see the difference between the browser highway racer and iOS/Android Car Escape or Parking puzzle apps.',
    h1: 'Traffic Jam 3D Mobile & APK Guide',
    badge: 'Mobile & Browser Comparison',
    subtitle: 'Play directly in your phone browser with zero APK installs—plus how to tell the highway racer apart from mobile parking puzzles.',
    sections: [
      {
        heading: 'Browser Highway Racer vs. Mobile App Store Spin-Offs',
        paragraphs: [
          'When you search "Traffic Jam 3D download" or "Traffic Jam 3D APK" on Google Play or the Apple App Store, you will notice several similarly named apps that play very differently from the browser game:',
        ],
        table: {
          headers: ['Version / Platform', 'Gameplay Genre', 'Download Required?'],
          rows: [
            ['Traffic Jam 3D (Browser / This Page)', '3D Highway Racing (80 levels, Nitro, 20 cars)', 'No — Instant HTML5 play'],
            ['Traffic Jam 3D: Car Escape (iOS)', 'Mobile highway / escape spin-off', 'Yes (App Store)'],
            ['Traffic Jam 3D: Parking Master (Android)', 'Tap-and-drag parking lot gridlock puzzle', 'Yes (Google Play)'],
          ],
        },
      },
      {
        heading: 'Playing on Phone or Tablet Without an APK',
        paragraphs: [
          'You do not need to sideload third-party APK files to play on mobile. Open this page in Chrome or Safari, rotate your phone to landscape mode, tap Play Now, and use Fullscreen for responsive touch controls.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need to download a Traffic Jam 3D APK to play on Android?',
        a: 'No. Click Play Now above in Chrome on Android or Safari on iOS to play directly in the browser.',
      },
    ],
    relatedSlugs: ['online', 'unblocked', 'new-version', 'all-cars'],
  },
  {
    slug: 'new-version',
    metaTitle: 'Traffic Jam 3D New Version – 80 Career Levels, Modes & PR Gates',
    metaDescription:
      'Explore everything in the latest Traffic Jam 3D browser version: all 80 Career levels, PR requirements (300 PR & 400 PR), 4 game modes, and lighting/track options.',
    h1: 'Traffic Jam 3D New Version & 80-Level Guide',
    badge: 'Latest 80-Level Campaign',
    subtitle: 'Master all 4 game modes, Highway/Desert/City tracks, and the Level 50 & Level 80 PR gates in the updated browser release.',
    sections: [
      {
        heading: 'All 4 Game Modes Explained',
        paragraphs: [
          'The updated browser edition of Traffic Jam 3D gives you four distinct ways to drive, each suited to a different stage of progression:',
        ],
        bullets: [
          'Career Mode: 80 handcrafted levels with checkpoint timers, distance goals, and point targets. A single crash ends the run.',
          'Infinite Mode: Endless highway driving until you crash—best mode for high-speed coin farming.',
          'Time Against: Starts with a 100-second clock; every clean high-speed pass adds bonus seconds.',
          'Free Mode: Zero timers and zero crash penalties for stress-free car testing (no coin payouts).',
        ],
      },
      {
        heading: 'Clearing the Major Career PR Gates',
        paragraphs: [
          'Career Mode requires minimum vehicle Performance Ratings (PR) at milestone stages—most notably 300 PR at Level 50 and 400 PR at Level 80. Plan your garage upgrades early so you do not get stuck replaying low-payout early missions.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many levels are in Traffic Jam 3D Career Mode?',
        a: 'Career Mode includes 80 levels across Highway, Desert, and City tracks with morning, sunset, and night lighting.',
      },
      {
        q: 'What PR do I need for Level 50 and Level 80?',
        a: 'You need at least 300 PR to enter Level 50 and 400 PR to enter the final Level 80 challenge.',
      },
    ],
    relatedSlugs: ['all-cars', 'money-tips', 'unblocked', 'poki'],
  },
];

export function getSubPage(slug: string): SubPageData | undefined {
  return SUB_PAGES.find((p) => p.slug === slug);
}
