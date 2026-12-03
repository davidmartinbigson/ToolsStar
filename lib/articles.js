// ── Tools Stars editorial catalog ────────────────────────────────────────────
// One entry per guide. Content lives in content/blog/<slug>.js as an array of
// blocks (see components/ArticleShell.js for the block vocabulary) so the
// reading layout, the table of contents and the structured data are all
// derived from the same source and can never drift apart.
//
// Adding a guide: create content/blog/<slug>.js, add an entry below, and it
// appears on /blog, in the sitemap and in the related-reading rails.

import pngVs from "@/content/blog/png-vs-jpg-vs-webp";
import pngWont from "@/content/blog/why-png-wont-compress";
import exactKb from "@/content/blog/compress-photo-to-exact-kb";
import bgRemove from "@/content/blog/remove-image-background";
import mergePdf from "@/content/blog/merge-pdf-files";
import compressPdf from "@/content/blog/compress-pdf-size";
import heic from "@/content/blog/heic-to-jpg";
import video from "@/content/blog/compress-video-in-browser";
import ocr from "@/content/blog/image-to-text-ocr";
import cv from "@/content/blog/build-a-cv";
import passport from "@/content/blog/passport-photo-rules";
import exif from "@/content/blog/remove-exif-gps";
import signPdf from "@/content/blog/sign-pdf-without-printing";
import extractPages from "@/content/blog/pdf-extract-delete-pages";
import scanOcr from "@/content/blog/scanned-pdf-to-word-ocr";
import waVideo from "@/content/blog/compress-video-for-whatsapp";
import qrDeep from "@/content/blog/qr-code-capacity-error-correction";
import pwEntropy from "@/content/blog/password-entropy-explained";
import vwMp3 from "@/content/blog/video-to-mp3-demux-vs-transcode";
import gifSize from "@/content/blog/why-gifs-are-so-large";
import sigPng from "@/content/blog/transparent-signature-from-photo";
import solarMath from "@/content/blog/solar-system-sizing-maths";
import gpaScale from "@/content/blog/gpa-4-scale-explained";
import essayLimits from "@/content/blog/application-essay-word-limits";
import scanPipe from "@/content/blog/phone-document-scan-pipeline";
import mp3Maths from "@/content/blog/mp3-bitrate-size-maths";
import ringtoneRules from "@/content/blog/ringtone-length-rules";
import faviconSizes from "@/content/blog/favicon-sizes-explained";
import screenPrivacy from "@/content/blog/browser-screen-recording-privacy";
import ageMaths from "@/content/blog/exact-age-date-maths";
import { TOOLS } from "@/lib/tools";

const PUBLISHED = "2026-10-29";
const UPDATED = "29 October 2026";

const RAW = [
  {
    slug: "png-vs-jpg-vs-webp",
    title: "PNG vs JPG vs WebP: Which Format Should You Use? (With Real Measurements)",
    description:
      "We encoded the same images nine ways and published every file size. Here is what PNG, JPG, WebP and AVIF actually cost in kilobytes, and how to choose in ten seconds.",
    category: "Images & formats",
    tool: "image-converter",
    hero: "/blog/png-vs-jpg-vs-webp.jpg",
    heroAlt: "Three glowing translucent format cards of decreasing size against a starfield",
    tags: ["png vs jpg", "webp vs jpeg", "image formats", "best image format for web", "image file size"],
    blocks: pngVs,
  },
  {
    slug: "why-png-wont-compress",
    title: "Why Your PNG Won't Compress — and What Actually Makes It Smaller",
    description:
      "A PNG compressor reporting 0% is usually not broken. We measured a 4-colour PNG at 574 bytes under every palette setting and explain exactly why, plus the three levers that do work.",
    category: "Images & formats",
    tool: "png-compressor",
    hero: "/blog/why-png-wont-compress.jpg",
    heroAlt: "A magnifying glass over a coarse four-colour pixel grid",
    tags: ["compress png", "png 0% compression", "png palette", "reduce png size", "png already optimized"],
    blocks: pngWont,
  },
  {
    slug: "compress-photo-to-exact-kb",
    title: "How to Compress a Photo to Exactly 100 KB (for Forms, Visas and Job Portals)",
    description:
      "Portals cap uploads in kilobytes, but cameras do not produce kilobyte photos. The order of operations that hits an exact target while keeping the best possible quality.",
    category: "Images & formats",
    tool: "compress-image-to-kb",
    hero: "/blog/compress-photo-to-exact-kb.jpg",
    heroAlt: "A glowing photo pressed between plates beside a precision gauge dial",
    tags: ["compress image to 100kb", "reduce photo size for upload", "photo kb limit", "compress photo for form"],
    blocks: exactKb,
  },
  {
    slug: "heic-to-jpg",
    title: "HEIC to JPG: Why iPhone Photos Break Everywhere Else, and the Clean Fix",
    description:
      "HEIC is smaller and better than JPEG — and a compatibility tax you pay at every form, portal and old PC. What the format really is, and how to convert without losing your master.",
    category: "Images & formats",
    tool: "heic-to-jpg",
    hero: "/blog/heic-to-jpg.jpg",
    heroAlt: "A phone photo passing through a glowing transformation portal into a compatible card",
    tags: ["heic to jpg", "convert iphone photo", "heic not opening", "heic converter online"],
    blocks: heic,
  },
  {
    slug: "merge-pdf-files",
    title: "How to Merge PDF Files in the Right Order — Without Uploading Them",
    description:
      "Merging is lossless page surgery, but order, partial ranges and page numbering are where people lose an evening. A practical guide, including the privacy case for doing it locally.",
    category: "PDF & documents",
    tool: "merge-pdf",
    hero: "/blog/merge-pdf-files.jpg",
    heroAlt: "Glowing document sheets converging into a single bound stack",
    tags: ["merge pdf", "combine pdf files", "pdf page ranges", "merge pdf online free"],
    blocks: mergePdf,
  },
  {
    slug: "compress-pdf-size",
    title: "What Actually Makes a PDF Smaller (It Is Not the Text)",
    description:
      "A 40 MB PDF is almost always a pile of over-resolution images wearing a document's clothes. The two levers that shrink it, the targets that do not hurt, and what compression must never touch.",
    category: "PDF & documents",
    tool: "compress-pdf",
    hero: "/blog/compress-pdf-size.jpg",
    heroAlt: "A thick stack of glowing pages compressed into one thin sheet",
    tags: ["compress pdf", "reduce pdf size", "pdf too large to upload", "shrink pdf mb"],
    blocks: compressPdf,
  },
  {
    slug: "image-to-text-ocr",
    title: "Image to Text: How OCR Reads Your Photo, and How to Feed It Well",
    description:
      "OCR accuracy is decided by the capture, not the engine. What the recognition pipeline actually does, why language selection changes the answer, and where the handwriting wall is.",
    category: "PDF & documents",
    tool: "image-to-text",
    hero: "/blog/image-to-text-ocr.jpg",
    heroAlt: "Glowing lines of abstract text lifting off a scanned page",
    tags: ["image to text", "ocr online", "extract text from image", "urdu ocr", "photo to text"],
    blocks: ocr,
  },
  {
    slug: "remove-image-background",
    title: "Removing an Image Background With On-Device AI: What to Expect",
    description:
      "Background removal now runs inside your browser, so the photo never leaves your device. Which images cut out cleanly, which need help, and what to do with the transparent PNG after.",
    category: "Privacy & identity",
    tool: "background-remover",
    hero: "/blog/remove-image-background.jpg",
    heroAlt: "A cut-out silhouette lifted in front of a transparent checkerboard",
    tags: ["remove background", "transparent png", "bg remover free", "cut out image"],
    blocks: bgRemove,
  },
  {
    slug: "remove-exif-gps",
    title: "Your Photos Carry GPS Coordinates: What EXIF Leaks and How to Clean It",
    description:
      "Every phone photo records where and when it was taken, in fields nobody can see. What EXIF actually contains, when it genuinely matters, and the lossless way to remove it.",
    category: "Privacy & identity",
    tool: "exif-viewer",
    hero: "/blog/remove-exif-gps.jpg",
    heroAlt: "A glowing photo card shedding translucent metadata tags that dissolve into particles beside a shield",
    tags: ["remove exif", "remove gps from photo", "photo metadata privacy", "strip exif data"],
    blocks: exif,
  },
  {
    slug: "passport-photo-rules",
    title: "Passport Photo Rules Explained: Size, DPI, Background and the Silent Rejections",
    description:
      "Identity photo rejections are mechanical, which means they are avoidable. The four rules behind most rejections, the mm-to-pixel maths at 300 DPI, and the framing mistakes automated checks catch.",
    category: "Privacy & identity",
    tool: "passport-photo-maker",
    hero: "/blog/passport-photo-rules.jpg",
    heroAlt: "A luminous portrait frame around an abstract silhouette with dashed head-height and margin guides",
    tags: ["passport photo size", "passport photo dpi", "visa photo requirements", "id photo background"],
    blocks: passport,
  },
  {
    slug: "compress-video-in-browser",
    title: "Compressing Video in Your Browser: Honest Expectations and Sane Settings",
    description:
      "Browser video encoding is real now — and near real-time, because decoding and re-encoding every frame costs what it costs. The settings that matter, and why local beats uploaded for personal footage.",
    category: "Video & audio",
    tool: "video-compressor",
    hero: "/blog/compress-video-in-browser.jpg",
    heroAlt: "A glowing film strip drawn into a compact cube inside a browser outline",
    tags: ["compress video online", "reduce video size", "browser video compression", "mp4 compressor"],
    blocks: video,
  },
  {
    slug: "build-a-cv",
    title: "Build a CV That Survives the Six-Second Scan",
    description:
      "Recruiters scan before they read. What that scan looks for, the structure that survives both humans and parsers, the photo question answered by market, and why a text-selectable PDF matters.",
    category: "Career",
    tool: "resume-maker",
    hero: "/blog/build-a-cv.jpg",
    heroAlt: "A clean resume document built from abstract blocks with template ghosts behind it",
    tags: ["cv template", "resume format", "cv one page or two", "cv photo yes or no", "ats friendly cv"],
    blocks: cv,
  },
  {
    slug: "sign-pdf-without-printing",
    title: "How to Sign a PDF Without Printing It (Draw, Type or Upload a Signature)",
    description:
      "The print-sign-scan loop damages quality and hands contracts to strangers. The three real ways to sign a PDF in your browser, where each fits, and the details that keep a signed file credible.",
    category: "PDF & documents",
    tool: "sign-pdf",
    hero: "/blog/sign-pdf-without-printing.jpg",
    heroAlt: "A glowing PDF page on a starfield with an amber signature stroke across its signature line",
    tags: ["sign pdf online free", "how to sign a pdf without printing", "esign pdf in browser", "add signature to pdf", "sign pdf on phone"],
    blocks: signPdf,
    published: "2026-11-06",
    updated: "6 November 2026",
  },
  {
    slug: "pdf-extract-delete-pages",
    title: "How to Extract or Delete Pages From a PDF Without Uploading It",
    description:
      "Page-level PDF surgery is lossless when done right: kept pages are copied as objects, not re-rendered. What extract, delete and split-all actually do, what survives, and the mistakes that bounce amended contracts.",
    category: "PDF & documents",
    tool: "split-pdf",
    hero: "/blog/pdf-extract-delete-pages.jpg",
    heroAlt: "Glowing PDF pages separating cleanly from a document stack against a starfield",
    tags: ["extract pages from pdf", "delete pdf pages", "split pdf online free", "remove pages from pdf", "pdf page extractor"],
    blocks: extractPages,
    published: "2026-11-06",
    updated: "6 November 2026",
  },
  {
    slug: "scanned-pdf-to-word-ocr",
    title: "Scanned PDF to Editable Word: How OCR Actually Reads Your Page",
    description:
      "A scanned PDF is a photograph pretending to be a document. The four-stage pipeline — cleanup, layout analysis, recognition, reconstruction — that turns pixels back into paragraphs, and why input quality dominates everything.",
    category: "PDF & documents",
    tool: "pdf-to-word",
    hero: "/blog/scanned-pdf-to-word-ocr.jpg",
    heroAlt: "A grainy scanned page transforming into crisp glowing lines of abstract text",
    tags: ["scanned pdf to word", "convert scanned pdf to editable word", "ocr pdf to word free", "pdf ocr online", "scan to word converter"],
    blocks: scanOcr,
    published: "2026-11-06",
    updated: "6 November 2026",
  },
  {
    slug: "compress-video-for-whatsapp",
    title: "How to Trim and Compress a Video Small Enough for WhatsApp, Email and Forms",
    description:
      "Sixteen megabytes is a wall most phones film straight past. Trim first — it costs zero quality — then the four dials: resolution, bitrate, frame rate, codec, in the order that keeps your footage alive.",
    category: "Video & audio",
    tool: "video-trimmer",
    hero: "/blog/compress-video-for-whatsapp.jpg",
    heroAlt: "A glowing video frame shrinking into a smaller rectangle along an amber compression arrow",
    tags: ["compress video for whatsapp", "trim video for whatsapp", "reduce video size", "video compressor online free", "compress video to 16 mb"],
    blocks: waVideo,
    published: "2026-11-07",
    updated: "7 November 2026",
  },
  {
    slug: "qr-code-capacity-error-correction",
    title: "How Much Fits in a QR Code — and Why Damaged Ones Still Scan",
    description:
      "Modules, versions and Reed-Solomon redundancy: the four decisions — payload size, error correction, quiet zone, contrast — that decide whether your printed code scans from across the room or not at all.",
    category: "Generators & data",
    tool: "qr-code-generator",
    hero: "/blog/qr-code-capacity-error-correction.jpg",
    heroAlt: "A glowing abstract QR-code grid with corner finder squares, partly dissolving into particles and rebuilt by a scanning beam",
    tags: ["how much data fits in a qr code", "qr code error correction explained", "why qr codes still scan when damaged", "qr code size for printing", "qr code generator online free"],
    blocks: qrDeep,
    published: "2026-11-08",
    updated: "8 November 2026",
  },
  {
    slug: "password-entropy-explained",
    title: "How Strong Is Your Password? The Entropy Maths Behind 'Strong'",
    description:
      "Cracking times from seconds to beyond the age of the universe: what entropy really measures, why dictionaries beat brute force, and the three habits that protect accounts more than any character class.",
    category: "Privacy & identity",
    tool: "password-generator",
    hero: "/blog/password-entropy-explained.jpg",
    heroAlt: "A glowing padlock of amber pixels dissolving into a vast field of dots representing the password search space",
    tags: ["how long should a password be", "password entropy explained", "strong password generator online", "passphrase vs password security", "how password cracking works"],
    blocks: pwEntropy,
    published: "2026-11-09",
    updated: "9 November 2026",
  },
  {
    slug: "video-to-mp3-demux-vs-transcode",
    title: "Video to MP3: When 'Converting' Is Just Unwrapping the Audio",
    description:
      "Most videos already contain a finished audio file inside. Demux versus transcode — the difference between a bit-identical copy and a second-generation re-encode, and how to pick format and bitrate honestly.",
    category: "Video & audio",
    tool: "video-to-mp3",
    hero: "/blog/video-to-mp3-demux-vs-transcode.jpg",
    heroAlt: "A glowing video container opening like an envelope and releasing an amber audio waveform",
    tags: ["extract audio from video", "video to mp3 converter online free", "convert video to audio without losing quality", "mp3 vs aac bitrate", "demux vs transcode audio"],
    blocks: vwMp3,
    published: "2026-11-12",
    updated: "12 November 2026",
  },
  {
    slug: "why-gifs-are-so-large",
    title: "Why Your GIF Is 11 MB: Palettes, Frames and the Art of the Tiny Loop",
    description:
      "A GIF stores every frame as a full 256-colour image — 1987 maths in a 2026 chat window. The three dials that decide loop size (rate, area, palette), and when the moment should just be a video.",
    category: "Video & audio",
    tool: "video-to-gif",
    hero: "/blog/why-gifs-are-so-large.jpg",
    heroAlt: "A glowing ring of film frames orbiting a small colour palette grid against a starfield",
    tags: ["why are gifs so large", "reduce gif size", "video to gif converter online free", "gif fps and color palette explained", "make a looping gif from video"],
    blocks: gifSize,
    published: "2026-11-15",
    updated: "15 November 2026",
  },
  {
    slug: "transparent-signature-from-photo",
    title: "How to Turn a Photo of Your Signature Into a Transparent PNG",
    description:
      "Forms want ink without paper. Alpha channels, why JPG can never be transparent, the shadow problem that ruins cuts, and a five-minute browser workflow that portals actually accept.",
    category: "Images & formats",
    tool: "signature-resizer",
    hero: "/blog/transparent-signature-from-photo.jpg",
    heroAlt: "A glowing amber signature stroke lifting free of a paper sheet that fades into a transparency checkerboard",
    tags: ["transparent signature png", "remove white background from signature", "signature for online forms", "make signature transparent online free", "signature png 50 kb"],
    blocks: sigPng,
    published: "2026-11-15",
    updated: "15 November 2026",
  },
  {
    slug: "solar-system-sizing-maths",
    title: "Size a Solar System in Four Steps: Load, Inverter, Battery, Panels",
    description:
      "Solar quotes become checkable claims when you know the chain: daily watt-hours, surge headroom, usable battery capacity and peak-sun-hour panel maths — with the five mistakes that shrink systems.",
    category: "Home & energy",
    tool: "solar-load-calculator",
    hero: "/blog/solar-system-sizing-maths.jpg",
    heroAlt: "A glowing solar panel linked by an energy line to a battery block and inverter against a starfield",
    tags: ["how to size a solar system", "solar battery capacity calculation", "inverter size calculator", "solar panel wattage calculation", "home solar load calculation"],
    blocks: solarMath,
    published: "2026-11-15",
    updated: "15 November 2026",
  },
  {
    slug: "gpa-4-scale-explained",
    title: "The 4.0 GPA Scale Explained: Maths, Weighting and Honest Conversions",
    description:
      "Credit-weighted formula with a worked example, weighted vs unweighted transcripts, why percentage-to-4.0 tables are conversation not conversion, and what UK classifications look like to US committees.",
    category: "Career",
    tool: "gpa-calculator",
    hero: "/blog/gpa-4-scale-explained.jpg",
    heroAlt: "A glowing four-step staircase with a graduation cap on top and a rising trend line against a starfield",
    tags: ["how to calculate gpa on 4.0 scale", "gpa calculator with credits", "weighted vs unweighted gpa", "convert percentage to gpa", "cgpa to gpa conversion"],
    blocks: gpaScale,
    published: "2026-11-15",
    updated: "15 November 2026",
  },
  {
    slug: "application-essay-word-limits",
    title: "Common App, UCAS and the Word-Limit Trap: Words vs Characters vs Lines",
    description:
      "Why the same essay counts differently in every portal: whitespace tokenisers, hyphens, spaces-included characters and wrapped lines — plus the editing-down method and a pre-paste checklist.",
    category: "Career",
    tool: "word-counter",
    hero: "/blog/application-essay-word-limits.jpg",
    heroAlt: "A glowing document with abstract text lines and a vertical meter filling toward a limit mark",
    tags: ["common app word limit 650", "ucas personal statement character limit", "how does word count work", "personal statement word counter", "college essay character limit"],
    blocks: essayLimits,
    published: "2026-11-15",
    updated: "15 November 2026",
  },
  {
    slug: "phone-document-scan-pipeline",
    title: "Why Phone Photos of Documents Look Grey — and What a Real Scan Fixes",
    description:
      "The four-fix pipeline behind every clean scan: keystone correction, light flattening, white-point stretch and DPI normalising — plus how to shoot paper so the pipeline can save it, and what portals accept.",
    category: "PDF & documents",
    tool: "document-scanner",
    hero: "/blog/phone-document-scan-pipeline.jpg",
    heroAlt: "A glowing paper sheet with cyan corner brackets being swept by an amber light-flattening beam",
    tags: ["scan document with phone clearly", "why is my scan grey", "document scanner online free", "phone scan to pdf 300 dpi", "fix blurry document photo"],
    blocks: scanPipe,
    published: "2026-11-16",
    updated: "16 November 2026",
  },
  {
    slug: "mp3-bitrate-size-maths",
    title: "Why Your MP3 Is 7 MB: Bitrate Maths and How to Shrink Audio Without Ruining It",
    description:
      "An MP3's size is one dial: bitrate × duration. The size table for a 3-minute track at 320–64 kbps, what you hear losing at each step, when smaller is free, and the 60-second workflow that hits any upload limit.",
    category: "Video & audio",
    tool: "audio-compressor",
    hero: "/blog/mp3-bitrate-size-maths.jpg",
    heroAlt: "A glowing amber waveform narrowing as it passes between two bitrate dials marked 320 and 64 on a starfield",
    tags: [
      "why is my mp3 so large",
      "mp3 bitrate explained 128 vs 320",
      "compress mp3 without losing quality",
      "reduce audio file size for email",
      "64 kbps mono podcast bitrate",
    ],
    blocks: mp3Maths,
    published: "2026-11-21",
    updated: "21 November 2026",
  },
  {
    slug: "ringtone-length-rules",
    title: "Ringtone Length Rules: The Exact Seconds iPhone and Android Actually Accept",
    description:
      "iPhone caps ringtones at 30 seconds; Android caps nothing but attention. The length table per platform, how to pick seconds people recognise in two, loudness on tiny speakers, and the 60-second workflow.",
    category: "Video & audio",
    tool: "ringtone-maker",
    hero: "/blog/ringtone-length-rules.jpg",
    heroAlt: "A glowing waveform with a 30-second selection bracket and ripple rings from a small phone silhouette",
    tags: [
      "iphone ringtone 30 second limit",
      "how to make a ringtone from a song",
      "android ringtone mp3 length",
      "ringtone too quiet fix",
      "cut ringtone with fade online",
    ],
    blocks: ringtoneRules,
    published: "2026-11-21",
    updated: "21 November 2026",
  },
  {
    slug: "favicon-sizes-explained",
    title: "Why Your Favicon Looks Blurry: The Sizes Browsers and Phones Actually Request",
    description:
      "Tabs render at 16 pixels and modern sites answer eight size requests. Why one big PNG goes blurry, the design rules that survive 16px, the cache trap, and the file family every site should ship.",
    category: "Generators & data",
    tool: "favicon-generator",
    hero: "/blog/favicon-sizes-explained.jpg",
    heroAlt: "Browser-tab squares shrinking from 512 to 16 pixels, each holding the same crisp bold glyph",
    tags: [
      "why is my favicon blurry",
      "favicon sizes 16 32 48 180 192 512",
      "favicon.ico still needed",
      "apple touch icon size",
      "favicon not updating cache",
    ],
    blocks: faviconSizes,
    published: "2026-11-21",
    updated: "21 November 2026",
  },
  {
    slug: "browser-screen-recording-privacy",
    title: "Browser Screen Recording: What Actually Gets Captured — and What Never Touches a Server",
    description:
      "The picker is the permission: what tab, window and screen capture can contain, the system-audio tick box, the live indicator, and why an in-browser recorder never uploads a single frame.",
    category: "Privacy & identity",
    tool: "screen-recorder",
    hero: "/blog/browser-screen-recording-privacy.jpg",
    heroAlt: "A browser window with a red recording dot, one tab highlighted for capture while others stay locked",
    tags: [
      "can a website record my screen without asking",
      "browser screen recording privacy",
      "does screen recorder upload footage",
      "tab vs window vs screen capture",
      "why is my screen recording so large",
    ],
    blocks: screenPrivacy,
    published: "2026-12-03",
    updated: "3 December 2026",
  },
  {
    slug: "exact-age-date-maths",
    title: "How Old Are You, Exactly? The Date Maths Behind Age Calculators",
    description:
      "Age counts completed years, not calendar subtraction. The borrow algorithm, leap-day conventions, why age in days never lies, and the three bugs that make calculators disagree.",
    category: "Everyday maths",
    tool: "age-calculator",
    hero: "/blog/exact-age-date-maths.jpg",
    heroAlt: "A glowing timeline of calendar pages with an amber marker on a birthday tick and a ribbon of day squares",
    tags: [
      "how to calculate exact age in years months days",
      "age calculator leap year birthday",
      "age in days calculation",
      "why is my age calculator wrong",
      "completed years vs year subtraction",
    ],
    blocks: ageMaths,
    published: "2026-12-03",
    updated: "3 December 2026",
  },
];

function countWords(blocks) {
  let n = 0;
  const add = (s) => {
    if (typeof s === "string") n += s.split(/\s+/).filter(Boolean).length;
  };
  for (const b of blocks) {
    add(b.p);
    add(b.h2);
    add(b.h3);
    add(b.quote);
    if (b.ul) b.ul.forEach(add);
    if (b.ol) b.ol.forEach(add);
    if (b.note) {
      add(b.note.title);
      add(b.note.text);
    }
    if (b.cta) add(b.cta.text);
    if (b.table) b.table.rows.forEach((r) => r.forEach(add)) || b.table.head.forEach(add);
    if (b.faq) b.faq.forEach((f) => {
      add(f.q);
      add(f.a);
    });
  }
  return n;
}

const MONTHS = {
  january: 1, february: 2, march: 3, april: 4, may: 5, june: 6,
  july: 7, august: 8, september: 9, october: 10, november: 11, december: 12,
};

/**
 * Normalises the catalog's two date shapes — "2026-11-16" (`published`) and
 * "16 November 2026" (the display `updated` string) — into ISO. Comparing the
 * display strings directly is wrong ("9 November" sorts after "16 November"),
 * so anything machine-readable (sitemap lastmod, freshness dates) goes through
 * here. Returns null for anything it cannot parse rather than a wrong date.
 */
export function isoDate(value) {
  if (!value) return null;
  const s = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  const m = s.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (!m) return null;
  const month = MONTHS[m[2].toLowerCase()];
  if (!month) return null;
  return `${m[3]}-${String(month).padStart(2, "0")}-${m[1].padStart(2, "0")}`;
}

export const ARTICLES = RAW.map((a) => {
  const wordCount = countWords(a.blocks);
  const published = a.published || PUBLISHED;
  const updated = a.updated || UPDATED;
  return {
    ...a,
    published,
    updated,
    updatedISO: isoDate(updated) || isoDate(published) || PUBLISHED,
    wordCount,
    readingMins: Math.max(3, Math.round(wordCount / 220)),
  };
}).sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : 0));

export function getArticle(slug) {
  return ARTICLES.find((a) => a.slug === slug) || null;
}

// Which guide categories genuinely cover a tool category. Used for the guide
// rail on tool pages that have no dedicated guide yet, so the links stay
// topically honest instead of being "here are three random posts".
const GUIDE_CATEGORIES_FOR_TOOL = {
  Video: ["Video & audio"],
  Audio: ["Video & audio"],
  Image: ["Images & formats", "Privacy & identity"],
  "PDF & Docs": ["PDF & documents"],
  Generators: ["Generators & data", "Privacy & identity"],
  Text: ["Career", "PDF & documents"],
  Calculators: ["Career", "Generators & data", "Home & energy"],
};

/**
 * Guide rail for a tool page: the guide written for that tool first, then the
 * guides from the tool's own subject area (newest first). Every tool page
 * links into the editorial catalog, which matters because the tool pages are
 * the ones search engines already crawl — those links are how the guides get
 * discovered and how relevance is passed on to them.
 */
export function guidesForTool(slug, count = 3) {
  const tool = TOOLS.find((t) => t.slug === slug);
  const direct = ARTICLES.filter((a) => a.tool === slug);
  const cats = GUIDE_CATEGORIES_FOR_TOOL[tool ? tool.category : ""] || [];
  const sameArea = ARTICLES.filter((a) => a.tool !== slug && cats.includes(a.category));
  return [...direct, ...sameArea].slice(0, count);
}

/** Reading rail: same category first, then same tool category, then anything. */
export function relatedArticles(slug, count = 3) {
  const self = getArticle(slug);
  if (!self) return [];
  const rest = ARTICLES.filter((a) => a.slug !== slug);
  return [
    ...rest.filter((a) => a.category === self.category),
    ...rest.filter((a) => a.category !== self.category),
  ].slice(0, count);
}
