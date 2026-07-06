/**
 * Copyright-free photography from Unsplash (Unsplash License).
 * @see https://unsplash.com/license
 */
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const IMAGES = {
  homeHero: u("photo-1511578314322-379afb476865", 2200),
  masterclassHero: u("photo-1556761175-b413da4baf72", 2000),
  masterclassWorkshop: u("photo-1524178232363-1fb2b075b655", 1400),
  masterclassNotes: u("photo-1450101499163-c8848c66ca85", 1200),
  masterclassAudience: u("photo-1522202176988-66273c2fd55f", 1400),
  seminarHero: u("photo-1556761175-5973dc0f32e7", 2000),
  seminarNetworking: u("photo-1560439514-4e9645039924", 1400),
  seminarAudience: u("photo-1517245386807-bb43f82c33c4", 1400),
  golfHero: u("photo-1535131749006-b7f58c99034b", 2200),
  golfGreen: u("photo-1752079304499-b5ad6bd0bd15", 1400),
  golfClubhouse: u("photo-1582719478250-c89cae4dc85b", 1400),
  charityHands: u("photo-1488521787991-ed7bbaae773c", 1200),
  charitySupport: u("photo-1488521787991-ed7bbaae773c", 1200),
  dentalPractice: u("photo-1609840114035-3c981b782dfe", 1400),
  dentalChair: u("photo-1576091160399-112ba8d25d1d", 1400),
  dentalTeam: u("photo-1606811971618-4486d14f3f99", 1200),
  financeDesk: u("photo-1554224155-6726b3ff858f", 1400),
  handshake: u("photo-1521791136064-7986c2920216", 1400),
  hotelVenue: u("photo-1566073771259-6a8506099945", 1400),
  officeEditorial: u("photo-1497366216548-37526070297c", 1400),
  teamCollaboration: u("photo-1522071820081-009f0129c71c", 1400),
  londonSkyline: u("photo-1513635269975-59663e0ac1ad", 1600),
  birminghamCity: u("photo-1544540178-0d9c359b84a3", 1400),
  cardMasterclass: u("photo-1524178232363-1fb2b075b655", 900),
  cardSeminar: u("photo-1517245386807-bb43f82c33c4", 900),
  cardGolf: u("photo-1535131749006-b7f58c99034b", 900),
  curriculumBreak: u("photo-1454165804606-c3d57bc86b40", 1400),
  leadership: u("photo-1552664730-d307ca884978", 1400),
} as const;

export type ImageKey = keyof typeof IMAGES;
