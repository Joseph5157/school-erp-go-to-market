// Shared site data. Product wording is taken from the verified feature
// catalogue (docs/product/feature-catalogue.md, areas M01–M12) and the
// client deck. Do not add capabilities here that the catalogue does not list.

export const site = {
  // Product name decided 2026-11-15. Logo files provided by the owner 2026-11-18
  // (brand/logos/); the mark is shown unchanged beside the name (LogoMark.astro).
  wordmark: 'Everclass ERP',
  // Chosen by the owner 2027-01-02. Not confirmed as a registered name: do not
  // add Pvt Ltd, LLP or a trademark sign.
  company: 'Everclass Technologies',
  titleSuffix: 'Everclass ERP (draft)',
};

// Enquiry number supplied by the owner on 2 January 2027, for calls and
// WhatsApp. scripts/check-site.mjs allows these two links only; change both
// files together.
export const phone = { href: 'tel:+918885736702', label: '88857 36702' };
export const whatsapp = {
  href: 'https://wa.me/918885736702?text=Hello%2C%20I%20would%20like%20a%20demo%20of%20Everclass%20ERP.',
  label: 'WhatsApp us',
};

export const nav = [
  { href: '/features/', label: 'Features' },
  { href: '/who-its-for/', label: 'Who it’s for' },
  { href: '/implementation/', label: 'Implementation' },
  { href: '/faq/', label: 'FAQ' },
  { href: '/contact/', label: 'Contact' },
];

export const pricingHref = '/#pricing';

export const demoHref = '/contact/#request-a-demo';
export const requirementsHref = '/contact/#discuss-your-requirements';

export type Area = {
  id: string;
  title: string;
  summary: string;
  users: string;
  points: string[];
};

export type AreaGroup = { slug: string; title: string; intro: string; areas: Area[] };

export const areaGroups: AreaGroup[] = [
  {
    slug: 'administration',
    title: 'School administration',
    intro: 'Dashboard, academic setup, admissions and teacher assignments.',
    areas: [
      {
        id: 'M01',
        title: 'Dashboard and school setup',
        summary: 'A clear starting point for daily school administration.',
        users: 'Office administrators',
        points: [
          'Overview in four tabs: today’s work, attendance, academics and parents',
          'Attention items, classes whose register is not taken yet, and setup progress',
          'School-at-a-glance figures for students, teachers, classes and guardian access',
          'School name, address, affiliation number and principal details',
          'Navigation and actions shown according to each account’s permissions',
        ],
      },
      {
        id: 'M02',
        title: 'Academic structure and calendar',
        summary: 'Organise the academic year before daily work begins.',
        users: 'Office administrators',
        points: [
          'Academic years, ordered terms, classes, sections and subjects',
          'Subject offerings scoped to a year, with section restrictions where needed',
          'Weekly instructional pattern with configurable Saturdays',
          'Holidays and additional working days, with safeguards once attendance exists',
        ],
      },
      {
        id: 'M03',
        title: 'Admissions and student records',
        summary: 'Take each applicant from application to enrolment.',
        users: 'Office administrators',
        points: [
          'Applicant registration with linked guardian relationships',
          'Accept or reject, then a separate step to enrol the student',
          'Dated enrolment by class and section, with placement history preserved',
          'Reason-required corrections to student details, with correction history kept',
        ],
      },
      {
        id: 'M04',
        title: 'Teacher accounts and assignments',
        summary: 'Give each teacher access that follows their teaching responsibilities.',
        users: 'Office administrators and assigned teachers',
        points: [
          'Teacher accounts with a temporary credential slip and password reset',
          'Dated class-teacher and subject-teacher assignments with handover history',
          'Assignment overview that flags missing or inactive holders',
          'A teacher home page showing attendance to take, marks to enter and today’s periods',
        ],
      },
    ],
  },
  {
    slug: 'daily-work',
    title: 'Daily academic work',
    intro: 'Attendance, assessments, report cards and weekly timetables.',
    areas: [
      {
        id: 'M05',
        title: 'Attendance management',
        summary: 'Record attendance and see the difference between absence and missing records.',
        users: 'Office administrators and authorised class teachers',
        points: [
          'Daily section register with Present and Absent and optional absence notes',
          'Each mark saved as a draft while the teacher works, then submission of the complete class roster',
          'Reports for daily absentees, missing attendance and students absent several days in a row',
          'Monthly section summaries and audited administrator corrections',
        ],
      },
      {
        id: 'M06',
        title: 'Assessments and report cards',
        summary: 'Control marks entry, approval and release to families.',
        users: 'Office administrators, assigned teachers and authorised guardians',
        points: [
          'Subject assessments with maximum marks and an optional pass mark',
          'Marks entry within assignment permissions; Marked Absent kept distinct from missing',
          'Marks saved as the teacher works, with a warning if someone else changed the same mark',
          'Grading scales frozen when an assessment is finalised',
          'Term report cards with class-teacher remarks, a preview, and release by the office',
        ],
      },
      {
        id: 'M07',
        title: 'Timetable management',
        summary: 'Maintain weekly section schedules and identify teacher clashes.',
        users: 'Office administrators and assigned teachers',
        points: [
          'Period definitions and a weekly grid for each section',
          'Day and week views for teachers, with a read-only view of any class',
          'Teachers taken from their dated subject assignments',
          'Checks for known teacher clashes when a slot is saved',
          'An issues report for clashes that arise after assignment changes',
        ],
      },
    ],
  },
  {
    slug: 'family',
    title: 'Family communication',
    intro: 'Guardian portal, notices, staff-assisted messages and school PDFs.',
    areas: [
      {
        id: 'M08',
        title: 'Guardian portal and family access',
        summary: 'Give families access to information about their own children.',
        users: 'Authorised guardians and office administrators',
        points: [
          'Administrator-created guardian login with a forced first password change',
          'One guardian account linked to more than one child where approved',
          'A list of guardians who have not signed in yet, so the office can follow up',
          'Submitted attendance summary and monthly calendar',
          'Published term report cards and download of the eligible report-card PDF',
        ],
      },
      {
        id: 'M09',
        title: 'Announcements and WhatsApp Assist',
        summary: 'Publish notices and prepare consent-based messages that staff send.',
        users: 'Office administrators and authorised guardians',
        points: [
          'Notices for the whole school, one class or one section',
          'Withdrawal of a published notice with a recorded reason',
          'Guardian WhatsApp consent records, rechecked before a message is prepared and before it is marked sent',
          'A message queue with prefilled WhatsApp links; staff send each message and record the outcome',
        ],
      },
      {
        id: 'M10',
        title: 'School documents',
        summary: 'Issue supported PDFs with traceable serial numbers and stored content.',
        users: 'Office administrators and authorised guardians',
        points: [
          'Bonafide certificate, report-card PDF and section attendance summary',
          'Serial numbers by document type and academic year',
          'Reprints from the stored copy without issuing a second record',
          'Latin and Telugu fonts bundled for PDF output',
        ],
      },
    ],
  },
  {
    slug: 'data-access',
    title: 'Data and access',
    intro: 'Excel onboarding, permissions and audit history.',
    areas: [
      {
        id: 'M11',
        title: 'Excel import and onboarding',
        summary: 'Review spreadsheet data before creating school records.',
        users: 'Authorised office administrators',
        points: [
          'Downloadable Excel template for students, guardians and placements, up to 300 students in each file',
          'Validation preview before anything is saved',
          'Warnings for possible duplicates and shared phone numbers',
          'Row and column problem messages, with a downloadable problem list',
        ],
      },
      {
        id: 'M12',
        title: 'Access control and audit',
        summary: 'Protect account access and keep the history of important actions.',
        users: 'Administrators, teachers and guardians within their permissions',
        points: [
          'Separate administrator, teacher and guardian access boundaries',
          'Sign-in throttling, lockout management and session time limits',
          'Security events and protected history for important records',
          'Installable on supported devices as an online-only web app (PWA)',
        ],
      },
    ],
  },
];

// Requests that need a separate decision, estimate or implementation.
// Source: catalogue "Current boundaries and future requests" and the sales FAQ.
export const boundaries = [
  { area: 'Fee collection and online payments', position: 'Not in the current product' },
  { area: 'Native Android or iOS apps, and student login', position: 'Not in the current product' },
  { area: 'Offline working', position: 'Not supported; the web app needs an internet connection' },
  { area: 'Automatic WhatsApp, SMS or email sending', position: 'Not supported; WhatsApp Assist messages are sent by staff' },
  { area: 'Bulk academic-year rollover', position: 'Planned, not implemented' },
  { area: 'Transfer certificates', position: 'Needs an agreed school format and separate scope' },
  { area: 'Ranks, GPA, weighting and board-specific rules', position: 'Needs a separate assessment policy decision' },
  { area: 'Transport, library, hostel, payroll and inventory', position: 'Outside the current product' },
  { area: 'One shared service for many schools', position: 'Not offered; each school has its own installation' },
];
