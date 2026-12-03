// Screen recording in a browser: what the picker grants, what MediaRecorder writes, what never leaves.
export default [
  {
    p: "A website asked to record your screen and your stomach dropped a little. Fair instinct — the screen is where everything lives: the bank tab, the medical portal, the message you have not sent yet. The good news is that browser screen recording is one of the most visibly permissioned features on the web, and understanding exactly what the permission grants turns a scary prompt into a boring one.",
  },
  {
    p: "This guide walks the whole path: the picker the browser forces on you, what pixels and audio a recording can contain, what a recorder that runs in your browser never does, and the five-point checklist that keeps a recording exactly as narrow as you meant it to be.",
  },
  { h2: "The picker is the permission" },
  {
    p: "Screen capture in a browser goes through one API: the site asks, and the **browser** — not the site — draws a native picker offering three scopes: a single tab, a window, or the entire screen. The site cannot pre-select, cannot skip the picker, and cannot see anything until you choose. There is no silent mode: every browser paints an unmistakable indicator (a red tab border, a menu-bar pill, a status icon) for as long as the capture runs.",
  },
  {
    ul: [
      "Tab capture: only that tab's pixels — other tabs, notifications and menus stay out of frame.",
      "Window capture: one application window; anything drawn outside it is excluded.",
      "Screen capture: everything on that display, including notifications that pop over it — the widest grant, use it last.",
      "Session-scoped: closing the tab or pressing stop ends the stream; the permission does not persist to the next visit.",
    ],
  },
  {
    note: {
      tone: "warning",
      title: "The system-audio tick box is a real grant",
      text: "When you share a tab or screen, the picker offers a 'share audio' checkbox. Ticked, the recording includes the machine's sound output — every call, message ping and video in that surface. Unticked (the default), the file is silent. Decide deliberately; most people tick it once by accident and hear their own notification sounds forever.",
    },
  },
  { h2: "What a recording can contain — and what it cannot" },
  {
    p: "A capture stream carries exactly two things: the pixels of the chosen surface, and (only if you opted in) system audio or microphone audio. It cannot reach into other tabs, read your clipboard, list your open windows beyond the picker, or continue after the tab closes. Everything people fear about screen recording is really a fear of **where the file goes next** — and that is the part you control.",
  },
  {
    p: "This is the line between two kinds of 'online recorder'. An upload-based service receives your pixels on its servers, processes them there, and returns a file — which means the content of your screen existed on someone else's machine. An in-browser recorder uses MediaRecorder locally: the bytes are encoded on your device and offered to you as a download, with no network request carrying the footage. Same button, completely different privacy story. Check which one you are using before you press it.",
  },
  { h2: "Why recordings are big (and when they are tiny)" },
  {
    p: "Screen video is bitrate maths again: a static slide deck encodes almost nothing per frame — a few kilobytes a second — while a gameplay clip or a scrolling feed at 1080p60 can demand several megabits. A one-minute capture of slides commonly lands under 5 MB; a minute of fast motion at high frame rate can exceed 50 MB. If a recording surprises you, the dial is motion and frame rate, not duration.",
  },
  {
    ul: [
      "Slides, docs, demos with pauses: low motion, tiny files — record at 30 fps and let stillness compress.",
      "Cursor-only tutorials: crop to the region; pixels you cut are bytes you never pay.",
      "Motion-heavy captures: accept the size or drop to 720p; viewers of a demo rarely need more.",
    ],
  },
  { h2: "The five-point pre-record checklist" },
  {
    ul: [
      "Close what you would not show a stranger: tabs, notifications, desktop icons in frame.",
      "Pick the narrowest surface that works — tab first, window second, whole screen last.",
      "Decide the audio tick box before recording, not after.",
      "Confirm the live indicator is visible, so you always know the capture is running.",
      "Use an in-browser recorder for anything sensitive; stop the share the moment you are done.",
    ],
  },
  {
    p: "Screen recording is not a leak by default; it is a grant you shape. Narrow surface, deliberate audio, local encoding, visible indicator, and a stop button you actually press — with those five, the scariest permission on the web becomes one of the most controllable.",
  },
  {
    faq: [
      {
        q: "Can a website record my screen without asking?",
        a: "No. Capture requires the browser's native picker on every request, plus a visible live indicator while it runs. A site cannot pre-select the surface, capture before you choose, or continue after the tab closes.",
      },
      {
        q: "Does an online screen recorder upload my footage?",
        a: "Upload-based services do — your pixels are processed on their servers. In-browser recorders encode locally with MediaRecorder and hand you a download; no request carries the footage. The difference is invisible in the marketing and total in the privacy story.",
      },
      {
        q: "Can a tab capture see my other tabs?",
        a: "No. Tab capture contains only that tab's pixels. Only the whole-screen option includes whatever else is drawn on the display — including pop-over notifications — which is why it should be your last resort.",
      },
      {
        q: "Why is my screen recording so large?",
        a: "Motion and frame rate, not length. Static slides encode a few kilobytes per second; fast motion at 1080p60 demands megabits. Crop the region, drop to 30 fps or 720p, and the size follows.",
      },
    ],
  },
  {
    cta: {
      tool: "screen-recorder",
      text: "Record tab, window or screen with optional audio — encoded in your browser by MediaRecorder and downloaded straight to you. No upload, no account, no server copy.",
    },
  },
];
