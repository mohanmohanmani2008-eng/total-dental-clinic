export const CLINIC_NAME = 'TOTAL DENTAL CLINIC';
export const WHATSAPP_NUMBER = '919629895600';
export const WHATSAPP_DISPLAY = '+91 9629895600';

export const TREATMENT_OPTIONS = [
  'Teeth Cleaning',
  'Teeth Whitening',
  'Root Canal Treatment',
  'Dental Implants',
  'Braces & Orthodontics',
  'Tooth Extraction',
  'Cosmetic Dentistry',
  'General Consultation',
] as const;

export type TreatmentName = (typeof TREATMENT_OPTIONS)[number];

export interface TreatmentItem {
  index: string;
  name: TreatmentName;
  category: string;
  summary: string;
  focus: string;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    index: '01',
    name: 'Teeth Cleaning',
    category: 'Preventive Hygiene',
    summary:
      'Gentle ultrasonic scaling, plaque removal, and enamel polishing to keep gums healthy and prevent decay.',
    focus: 'Recommended every six months',
  },
  {
    index: '02',
    name: 'Teeth Whitening',
    category: 'Brightening Care',
    summary:
      'Clinically supervised shade brightening engineered to lift deep surface stains while protecting tooth sensitivity.',
    focus: 'Controlled clinical shade elevation',
  },
  {
    index: '03',
    name: 'Root Canal Treatment',
    category: 'Endodontic Therapy',
    summary:
      'Precision rotary endodontic care under local comfort protocols to preserve natural teeth and relieve pain.',
    focus: 'Digital apex & X-ray guided',
  },
  {
    index: '04',
    name: 'Dental Implants',
    category: 'Restorative Surgery',
    summary:
      'Biocompatible titanium implant placement guided by 3D CBCT bone mapping for stable, natural-feeling teeth.',
    focus: '3D CBCT surgical planning',
  },
  {
    index: '05',
    name: 'Braces & Orthodontics',
    category: 'Alignment Care',
    summary:
      'Structured orthodontic alignment with modern brackets or clear aligners tailored to bite harmony and facial balance.',
    focus: 'Digital intraoral scan mapping',
  },
  {
    index: '06',
    name: 'Tooth Extraction',
    category: 'Oral Surgery',
    summary:
      'Atraumatic simple and impacted wisdom tooth extractions performed with calm surgical precision and clear aftercare.',
    focus: 'Minimally invasive technique',
  },
  {
    index: '07',
    name: 'Cosmetic Dentistry',
    category: 'Smile Design',
    summary:
      'Custom porcelain veneers, tooth-colored composite bonding, and subtle contouring proportioned to your smile.',
    focus: 'Shade-matched ceramic artistry',
  },
  {
    index: '08',
    name: 'General Consultation',
    category: 'Diagnostic Checkup',
    summary:
      'Comprehensive oral examination, digital panoramic imaging review, and a clear, unhurried care walkthrough.',
    focus: 'Ideal for new & routine visits',
  },
];

export interface GalleryPhoto {
  id: number;
  src: string;
  title: string;
  area: string;
  caption: string;
  gridSpan: string;
}

export const CLINIC_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 1,
    src: '/src/assets/images/gallery_01_treatment_suite.jpg',
    title: 'Primary Treatment Suite',
    area: 'Operatory 01',
    caption: 'Daylit clinical operatory featuring an ergonomic navy dental chair, overhead surgical illumination, and digital imaging display.',
    gridSpan: 'lg:col-span-2',
  },
  {
    id: 2,
    src: '/src/assets/images/gallery_02_reception_desk.jpg',
    title: 'Clinic Reception Desk',
    area: 'Front Desk',
    caption: 'Welcoming stone reception counter where our patient coordinators assist with check-ins and scheduling.',
    gridSpan: 'lg:col-span-1',
  },
  {
    id: 3,
    src: '/src/assets/images/gallery_03_patient_lounge.jpg',
    title: 'Patient Waiting Lounge',
    area: 'Guest Area',
    caption: 'Calm waiting lounge with deep navy seating, natural daylight, and acoustic comfort before every visit.',
    gridSpan: 'lg:col-span-1',
  },
  {
    id: 4,
    src: '/src/assets/images/gallery_04_consultation_suite.jpg',
    title: 'Dentist Consultation',
    area: 'Patient Care',
    caption: 'One-on-one diagnostic walkthroughs where dentists review digital scans openly with every patient.',
    gridSpan: 'lg:col-span-1',
  },
  {
    id: 5,
    src: '/src/assets/images/gallery_05_radiography_display.jpg',
    title: '3D Panoramic Monitor',
    area: 'Digital Diagnostics',
    caption: 'Chairside high-definition monitor displaying full-arch CBCT and panoramic radiographs in real time.',
    gridSpan: 'lg:col-span-1',
  },
  {
    id: 6,
    src: '/src/assets/images/gallery_06_cbct_imaging.jpg',
    title: 'CBCT Imaging Suite',
    area: 'Radiology Room',
    caption: 'Dedicated 3D cone-beam radiography suite engineered for accurate implant and endodontic diagnostics.',
    gridSpan: 'lg:col-span-1',
  },
  {
    id: 7,
    src: '/src/assets/images/gallery_07_intraoral_scanner.jpg',
    title: 'Optical 3D Scanner',
    area: 'Digital Impressions',
    caption: 'Precision intraoral optical scanner replacing messy traditional molds with instant digital arch capture.',
    gridSpan: 'lg:col-span-1',
  },
  {
    id: 8,
    src: '/src/assets/images/gallery_08_patient_care.jpg',
    title: 'Magnified Clinical Care',
    area: 'Treatment Room',
    caption: 'Gentle chairside examination using precision surgical loupes for meticulous clinical visibility.',
    gridSpan: 'lg:col-span-1',
  },
  {
    id: 9,
    src: '/src/assets/images/gallery_09_sterilization_room.jpg',
    title: 'Central Sterilization Suite',
    area: 'Hygiene Control',
    caption: 'Dedicated hospital-grade autoclave sterilization center enforcing strict instrument hygiene protocols.',
    gridSpan: 'lg:col-span-2',
  },
  {
    id: 10,
    src: '/src/assets/images/gallery_10_dental_lab.jpg',
    title: 'Restorative Lab & CAD',
    area: 'Prosthetics Lab',
    caption: 'In-house restorative workstation supporting crown design, shade calibration, and custom dental models.',
    gridSpan: 'lg:col-span-1',
  },
];

export const PREFERRED_TIME_SLOTS = [
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '12:30 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
  '07:00 PM',
] as const;
