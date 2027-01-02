// GTM-WEBSITE-V2 homepage content model — the single source for homepage
// wording, including image descriptions and captions.
// Every claim restates a capability already listed in ./site.ts (areas
// M01–M12) or the existing draft copy. Do not add capabilities, figures,
// testimonials or customer names here.
//
// The hero, attendance and guardian visuals are real screenshots from the demo
// school (fictional data). The admission and roles visuals are AI-generated
// illustrative images of people (brochure cover; Gamma), captioned as such.

export type IconName =
  | 'admissions'
  | 'attendance'
  | 'teacher'
  | 'assessment'
  | 'report'
  | 'guardian'
  | 'notice'
  | 'setup';

export type Link = { href: string; label: string };
export type Intro = { heading: string; lead?: string; link?: Link };

const shotCaption = 'Screenshot of Everclass ERP in a demo school. All names and figures are fictional.';

// Real screenshots ----------------------------------------------------------
// Captured on 30 December 2026 from a local copy of school-erp main b4ef388 with
// its fictional demo school. Every name and figure is fictional demo data.
// These replace the 5 November set; owner approved the homepage screens 2026-12-30.
export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  frame: 'browser' | 'phone';
  bar?: string;
  narrow?: { src: string; width: number; height: number };
};

export const shots = {
  overview: {
    src: '/images/product/overview-desktop.webp',
    width: 1600,
    height: 1000,
    alt: 'Everclass ERP attendance overview for a demo school: attendance this month, a four-week heatmap and attendance by day of the week.',
    caption: shotCaption,
    frame: 'browser',
    bar: 'School overview',
  },
  missing: {
    src: '/images/product/missing-attendance.webp',
    width: 1720,
    height: 1640,
    narrow: { src: '/images/product/missing-attendance-phone.webp', width: 716, height: 1328 },
    alt: 'Missing attendance report in Everclass ERP for 30 December 2026. Grade 10 A is a draft waiting for its class teacher. Grade 5 B and Grade 7 A are not taken, each with a link to take the register.',
    caption: shotCaption,
    frame: 'browser',
    bar: 'Attendance reports',
  },
  register: {
    src: '/images/product/attendance-register.webp',
    width: 640,
    height: 1385,
    alt: 'Teacher attendance register for Grade 10 A on a phone, still in draft: 2 students unmarked, 7 present and 1 absent, with each mark shown as saved and a bar reminding the teacher to mark everyone before submitting.',
    caption: shotCaption,
    frame: 'phone',
  },
  guardian: {
    src: '/images/product/guardian-home.webp',
    width: 640,
    height: 1385,
    alt: 'Guardian portal on a phone: a demo child’s attendance of 97.4%, a link to the latest Term 1 report card, and the latest school notices.',
    caption: shotCaption,
    frame: 'phone',
  },
  // Phone hero: the same guardian screen, cropped by CSS to its top card.
  guardianTop: {
    src: '/images/product/guardian-home.webp',
    width: 640,
    height: 1385,
    alt: 'Guardian portal on a phone: a demo child’s attendance of 97.4% and a link to the latest Term 1 report card.',
    caption: shotCaption,
    frame: 'phone',
  },
} satisfies Record<string, Shot>;


// Page metadata --------------------------------------------------------------
export const homeMeta = {
  description:
    'School management software for private schools in Andhra Pradesh: admissions, attendance, assessments, report cards and a guardian portal in one connected record.',
};

// 01 Hero -------------------------------------------------------------------
export const hero = {
  // The first screen names the category and region in plain words: most
  // competitors do (research/competitors/website-design-review.md).
  eyebrow: 'For Andhra Pradesh',
  heading: 'School management software for private schools',
  lead: 'Marks stay private until your school publishes them. Absent students and registers not yet taken are shown separately.',
  // Left out on phones to keep the first screen short.
  leadMore: 'From admission to report cards, everyday school work stays connected.',
  primaryLabel: 'Request a demo',
  secondary: { href: '/features/', label: 'Explore the features' },
  note: 'A dedicated installation, configured for each school’s classes, terms and policies.',
  // Floating chips beside the hero screenshot (wide screens only). Each one
  // restates a capability already described on the site.
  chipsLabel: 'Key controls',
  chips: [
    { icon: 'attendance' as IconName, title: 'Attendance', text: 'Draft, then submitted' },
    { icon: 'report' as IconName, title: 'Report cards', text: 'Visible after publishing' },
    { icon: 'guardian' as IconName, title: 'Guardian access', text: 'Approved by the school' },
  ],
};

// 02 School-day strip ------------------------------------------------------
export type DayStage = { step: string; title: string; text: string; state: string; icon: IconName };

export const schoolDayIntro: Intro = {
  heading: 'Follow each student through one record',
  lead: 'Three moments in a school year, each with a clear state. Guardians see records only after the school grants access or publishes results.',
  link: { href: '/features/', label: 'See every feature area' },
};

export const schoolDay: DayStage[] = [
  {
    step: '01',
    title: 'Admission',
    text: 'The office records the applicant and linked guardians, decides the application, then enrols the student in a class and section.',
    state: 'Accepted, then enrolled',
    icon: 'admissions',
  },
  {
    step: '02',
    title: 'Daily work',
    text: 'Class teachers submit the complete attendance register. Assigned teachers enter marks for their own subjects.',
    state: 'Register submitted',
    icon: 'attendance',
  },
  {
    step: '03',
    title: 'Published result',
    text: 'The office finalises and previews the report card, then publishes it. Only then can the guardian open it.',
    state: 'Visible after publication',
    icon: 'report',
  },
];

// 03 Image-led feature splits ---------------------------------------------
export type Feature = {
  id: string;
  heading: string;
  text: string;
  checks: string[];
  link: Link;
  scene: 'admission' | 'register';
  reverse?: boolean;
  tone?: 'white' | 'pale';
};

export const features: Feature[] = [
  {
    id: 'v2-admin-heading',
    heading: 'Every admission decided, every placement kept',
    text: 'The office registers each applicant with linked guardians, records an explicit decision, then enrols the student by class and section. Corrections need a reason, and history is kept.',
    checks: [
      'Applicant registration with linked guardian relationships',
      'Accept or reject, then a separate dated enrolment step',
      'Placement history preserved when a student moves section',
      'Dated class-teacher and subject-teacher assignments',
    ],
    link: { href: '/features/#administration', label: 'Read about school administration' },
    scene: 'admission',
  },
  {
    id: 'v2-daily-heading',
    heading: 'Know what is recorded, and what is still missing',
    text: 'Class teachers keep a draft register, then submit the complete roster. The office sees recorded absences and registers that have not been submitted as two different things.',
    checks: [
      'Daily section register with Present, Absent and optional notes',
      'Reports for daily absentees, missing attendance and students absent several days in a row',
      'A teacher home page showing attendance to take, marks to enter and today’s periods',
      'Marks entry limited to each teacher’s assigned subjects',
    ],
    link: { href: '/features/#daily-work', label: 'Read about daily academic work' },
    scene: 'register',
    reverse: true,
    tone: 'pale',
  },
];

// Shown under the register, beside the Missing attendance screen.
export const missingAttendance = {
  heading: 'Two different problems, shown separately',
  terms: [
    { term: 'Absent', text: 'The student is marked absent in a register that has been submitted.' },
    { term: 'Attendance not taken', text: 'No register has been submitted for the class yet. It may be unopened or still a draft. No student is counted as absent because of it.' },
  ],
  text: 'The Missing attendance report lists each class and who it is waiting for.',
};

// 04 Publication band -------------------------------------------------------
export type PublicationStage = { who: string; action: string; visibility: string; live?: boolean };

export const publication = {
  heading: 'Marks stay private until the school publishes',
  text: 'Teachers enter results. The office finalises the assessment, previews the report card and explicitly publishes it. Only then does it appear in the guardian portal. If a result is corrected later, guardians stop seeing the old report card until the office releases it again.',
  listLabel: 'Report card publication stages',
  stepLabel: 'Step',
  link: { href: '/features/#daily-work', label: 'Read about assessments and report cards' },
};

export const publicationStages: PublicationStage[] = [
  { who: 'Teacher', action: 'Enters marks and class-teacher remarks', visibility: 'Not visible to guardians' },
  { who: 'Office', action: 'Finalises the assessment; the grading scale is frozen', visibility: 'Not visible to guardians' },
  { who: 'Office', action: 'Previews the term report card', visibility: 'Not visible to guardians' },
  { who: 'Office', action: 'Publishes the report card', visibility: 'Visible in the guardian portal', live: true },
];

// 05 Roles ------------------------------------------------------------------
export type RolePreview = { role: string; title: string; lines: [string, string]; icon: IconName };

export const rolesIntro: Intro = {
  heading: 'The right work for each person',
  lead: 'Each account sees navigation, actions and records according to its role and assignments.',
  link: { href: '/who-its-for/', label: 'See who it’s for' },
};

export const roles: RolePreview[] = [
  {
    role: 'Administrator',
    title: 'Coordinate the school',
    lines: [
      'Set up years, classes and subjects, decide admissions and assign teachers.',
      'Check attendance and assessment progress, and control what is published.',
    ],
    icon: 'setup',
  },
  {
    role: 'Teacher',
    title: 'Focus on assigned classes',
    lines: [
      'See the day’s work, assigned students and configured timetable periods.',
      'Take class attendance and enter marks for assigned subjects.',
    ],
    icon: 'teacher',
  },
  {
    role: 'Guardian',
    title: 'See their own children',
    lines: [
      'Sign in to view only the children the school has approved access for.',
      'Read submitted attendance, published report cards and relevant notices.',
    ],
    icon: 'guardian',
  },
];

// 06 Capability grid --------------------------------------------------------
export type Capability = { title: string; text: string; icon: IconName; href: string };

export const capabilitiesIntro: Intro = {
  heading: 'The everyday core of twelve connected areas',
  link: { href: '/features/#not-included', label: 'See what is not in the current product' },
};

// Said here, before a school asks (GTM-RESEARCH-02). No date: fees are in
// development and the owner has not approved one.
export const feesNote = {
  title: 'Fees are not included today.',
  text: 'Keep your present fee register or software, and use Everclass for admissions, attendance, marks and report cards.',
};

// Dark call-to-action card that closes the capability grid.
export const capabilitiesCta = {
  heading: 'See how it fits your school',
  text: 'Start with a short demonstration of the workflows that matter most to you.',
  label: 'Request a demo',
};

export const capabilities: Capability[] = [
  { title: 'Admissions', text: 'Applicants, explicit decisions and dated enrolment', icon: 'admissions', href: '/features/#administration' },
  { title: 'Attendance', text: 'Draft and submitted registers; absence kept distinct from missing records', icon: 'attendance', href: '/features/#daily-work' },
  { title: 'Teacher workflows', text: 'Dated assignments, a teacher home page, and day and week timetables', icon: 'teacher', href: '/features/#administration' },
  { title: 'Assessments', text: 'Maximum marks, optional pass marks, Marked Absent, frozen grading scales', icon: 'assessment', href: '/features/#daily-work' },
  { title: 'Report cards', text: 'Class-teacher remarks, preview and explicit publication', icon: 'report', href: '/features/#daily-work' },
  { title: 'Guardian portal', text: 'School-approved access to each child’s released records', icon: 'guardian', href: '/features/#family' },
  { title: 'Notices and messages', text: 'School, class or section notices; staff-sent WhatsApp Assist', icon: 'notice', href: '/features/#family' },
  { title: 'School setup', text: 'Terms, sections, calendar, Excel import and access control', icon: 'setup', href: '/features/#data-access' },
];

// 07 Implementation ---------------------------------------------------------
export type OnboardStep = { title: string; text: string };

export const onboardingIntro: Intro = {
  heading: 'Practical from the first term',
  lead: 'Set up around your school’s structure, then bring in your existing records.',
  link: { href: '/implementation/', label: 'See the implementation process' },
};

export const onboarding: OnboardStep[] = [
  {
    title: 'Your own installation',
    text: 'Each school has its own installation. Scope is agreed in writing, separating what the product already does from any custom work.',
  },
  {
    title: 'Configured for your school',
    text: 'Academic year, terms, classes, subjects, weekly pattern, holidays and grading scales are set up before daily work begins.',
  },
  {
    title: 'Start from your spreadsheets',
    text: 'Import students, guardians and placements from the Excel template, up to 300 students in each file. Every row is checked and problems are shown before anything is saved.',
  },
];

export const onboardingNote = {
  title: 'Works in the browser.',
  text: 'Use it on office computers and phones; it needs an internet connection. WhatsApp Assist prepares messages for consenting guardians, and staff send each one.',
};

// Pricing ------------------------------------------------------------------
// Explains the model only (sales/pricing/pricing-framework.md, C1-C6). No
// amounts: the owner has not approved any.
export const pricingIntro: Intro = {
  heading: 'How pricing works',
  lead: 'Contact us for pricing. You get a written quotation for your school, with each part shown separately.',
};

export const pricingParts = [
  { when: 'One time', title: 'Setup', text: 'Setting up your school’s installation, importing your first records and training your staff.' },
  { when: 'Every year', title: 'Support and maintenance', text: 'Help for your staff and updates to keep the system running. Starts after setup.' },
  { when: 'Shown separately', title: 'Hosting', text: 'The cost of the server your installation runs on. Your proposal says what it costs and who pays for it.' },
  { when: 'Only if you need it', title: 'Extra work', text: 'Anything new built for your school. It is written down and quoted before work starts.' },
];

export const pricingNote = {
  title: 'What changes the amount?',
  text: 'Mainly the number of students, the condition of your current records, the training you need and how you want it hosted.',
  callLabel: 'Call for pricing',
};

// 08 FAQ --------------------------------------------------------------------
export type Faq = { q: string; a: string };

export const faqIntro: Intro = {
  heading: 'Clear answers about what it does today',
  link: { href: '/faq/#product-boundaries', label: 'Read all questions' },
};

export const homeFaqs: Faq[] = [
  {
    q: 'Does it handle fees and online payments?',
    a: 'Not today. Fee collection, receipts and online payments are not part of the product. Your school can keep its present fee register or software and use Everclass for admissions, attendance, marks and report cards.',
  },
  {
    q: 'Is it one shared service used by many schools?',
    a: 'No. Each school has its own installation, configured for that school.',
  },
  {
    q: 'When can guardians see marks and report cards?',
    a: 'Only after the office finalises the assessment, previews the report card and publishes it. Until then, marks are not visible in the guardian portal.',
  },
  {
    q: 'Does it send WhatsApp, SMS or email messages by itself?',
    a: 'No. WhatsApp Assist prepares messages for guardians who have consented. A member of staff opens each prefilled message in WhatsApp and sends it.',
  },
  {
    q: 'Is there a mobile app? Does it work offline?',
    a: 'There is no native Android or iOS app. It works in the phone’s browser and can be added to the home screen on supported devices. It needs an internet connection.',
  },
];

// 09 Closing CTA ------------------------------------------------------------
export const closingCta = {
  heading: 'See how it fits your school',
  text: 'Start with a short demonstration, or tell us which two or three workflows matter most. We confirm what the current product covers before any proposal.',
  primaryLabel: 'Request a demo',
  secondaryLabel: 'Discuss your requirements',
};
