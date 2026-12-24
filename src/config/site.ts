export const SITE_URL = 'https://traffic-jam-3d-io.github.io';
export const SITE_NAME = 'Traffic Jam 3D';

/**
 * Self-hosted first: drop your local build into `public/game/index.html` and it
 * automatically loads locally with zero third-party iframe overhead.
 * Until local files are added, `fallbackEmbedUrl` keeps the game playable out of the box.
 */
export const GAME_CONFIG = {
  localPath: '/game/index.html',
  fallbackEmbedUrl: 'https://html5.gamedistribution.com/337302b23b5943d8bcfc501d81d50cdb/',
  coverImage: '/ScreenShot_2025-12-22_202312_056.webp',
};

export interface NavLink {
  href: string;
  label: string;
}

export const HEADER_LINKS: NavLink[] = [
  { href: '/all-cars/', label: 'All Cars' },
  { href: '/money-tips/', label: 'Money Tips' },
  { href: '/new-version/', label: '80 Levels' },
  { href: '/2027/', label: '2027 Edition' },
];

export const PLATFORM_LINKS: NavLink[] = [
  { href: '/poki/', label: 'Traffic Jam 3D Poki' },
  { href: '/crazygames/', label: 'Traffic Jam 3D CrazyGames' },
  { href: '/freezenova/', label: 'Traffic Jam 3D FreezeNova' },
  { href: '/totally-science/', label: 'Totally Science Edition' },
  { href: '/y8/', label: 'Traffic Jam 3D Y8' },
  { href: '/coolmath/', label: 'Coolmath & Math Playzone' },
];

export const GUIDE_LINKS: NavLink[] = [
  { href: '/2027/', label: 'Traffic Jam 3D 2027 Edition' },
  { href: '/online/', label: 'Play Online & Full Screen' },
  { href: '/all-cars/', label: 'All 20 Cars & PR Guide' },
  { href: '/money-tips/', label: 'Fast Money & Near-Miss Tips' },
  { href: '/mobile/', label: 'Mobile, APK & Car Escape' },
  { href: '/new-version/', label: 'New Version & 80 Career Levels' },
];
