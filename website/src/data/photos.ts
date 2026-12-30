// Every photo of people or schools on the site. These five are TEMPORARY stock
// photos. To replace one, add the new file to public/images/ and change its
// entry here; the pages need no edits. Sources: photo-originals/README.md.
export type Photo = { src: string; width: number; height: number; alt: string; caption: string };
const peopleCaption = 'Temporary stock photo. The people shown have no connection with Everclass ERP.';

export const schoolPhoto: Photo = {
  src: '/images/stock/classroom.webp',
  width: 1080,
  height: 720,
  alt: 'Bright, empty classroom with rows of wooden desks, a green chalkboard and a wall screen.',
  caption: 'Temporary stock photo. Not a school that uses Everclass ERP.',
};

export const admissionPhoto: Photo = {
  src: '/images/stock/admissions.webp',
  width: 1080,
  height: 720,
  alt: 'Woman in a cream jacket sitting at an office desk with a laptop and a plant.',
  caption: peopleCaption,
};

export const teacherPhoto: Photo = {
  src: '/images/stock/teacher.webp',
  width: 1080,
  height: 720,
  alt: 'Man with glasses and a beard holding a black book against a plain wall.',
  caption: peopleCaption,
};

export const guardianPhoto: Photo = {
  src: '/images/stock/guardian.webp',
  width: 1080,
  height: 720,
  alt: 'Woman in a dark blue shawl reading her phone outdoors, with palm trees behind her.',
  caption: peopleCaption,
};

export const meetingPhoto: Photo = {
  src: '/images/stock/meeting.webp',
  width: 1080,
  height: 720,
  alt: 'Four people around a table going over printed charts and papers.',
  caption: peopleCaption,
};
