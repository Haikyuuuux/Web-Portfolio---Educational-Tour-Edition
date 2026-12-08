import publicImages from 'virtual:public-images'

export interface TourPhoto {
  id: string
  src: string
  filename: string
  folder: string
  label: string
  isLocalPreview?: boolean
}

export interface CompanyVisit {
  id: 'jairosoft' | 'activesystems' | 'central911' | 'psso'
  elementCode: string
  index: string
  name: string
  organizationTag: string
  domain: string
  url: string
  sector: string
  accentHex: string
  glowRgba: string
  badgeClass: string
  borderClass: string
  textAccentClass: string
  journalText: string
  systemsObserved: string[]
  slotTarget: number
  photos: TourPhoto[]
}

export interface TechItem {
  id: string
  name: string
  shortCode: string
  category: 'Frontend' | 'Backend' | 'Data & Cloud'
  role: string
  tourConnection: string
  accentHex: string
}

export interface CertificateItem {
  id: string
  title: string
  issuer: string
  recipient: string
  completionDate: string
  credentialId?: string
  imageSrc: string
  isUserAdded?: boolean
}

const KNOWN_COMPANY_FOLDERS = new Set([
  'jairosoft',
  'activesystems',
  'central911',
  'psso',
])

function parseImagesByFolder(): {
  byCompany: Record<string, TourPhoto[]>
  extra: TourPhoto[]
  certificatePhotos: TourPhoto[]
  profilePhoto: TourPhoto | null
  heroPlanetPhoto: TourPhoto | null
  universeBgPhoto: TourPhoto | null
} {
  const byCompany: Record<string, TourPhoto[]> = {
    jairosoft: [],
    activesystems: [],
    central911: [],
    psso: [],
  }
  const extra: TourPhoto[] = []
  const certificatePhotos: TourPhoto[] = []
  let profilePhoto: TourPhoto | null = null
  let heroPlanetPhoto: TourPhoto | null = null
  let universeBgPhoto: TourPhoto | null = null

  for (const record of publicImages) {
    const folder = record.folder.toLowerCase()
    const filename = record.filename
    const photo: TourPhoto = {
      id: `${folder}-${filename}`,
      src: record.url,
      filename,
      folder,
      label: folder.toUpperCase(),
    }

    const lowerName = filename.toLowerCase()
    if (lowerName.includes('profile') || lowerName.includes('abuloc')) {
      profilePhoto = { ...photo, label: 'PROFILE' }
    } else if (
      lowerName.includes('planet-earth') ||
      lowerName.startsWith('earth.')
    ) {
      heroPlanetPhoto = { ...photo, label: 'LANDING' }
    } else if (lowerName.startsWith('universe.')) {
      universeBgPhoto = { ...photo, label: 'UNIVERSE' }
    } else if (folder === 'certificates') {
      certificatePhotos.push(photo)
    } else if (KNOWN_COMPANY_FOLDERS.has(folder)) {
      byCompany[folder].push(photo)
    } else {
      extra.push(photo)
    }
  }

  return {
    byCompany,
    extra,
    certificatePhotos,
    profilePhoto,
    heroPlanetPhoto,
    universeBgPhoto,
  }
}

const {
  byCompany,
  extra,
  certificatePhotos,
  profilePhoto,
  heroPlanetPhoto,
  universeBgPhoto,
} = parseImagesByFolder()

export const PROFILE_PHOTO: TourPhoto | null = profilePhoto
export const HERO_PLANET_PHOTO: TourPhoto | null = heroPlanetPhoto
export const UNIVERSE_BG_PHOTO: TourPhoto | null = universeBgPhoto

export const JOURNAL_OVERVIEW = {
  program: 'Third-Year Bachelor of Science in Information Technology (BSIT)',
  title: 'Educational Company Visit and Learning Experiences',
  heroLine1: 'Greetings, Human',
  heroLine2: '',
  summary:
    'As a third-year Information Technology student, our educational company visit provided me with an opportunity to learn how IT knowledge and skills are applied in real-world industries and government offices. Through our visits to Jairosoft, Active Systems Software Inc., Central 911, and the Public Safety and Security Office (PSSO), I gained a better understanding of how technology supports software development, business operations, emergency response, and public safety. These experiences helped me appreciate the importance of technical knowledge, teamwork, problem-solving, and professionalism in preparing for my future career in the IT industry.',
}

export const ABOUT_ME = {
  role: 'HAIKO JAY ABULOC',
  focus: 'IT STUDENT',
  quote:
    '“We learn to bridge classroom theory with systems built to serve people at scale.”',
  bioPrimary:
    'I am a third-year Bachelor of Science in Information Technology (BSIT) student building modern web applications across TypeScript, React, Next.js, Tailwind CSS, PHP, Python, MySQL, and Firebase.',
  bioSecondary:
    'During our educational tour across Davao City, I documented how engineering teams, business solution providers, emergency dispatchers, and city security operations rely on resilient software, clean data, and teamwork.',
}

export const COMPANY_VISITS: CompanyVisit[] = [
  {
    id: 'jairosoft',
    elementCode: 'ELEMENT // 01',
    index: '01',
    name: 'Jairosoft',
    organizationTag: 'Software Engineering & AI',
    domain: 'jairosoft.com',
    url: 'https://jairosoft.com',
    sector: 'Enterprise Software & Agile Delivery',
    accentHex: '#2EE6D6',
    glowRgba: 'rgba(46, 230, 214, 0.22)',
    badgeClass: 'bg-[#2EE6D6]/15 text-[#7BF4EA] border-[#2EE6D6]/35',
    borderClass: 'hover:border-[#2EE6D6]/45',
    textAccentClass: 'text-[#2EE6D6]',
    journalText:
      'During our first company visit to Jairosoft, I learned about the different technology services they provide, including software development, low-code and no-code development, digital experience platforms, platform engineering, and artificial intelligence and machine learning. I also learned about their use of Agile software development methodology, which involves working in stages, continuously improving the product, and adapting to changing client requirements. As a third-year IT student, this visit helped me understand how the programming and software development concepts we study in school are applied in professional projects. I realized that developing software is not only about writing code but also about designing reliable systems, understanding user needs, testing applications, and collaborating with a team to deliver quality solutions.',
    systemsObserved: [
      'Software Development',
      'Low-Code & No-Code',
      'Digital Experience Platforms',
      'Platform Engineering',
      'AI & Machine Learning',
      'Agile Methodology',
    ],
    slotTarget: 6,
    photos: byCompany.jairosoft,
  },
  {
    id: 'activesystems',
    elementCode: 'ELEMENT // 02',
    index: '02',
    name: 'Active Systems Software Inc.',
    organizationTag: 'Business Solutions & IT Infrastructure',
    domain: 'activesystems.ph',
    url: 'https://activesystems.ph',
    sector: 'ERP Platforms & Managed IT',
    accentHex: '#A78BFA',
    glowRgba: 'rgba(167, 139, 250, 0.22)',
    badgeClass: 'bg-[#A78BFA]/15 text-[#C4B5FD] border-[#A78BFA]/35',
    borderClass: 'hover:border-[#A78BFA]/45',
    textAccentClass: 'text-[#A78BFA]',
    journalText:
      'During our second company visit to Active Systems Software Inc., I learned how information technology is used to improve business operations through integrated software solutions. The company develops business management systems such as ActiveOne, which helps organizations manage accounting, inventory, sales, and other business processes. I also learned that the company provides IT services such as hardware and operating system configuration, network management installation, computer servicing, technical support, and software training. This visit helped me understand the importance of database management, system development, networking, and technical support in the IT industry. I realized that IT professionals play an important role in helping businesses become more organized, efficient, and productive through the proper use of technology.',
    systemsObserved: [
      'ActiveOne Business System',
      'Accounting & Inventory ERP',
      'Database Management',
      'Network Management',
      'OS & Hardware Configuration',
      'Technical Support & Training',
    ],
    slotTarget: 6,
    photos: byCompany.activesystems,
  },
  {
    id: 'central911',
    elementCode: 'ELEMENT // 03',
    index: '03',
    name: 'Central 911 Emergency Response Center',
    organizationTag: 'City Government of Davao',
    domain: 'davaocity.gov.ph',
    url: 'https://davaocity.gov.ph',
    sector: 'Mission-Critical Dispatch & GIS',
    accentHex: '#FB7185',
    glowRgba: 'rgba(251, 113, 133, 0.22)',
    badgeClass: 'bg-[#FB7185]/15 text-[#FDA4AF] border-[#FB7185]/35',
    borderClass: 'hover:border-[#FB7185]/45',
    textAccentClass: 'text-[#FB7185]',
    journalText:
      "During our third visit to the Davao City Central 911 Emergency Response Center, I learned how technology is used to support emergency services and protect the lives of people in the community. Central 911 provides emergency assistance, including medical response, search and rescue, fire suppression, and coordination with other emergency agencies. I learned that the center uses an integrated system to connect residents who need assistance with the nearest emergency responders. As an IT student, I found this visit meaningful because it showed how communication systems, geographic information systems (GIS), information management, and reliable technology can contribute to faster and more organized emergency response. I realized that IT is not only used in businesses and offices but also plays a vital role in public service, where system reliability and accurate information can make a significant difference in people's lives.",
    systemsObserved: [
      'Integrated Dispatch Systems',
      'Geographic Information Systems (GIS)',
      'Emergency Communications',
      'Information Management',
      'High-Reliability Infrastructure',
      'Multi-Agency Coordination',
    ],
    slotTarget: 6,
    photos: byCompany.central911,
  },
  {
    id: 'psso',
    elementCode: 'ELEMENT // 04',
    index: '04',
    name: 'Public Safety and Security Office (PSSO)',
    organizationTag: 'City Government of Davao',
    domain: 'davaocity.gov.ph',
    url: 'https://davaocity.gov.ph',
    sector: 'Civic Surveillance & Information Security',
    accentHex: '#FBBF24',
    glowRgba: 'rgba(251, 191, 36, 0.22)',
    badgeClass: 'bg-[#FBBF24]/15 text-[#FDE68A] border-[#FBBF24]/35',
    borderClass: 'hover:border-[#FBBF24]/45',
    textAccentClass: 'text-[#FBBF24]',
    journalText:
      'During our fourth company visit to the Public Safety and Security Office (PSSO) of Davao City, I learned about the important role of technology in maintaining peace, order, and public safety. The PSSO serves as a coordinating center for various safety and security operations in the city. One of its important functions is the real-time monitoring of CCTV cameras in major intersections, public areas, and designated security zones. I learned how surveillance systems, communication technology, and information sharing help authorities monitor situations and coordinate their responses effectively. As a third-year IT student, this visit gave me a better understanding of how computer networks, CCTV systems, data management, and information security are applied in government operations. I also realized the importance of protecting sensitive information and maintaining reliable systems, especially when technology is used for public safety and security.',
    systemsObserved: [
      'Real-Time CCTV Monitoring',
      'Citywide Computer Networks',
      'Data Management',
      'Information Security',
      'Communication Technology',
      'Operations Coordination',
    ],
    slotTarget: 6,
    photos: byCompany.psso,
  },
]

export const EXTRA_ARCHIVE_PHOTOS: TourPhoto[] = extra

export const TECH_STACK: TechItem[] = [
  {
    id: 'js',
    name: 'JavaScript',
    shortCode: 'JS',
    category: 'Frontend',
    role: 'Dynamic Web Language',
    tourConnection:
      'Powers interactive browser behavior, event handling, and client-side application logic.',
    accentHex: '#FACC15',
  },
  {
    id: 'ts',
    name: 'TypeScript',
    shortCode: 'TS',
    category: 'Frontend',
    role: 'Typed JavaScript Architecture',
    tourConnection:
      'Ensures predictable data models and safer UI state—essential for reliable enterprise & civic software.',
    accentHex: '#38BDF8',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    shortCode: 'TW',
    category: 'Frontend',
    role: 'Utility-First Design System',
    tourConnection:
      'Rapidly builds responsive dashboards, spatial layouts, and consistent component interfaces.',
    accentHex: '#2EE6D6',
  },
  {
    id: 'react',
    name: 'React',
    shortCode: 'RE',
    category: 'Frontend',
    role: 'Component UI Engine',
    tourConnection:
      'Powers interactive views, live filtering, and modular digital experience platforms.',
    accentHex: '#60A5FA',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    shortCode: 'NX',
    category: 'Frontend',
    role: 'Full-Stack React Framework',
    tourConnection:
      'Supports server rendering, structured routing, and production-grade web applications.',
    accentHex: '#E2E8F0',
  },
  {
    id: 'java',
    name: 'Java',
    shortCode: 'JAVA',
    category: 'Backend',
    role: 'Object-Oriented Enterprise Stack',
    tourConnection:
      'Builds structured, strongly typed backend services and desktop/enterprise business software.',
    accentHex: '#F97316',
  },
  {
    id: 'php',
    name: 'PHP',
    shortCode: 'PHP',
    category: 'Backend',
    role: 'Server-Side Web Logic',
    tourConnection:
      'Drives business web portals, accounting/inventory workflows, and server-rendered APIs.',
    accentHex: '#A78BFA',
  },
  {
    id: 'python',
    name: 'Python',
    shortCode: 'PY',
    category: 'Backend',
    role: 'Automation, Backend & AI/ML',
    tourConnection:
      'Bridges backend scripting, data processing, and AI/ML experimentation seen in modern studios.',
    accentHex: '#FBBF24',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    shortCode: 'SQL',
    category: 'Data & Cloud',
    role: 'Relational Database Engine',
    tourConnection:
      'Structures transactional records for sales, inventory, dispatch logs, and government operations.',
    accentHex: '#FB923C',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    shortCode: 'FB',
    category: 'Data & Cloud',
    role: 'Realtime Cloud & Auth Platform',
    tourConnection:
      'Enables instant data synchronization, authentication, and scalable cloud-hosted apps.',
    accentHex: '#FB7185',
  },
]

export const OVERALL_REFLECTION = {
  heading: 'Overall Reflection',
  text: 'Overall, our educational company visit was a valuable learning experience because it allowed me to see how the knowledge and skills I am developing as an Information Technology student are applied in different professional environments. Each company and government office demonstrated a different use of technology, from software development and business management systems to emergency communication and public safety monitoring. These visits helped me understand that being an IT professional requires more than technical skills; it also requires critical thinking, adaptability, teamwork, communication, and responsibility. The experience motivated me to continue improving my knowledge in programming, networking, database management, and system administration so that I can become a competent IT professional in the future.',
  pillars: [
    'Critical Thinking',
    'Adaptability',
    'Teamwork',
    'Communication',
    'Responsibility',
  ],
  focusAreas: [
    'Programming',
    'Networking',
    'Database Management',
    'System Administration',
  ],
}

const CURATED_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cisco-networking-basics',
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    recipient: 'Haiko Jay Abuloc',
    completionDate: '26 May 2026',
    credentialId: '50d01ce9-bb48-4faa-bf4b-ea411ada8763',
    imageSrc: '/images/certificates/certificates1_918a7a10.webp',
  },
]

function formatCertificateTitle(filename: string): string {
  const withoutExt = filename.replace(/\.[^.]+$/, '')
  const cleaned = withoutExt.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim()
  if (!cleaned) return 'Certificate'
  return cleaned.replace(/\b\w/g, (char) => char.toUpperCase())
}

const curatedSrcSet = new Set(
  CURATED_CERTIFICATES.map((item) => item.imageSrc),
)

export const INITIAL_CERTIFICATES: CertificateItem[] = [
  ...CURATED_CERTIFICATES,
  ...certificatePhotos
    .filter((photo) => !curatedSrcSet.has(photo.src))
    .map((photo) => ({
      id: photo.id,
      title: formatCertificateTitle(photo.filename),
      issuer: 'Certification',
      recipient: 'Haiko Jay Abuloc',
      completionDate: 'Verified',
      imageSrc: photo.src,
    })),
]

export type SocialPlatform = 'linkedin' | 'github' | 'facebook'

export interface SocialLinkItem {
  id: SocialPlatform
  name: string
  handle: string
  url: string
  accentHex: string
}

export const CONTACT_INFO = {
  heading: "Let's Connect & Collaborate",
  subtitle:
    'Open to IT internships, web development collaborations, and networking engineering conversations. Send a message directly to my inbox or connect through my social profiles.',
  email: 'haikoooojay@gmail.com',
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'in/haiko-jay-abuloc',
    url: 'https://www.linkedin.com/in/haiko-jay-abuloc-834205383/',
    accentHex: '#38BDF8',
  },
  {
    id: 'github',
    name: 'GitHub',
    handle: '@Haikyuuuux',
    url: 'https://github.com/Haikyuuuux',
    accentHex: '#A78BFA',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    handle: 'haiko.abuloc',
    url: 'https://www.facebook.com/haikyuuuux/',
    accentHex: '#60A5FA',
  },
]

