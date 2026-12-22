// Single place for values Sahiru needs to fill in or change.

// sahiru.me redirects to www, so every canonical and share URL uses www.
export const SITE_URL = 'https://www.sahiru.me';

// One plain description, reused in metadata, structured data and llms.txt.
export const SITE_DESCRIPTION =
  'Sahiru Wijesinghe is a software engineer in Sri Lanka who works across backend services, cloud infrastructure and workflow automation, and takes on freelance work replacing spreadsheet-based systems with web apps and adding AI automation for small businesses.';

// Shown on the home page.
export const EMAIL = 'sahiruwrcg@gmail.com';
export const GITHUB_URL = 'https://github.com/sahiruw';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/sahiruw/';

// The workflow audit is free. Change this if you start charging for it.
export const AUDIT_PRICE = 'Free';

// Public marketplace profile, used for reviews and small one-off jobs.
export const FIVERR_URL = 'https://www.fiverr.com/sahiruw';

// Form delivery: FormSubmit.co (free, no account key needed). This is the
// existing endpoint the old contact form used; messages go to Sahiru's inbox.
export const FORM_ENDPOINT = 'https://formsubmit.co/ajax/6d6d9dcb376812e527dd50e5441956d4';

// WhatsApp chat, opened with a first message already typed in.
export const WHATSAPP_URL = `https://wa.me/94772626113?text=${encodeURIComponent(
  'Hi Sahiru, I have a question about a workflow audit.',
)}`;

// Microsoft Clarity project ID (clarity.ms). Set NEXT_PUBLIC_CLARITY_ID or paste
// the ID here to enable session replays, heatmaps and event tracking in production.
// Leave null to keep Clarity off.
export const CLARITY_ID: string | null = process.env.NEXT_PUBLIC_CLARITY_ID ?? null;

// Calendly event link, e.g. 'https://calendly.com/your-name/workflow-audit'.
// The site says the call is 30 minutes, so keep this event the same length.
// Setting it adds a "Pick a time" tab next to the form. Leave null to hide it.
export const SCHEDULING_URL: string | null = 'https://calendly.com/sahiruwrcg/30min';

// Case study walkthrough. Use demo data only: no client name, logo,
// location names or real vendor details. Put the files in /public/work/.
// e.g. { src: '/work/restaurant-ordering.mp4', poster: '/work/restaurant-ordering-poster.jpg' }
// Without a poster image, the player shows a frame from the video itself:
// startAt (seconds) for the case study player, previewAt for the home page tile.
export const CASE_STUDY_MEDIA: {
  src: string | null;
  poster: string | null;
  startAt: number;
  previewAt: number;
} = {
  src: 'https://io9t4o4ldkx4egfm.public.blob.vercel-storage.com/demo-x0RF3k9FPdTc4osdfZrc4uGgGTqbkX.mp4',
  poster: null,
  startAt: 3,
  previewAt: 25,
};

// Freelance services page: the audit offer, how it works, FAQ and booking form.
export const SERVICES_PATH = '/services';

export const CASE_STUDY_PATH = '/work/restaurant-ordering';

export type CaseStudyMediaConfig = {
  src: string | null;
  poster: string | null;
  startAt: number;
  previewAt: number;
};

// Case study 02: on-site asbestos survey reports. Video and stills use demo data.
export const ASBESTOS_PATH = '/work/asbestos-reports';
export const ASBESTOS_MEDIA: CaseStudyMediaConfig = {
  src: 'https://io9t4o4ldkx4egfm.public.blob.vercel-storage.com/asbestos-reports-demo-16Q4Tq0r8tmDnmeoRhTcw1dDvInU3Y.mp4',
  poster: '/work/asbestos-reports-poster.jpg',
  startAt: 0,
  previewAt: 0,
};
export const ASBESTOS_TILE = '/work/asbestos-reports-tile.jpg';

// Case study 03: field safety forms for Robert Collins Company and Even Par Mine.
// Video recorded in the live app with made-up entries (nothing submitted).
export const FIELD_SAFETY_PATH = '/work/field-safety-forms';
export const FIELD_SAFETY_MEDIA: CaseStudyMediaConfig = {
  src: 'https://io9t4o4ldkx4egfm.public.blob.vercel-storage.com/field-safety-forms-demo-Dp0PsY0fb8dp1BwxGvLHQUgtTP116C.mp4',
  poster: '/work/field-safety-forms-poster.jpg',
  startAt: 0,
  previewAt: 0,
};
export const FIELD_SAFETY_TILE = '/work/field-safety-forms-tile.jpg';
// Case study 04: koi import admin system (client kept anonymous).
// Video recorded on a local copy with customer names changed.
export const KOI_PATH = '/work/koi-export';
export const KOI_MEDIA: CaseStudyMediaConfig = {
  src: 'https://io9t4o4ldkx4egfm.public.blob.vercel-storage.com/koi-export-demo-oVxoOqarPnkPAjounIbtshl9jKavGT.mp4',
  poster: '/work/koi-export-poster.jpg',
  startAt: 0,
  previewAt: 0,
};
export const KOI_TILE = '/work/koi-export-tile.jpg';
// Case study 05: Make.com + AI utility bill extraction (client kept anonymous).
// Video shows the live Make.com scenario; the spreadsheet in it is sample data.
export const EWA_PATH = '/work/ewa-bills';
export const EWA_MEDIA: CaseStudyMediaConfig = {
  src: 'https://io9t4o4ldkx4egfm.public.blob.vercel-storage.com/ewa-bills-demo-Qh53oAKyeoFi01AlxgemPsXy94Sjrk.mp4',
  poster: '/work/ewa-bills-poster.jpg',
  startAt: 0,
  previewAt: 0,
};
export const EWA_TILE = '/work/ewa-bills-tile.jpg';
export const RESUME_PATH = '/Sahiru-Wijesinghe-CV.pdf';
