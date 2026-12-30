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
export type Intro = { eyebrow: string; heading: string; lead?: string; link?: Link };

const shotCaption = 'Screenshot of Everclass ERP in a demo school. All names and figures are fictional.';

// Real screenshots ----------------------------------------------------------
// Captured on 30 December 2026 from a local copy of school-erp main b4ef388 with
// its fictional demo school. Every name and figure is fictional demo data.
// These replace the 5 November set; owner approval of the new set is pending.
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
    narrow: { src: '/images/product/overview-phone.webp', width: 640, height: 590 },
    alt: 'Everclass ERP administrator overview for a demo school, with tabs for Today, Attendance, Academics and Parents. The Attendance tab shows 93.7% attendance this month, a four-week heatmap and attendance by day of the week.',
    caption: shotCaption,
    frame: 'browser',
    bar: 'School overview',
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
} satisfies Record<string, Shot>;

export type Photo = { src: string; width: number; height: number; alt: string; caption: string };
const photoCaption = 'Illustrative image. The people shown are not real staff, guardians or students.';

export const admissionPhoto: Photo = {
  src: '/images/product/admissions-desk.webp',
  width: 1000,
  height: 750,
  alt: 'Illustration of a school office: a staff member at the front desk helps a parent and her young daughter fill in admission papers.',
  caption: photoCaption,
};

export const teamPhoto: Photo = {
  src: '/images/product/school-team.webp',
  width: 1000,
  height: 666,
  alt: 'Illustration of a teacher with a tablet, a principal at a laptop, and a guardian with a student, all looking at the school system together.',
  caption: photoCaption,
};

// Page metadata --------------------------------------------------------------
export const homeMeta = {
  description:
    'School administration for private schools in Telangana and Andhra Pradesh: admissions, attendance, assessments, report cards and a guardian portal in one connected record.',
};

// Homepage (GTM-WEBSITE-10, "Home C") ----------------------------------------
// The live homepage reads only this block, `homeMeta` and `shots`. The numbered
// sections below belong to the earlier V2 homepage and are no longer shown.
export const home = {
  caption: 'Screens are from a demo school. All names and figures are fictional.',
  opening: {
    heading: 'A clearer way to run your school',
    lead: 'Admissions, attendance, marks and report cards in one record, for private schools in Telangana and Andhra Pradesh.',
    primaryLabel: 'Request a demo',
    secondaryLabel: 'See how attendance works',
    image: {
      src: '/images/product/attendance-today.webp',
      width: 952,
      height: 948,
      narrow: { src: '/images/product/attendance-today-phone.webp', width: 716, height: 956 },
      alt: 'Attendance today card from the Everclass ERP overview: 82 present and 2 absent, then a separate Not taken yet list with Grade 5 B, Grade 7 A and Grade 10 A and their class teachers.',
    },
    caption: 'One morning in a demo school: 2 students absent, and 3 classes with no submitted register yet. All names and figures are fictional.',
  },
  roles: {
    heading: 'One school record, and each person sees their own part of it',
    items: [
      { title: 'Office', text: 'Decides admissions, places students in classes, assigns teachers, and controls what families can see.' },
      { title: 'Teachers', text: 'Take attendance and enter marks for the classes and subjects assigned to them, from a phone or a computer.' },
      { title: 'Guardians', text: 'See attendance, published report cards and notices for their own children only.' },
    ],
    linkLabel: 'See all twelve feature areas',
  },
  // One attendance morning in three screens. Report cards have their own section.
  story: {
    heading: 'Know who is absent, and which registers are missing',
    text: 'These are two different problems, so the office sees them separately.',
    terms: [
      { term: 'Absent', text: 'The student is marked absent in a register that has been submitted.' },
      { term: 'Attendance not taken', text: 'No register has been submitted for the class yet. It may be unopened or still a draft. No student is counted as absent because of it.' },
    ],
    steps: [
      {
        title: 'The teacher marks the register',
        text: 'On a phone or a computer, with each mark saved along the way. Every student needs a mark before the register can be submitted.',
        frame: 'phone',
        image: shots.register,
      },
      {
        title: 'The office finds what is missing',
        text: 'The Missing attendance report lists each class without a submitted register, and who it is waiting for. Grade 10 A is still a draft here.',
        frame: 'screen',
        image: {
          src: '/images/product/missing-attendance.webp',
          width: 1720,
          height: 1640,
          narrow: { src: '/images/product/missing-attendance-phone.webp', width: 716, height: 1328 },
          alt: 'Missing attendance report in Everclass ERP for 30 December 2026. Grade 10 A is a draft waiting for its class teacher. Grade 5 B and Grade 7 A are not taken, each with a link to take the register.',
        },
      },
      {
        title: 'The guardian sees recorded attendance',
        text: 'Once a register is submitted, guardians see it for their own child: days present, days absent and a monthly calendar.',
        frame: 'phone',
        image: {
          src: '/images/product/guardian-attendance.webp',
          width: 724,
          height: 1165,
          alt: 'Attendance for one demo child in the guardian portal: 97.4%, 148 days present and 4 absent, with a calendar for December 2026.',
        },
      },
    ],
  },
  heatmap: {
    heading: 'Spot a bad week early',
    text: 'The office sees four weeks of attendance at a glance, with days under 80% in red, and a list of students absent several school days in a row.',
    image: {
      src: '/images/product/attendance-heatmap.webp',
      width: 1276,
      height: 640,
      alt: 'Four-week attendance heatmap for a demo school. Darker blue means higher attendance, red means under 80%, and grey means no register was submitted.',
    },
  },
  publishing: {
    heading: 'Marks stay private until the school publishes',
    text: 'If a result is corrected later, guardians stop seeing the old report card until the office releases it again.',
    steps: [
      { title: 'Teacher enters marks', text: 'For assigned subjects only. Hidden from guardians.' },
      { title: 'Office finalises', text: 'The grading scale is fixed. Hidden from guardians.' },
      { title: 'Office previews', text: 'Check the report card first. Hidden from guardians.' },
      { title: 'Office publishes', text: 'Guardians can now open it in their portal.' },
    ],
  },
  limits: {
    heading: 'What it does not do today',
    text: 'We would rather tell you now than after a demo.',
    items: [
      'Collect fees or online payments',
      'Send WhatsApp, SMS or email by itself',
      'Work without an internet connection',
      'Issue transfer certificates or calculate ranks and GPA',
    ],
  },
  closing: { heading: 'See it with your own school in mind', label: 'Request a demo' },
};

// 01 Hero -------------------------------------------------------------------
export const hero = {
  eyebrow: 'Private schools in Telangana & Andhra Pradesh',
  heading: { lead: 'A clearer way to', accent: 'run your school.' },
  lead: 'From admission to published report cards, keep everyday school work connected. Administrators, teachers and guardians see information according to their roles.',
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
  eyebrow: 'From admission to results',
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
  eyebrow: string;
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
    eyebrow: 'Admissions and administration',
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
    eyebrow: 'Attendance and teacher work',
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

// 04 Publication band -------------------------------------------------------
export type PublicationStage = { who: string; action: string; visibility: string; live?: boolean };

export const publication = {
  eyebrow: 'Review before release',
  heading: 'Marks stay private until the school publishes',
  text: 'Teachers enter results. The office finalises the assessment, previews the report card and explicitly publishes it. Only then does it appear in the guardian portal. If a relevant correction is made later, the old publication is flagged for review.',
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
  eyebrow: 'Built around roles',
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
  eyebrow: 'What it covers today',
  heading: 'The everyday core of twelve connected areas',
  link: { href: '/features/#not-included', label: 'See what is not in the current product' },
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
  eyebrow: 'How it works for a school',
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
    text: 'Import students, guardians and placements from the Excel template. Every row is checked and problems are shown before anything is saved.',
  },
];

export const onboardingNote = {
  title: 'Works in the browser.',
  text: 'Use it on office computers and phones; it needs an internet connection. WhatsApp Assist prepares messages for consenting guardians, and staff send each one.',
};

// 08 FAQ --------------------------------------------------------------------
export type Faq = { q: string; a: string };

export const faqIntro: Intro = {
  eyebrow: 'Questions',
  heading: 'Clear answers about what it does today',
  link: { href: '/faq/#product-boundaries', label: 'Read all questions' },
};

export const homeFaqs: Faq[] = [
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
  {
    q: 'Does it handle fees and online payments?',
    a: 'No. Fees and online payment collection are not part of the current product.',
  },
];

// 09 Closing CTA ------------------------------------------------------------
export const closingCta = {
  heading: 'See how it fits your school',
  text: 'Start with a short demonstration, or tell us which two or three workflows matter most. We confirm what the current product covers before any proposal.',
  primaryLabel: 'Request a demo',
  secondaryLabel: 'Discuss your requirements',
};
