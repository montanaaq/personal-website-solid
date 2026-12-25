import type { TranslationKey } from '@/shared/i18n/i18n'

export type TProjectImage = {
  src: string
  width: number
  height: number
}

export type TProject = {
  id: number
  nameKey: TranslationKey
  pKey: TranslationKey
  monthKey: TranslationKey
  year: number
  shortNameKey?: TranslationKey
  url: string
  img?: readonly [TProjectImage, ...TProjectImage[]]
  isSupport: boolean
  link?: string
  source_code?: string
  imageClassName?: string
}

export const PROJECTS_LIST: TProject[] = [
  {
    id: 1,
    nameKey: 'project.schedule-bot-name',
    pKey: 'project.schedule-bot-description',
    monthKey: 'month.september',
    year: 2023,
    shortNameKey: 'project.schedule-bot-short',
    url: 'schedulebot',
    img: [{ src: '/assets/img/schedule_bot.webp', width: 1278, height: 956 }],
    isSupport: false,
    link: 'https://t.me/gymn33_bot',
    source_code: 'https://github.com/montanaaq/newScheduleBot',
    imageClassName: 'schedulebot_img'
  },
  {
    id: 2,
    nameKey: 'project.sneak-news-bot-name',
    pKey: 'project.sneak-news-bot-description',
    monthKey: 'month.october',
    year: 2023,
    shortNameKey: 'project.sneak-news-bot-short',
    url: 'sneaknews',
    img: [{ src: '/assets/img/sneak_news_bot.webp', width: 1042, height: 1840 }],
    isSupport: false,
    link: 'https://t.me/sneaknews_bot',
    imageClassName: 'sneaknews_img'
  },
  {
    id: 3,
    nameKey: 'project.uni-finder-bot-name',
    pKey: 'project.uni-finder-bot-description',
    monthKey: 'month.november',
    year: 2023,
    shortNameKey: 'project.uni-finder-bot-short',
    url: 'uni_finder_bot',
    img: [{ src: '/assets/img/uni_finder_bot.webp', width: 998, height: 964 }],
    isSupport: false,
    link: 'https://t.me/uni_finder_bot'
  },
  {
    id: 4,
    nameKey: 'project.uni-finder-website-name',
    pKey: 'project.uni-finder-website-description',
    monthKey: 'month.december',
    year: 2023,
    shortNameKey: 'project.uni-finder-website-short',
    url: 'uni_finder_website',
    img: [{ src: '/assets/img/uni_finder_site.webp', width: 3240, height: 1974 }],
    isSupport: false,
    link: 'https://uni-finder-mntq.netlify.app',
    source_code: 'https://github.com/montanaaq/uni-finder-website',
    imageClassName: 'uni_finder_website_img'
  },
  {
    id: 5,
    nameKey: 'project.personal-website-name',
    pKey: 'project.personal-website-description',
    monthKey: 'month.november',
    year: 2023,
    shortNameKey: 'project.personal-website-short',
    url: 'my_website',
    img: [{ src: '/assets/img/personal_site.webp', width: 1886, height: 1574 }],
    isSupport: true,
    link: 'https://montaanaq.netlify.app',
    source_code: 'https://github.com/montanaaq/personal-website-solid',
    imageClassName: 'profile_website_img'
  },
  {
    id: 6,
    nameKey: 'project.desks-duels-name',
    pKey: 'project.desks-duels-description',
    monthKey: 'month.december',
    year: 2024,
    shortNameKey: 'project.desks-duels-short',
    url: 'desks_duels',
    img: [{ src: '/assets/img/desk_duels.webp', width: 596, height: 1280 }],
    isSupport: false,
    link: 'https://t.me/desksduels_bot',
    source_code: 'https://github.com/montanaaq/desks_duels',
    imageClassName: 'desks_duels_img'
  },
  {
    id: 7,
    nameKey: 'project.alfa-ecosystem-name',
    pKey: 'project.alfa-ecosystem-description',
    monthKey: 'month.november',
    year: 2025,
    url: 'alfa_ecosystem',
    img: [{ src: '/assets/img/alfa_ecosystem.webp', width: 2610, height: 1660 }],
    isSupport: false,
    source_code: 'https://github.com/montanaaq/alfa-ecosystem-task',
    imageClassName: 'alfa_ecosystem_img'
  },
  {
    id: 8,
    nameKey: 'project.juniors-bootcamp-cinema-name',
    pKey: 'project.juniors-bootcamp-cinema-description',
    monthKey: 'month.june',
    year: 2026,
    url: 'juniors_bootcamp_cinema',
    img: [
      { src: '/assets/img/jb-cinema/jb_main.webp', width: 5088, height: 3318 },
      { src: '/assets/img/jb-cinema/jb_select.webp', width: 5088, height: 3318 },
      { src: '/assets/img/jb-cinema/jb_profile.webp', width: 5088, height: 3318 },
      { src: '/assets/img/jb-cinema/jb_tickets.webp', width: 5088, height: 3318 }
    ],
    isSupport: true,
    link: 'https://juniors-bootcamp-cinema.vercel.app/',
    source_code: 'https://github.com/montanaaq/juniors-bootcamp-cinema',
    imageClassName: 'juniors_bootcamp_cinema_img'
  },
  {
    id: 9,
    nameKey: 'project.baytik-platform-name',
    pKey: 'project.baytik-platform-description',
    monthKey: 'month.august',
    year: 2026,
    shortNameKey: 'project.baytik-platform-short',
    url: 'baytik_platform',
    img: [
      {
        src: '/assets/img/baytik-platform/baytik-platform-home.webp',
        width: 1920,
        height: 1120
      },
      {
        src: '/assets/img/baytik-platform/baytik-platform-dashboard.webp',
        width: 1920,
        height: 1120
      }
    ],
    isSupport: true,
    link: 'https://edu.baytik-kazan.ru',
    imageClassName: 'baytik_platform_img'
  },
  {
    id: 10,
    nameKey: 'project.green-api-name',
    pKey: 'project.green-api-description',
    monthKey: 'month.october',
    year: 2026,
    url: 'green_api',
    img: [
      { src: '/assets/img/green-api/green-api-connect.webp', width: 2400, height: 1394 },
      { src: '/assets/img/green-api/green-api-chat.webp', width: 2400, height: 1394 }
    ],
    isSupport: false,
    link: 'https://green-api-test-task-hazel.vercel.app/',
    source_code: 'https://github.com/montanaaq/green-api-test-task',
    imageClassName: 'green_api_img'
  },
  {
    id: 11,
    nameKey: 'project.personal-blog-name',
    pKey: 'project.personal-blog-description',
    monthKey: 'month.november',
    year: 2026,
    url: 'personal_blog',
    isSupport: true,
    link: 'https://personal-blog-omega-gilt.vercel.app',
    source_code: 'https://github.com/montanaaq/personal-blog'
  },
  {
    id: 12,
    nameKey: 'project.mini-crm-name',
    pKey: 'project.mini-crm-description',
    monthKey: 'month.november',
    year: 2026,
    url: 'mini_crm',
    img: [
      { src: '/assets/img/mini-crm/crm_objects.png', width: 2940, height: 1664 },
      { src: '/assets/img/mini-crm/crm_tasks.png', width: 2940, height: 1648 }
    ],
    isSupport: true,
    link: 'https://mini-crm-one-omega.vercel.app',
    source_code: 'https://github.com/montanaaq/miniCRM',
    imageClassName: 'mini_crm_img'
  },
  {
    id: 13,
    nameKey: 'project.local-file-share-name',
    pKey: 'project.local-file-share-description',
    monthKey: 'month.november',
    year: 2026,
    url: 'local_file_share',
    isSupport: false,
    source_code: 'https://github.com/montanaaq/local-file-share'
  },
  {
    id: 14,
    nameKey: 'project.alfa-hack-name',
    pKey: 'project.alfa-hack-description',
    monthKey: 'month.october',
    year: 2026,
    url: 'alfa_hack',
    img: [
      { src: '/assets/img/alfa-hack/01-prichina-otkaza.webp', width: 744, height: 933 },
      { src: '/assets/img/alfa-hack/02-personalnye-predlozheniya.webp', width: 859, height: 1064 },
      {
        src: '/assets/img/alfa-hack/14-alternativnye-predlozheniya.webp',
        width: 817,
        height: 1130
      },
      { src: '/assets/img/alfa-hack/03-dopolnitelnaya-anketa.webp', width: 1155, height: 933 },
      { src: '/assets/img/alfa-hack/12-rassmotrenie-ankety.webp', width: 1144, height: 924 },
      {
        src: '/assets/img/alfa-hack/13-rezultat-dopolnitelnoy-otsenki.webp',
        width: 817,
        height: 1121
      },
      { src: '/assets/img/alfa-hack/04-vybor-kompanii.webp', width: 1140, height: 921 },
      { src: '/assets/img/alfa-hack/05-anketa-i-chernovik.webp', width: 1155, height: 933 },
      { src: '/assets/img/alfa-hack/06-rabochaya-ochered-banka.webp', width: 1144, height: 924 },
      { src: '/assets/img/alfa-hack/07-kartochka-zayavki-banka.webp', width: 1144, height: 924 },
      { src: '/assets/img/alfa-hack/08-proverki-i-istoriya.webp', width: 1144, height: 924 },
      { src: '/assets/img/alfa-hack/09-pravila-i-bonus-ankety.webp', width: 817, height: 839 },
      { src: '/assets/img/alfa-hack/10-model-kreditnoy-otsenki.webp', width: 817, height: 1632 },
      { src: '/assets/img/alfa-hack/grafana.webp', width: 2040, height: 1441 },
      { src: '/assets/img/alfa-hack/11-grafana-loki-diagnostika.webp', width: 1265, height: 712 }
    ],
    isSupport: false,
    source_code: 'https://github.com/apohu-alfa/alfa-hack',
    imageClassName: 'alfa_hack_img'
  },
  {
    id: 15,
    nameKey: 'project.skill-issue-name',
    pKey: 'project.skill-issue-description',
    monthKey: 'month.december',
    year: 2026,
    url: 'skill_issue',
    isSupport: false,
    source_code: 'https://github.com/montanaaq/Skill-Issue-Web'
  }
] as const
