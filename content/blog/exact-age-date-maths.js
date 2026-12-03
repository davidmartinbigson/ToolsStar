// Exact age maths: why subtraction lies, why months are ambiguous, and why days never are.
export default [
  {
    p: "'How old are you?' sounds like subtraction and behaves like a legal document. Subtract 1998 from 2026 and you get 28 — but on 3 January 2026 a person born 30 December 1998 is still 27, and any form that accepted '28' would be wrong. Age is not a difference of years; it is a count of **completed** years, months and days since a birthday, and the calendar makes that count genuinely fiddly.",
  },
  {
    p: "This guide shows the borrow algorithm every correct age calculator runs, the two places the calendar bites (unequal months and 29 February), and why 'age in days' is the only completely unambiguous answer — plus the off-by-one and timezone bugs that make bad calculators disagree with each other.",
  },
  { h2: "Completed, not subtracted" },
  {
    p: "A age in years increments on the anniversary, not on 1 January. So the rule is: count whole anniversaries passed, then whole months passed since the last anniversary, then remaining days. The subtlety is the borrow: if today's day-of-month is smaller than the birth day-of-month, you borrow one month — and months have different lengths, so 'one month borrowed' means 28, 29, 30 or 31 days depending on which month you borrowed from.",
  },
  {
    table: {
      head: ["Born", "Today", "Correct age", "The trap"],
      rows: [
        ["1998-12-30", "2026-01-03", "27 y 0 m 4 d", "Year subtraction says 28 — wrong until 30 Dec"],
        ["2000-01-31", "2026-02-28", "26 y 0 m 28 d", "Borrowing 'one month' from February is 28 days, not 31"],
        ["2024-02-29", "2026-02-28", "1 y 11 m 30 d", "Leap-day babies have no anniversary in common years"],
        ["1999-08-31", "2026-09-01", "27 y 0 m 1 d", "School-cut-off ages hinge on exactly this day"],
      ],
    },
  },
  { h2: "The leap-day problem" },
  {
    p: "Someone born on 29 February has an anniversary only in leap years. In common years, systems must choose: treat 28 February as the birthday (most legal systems' practical answer) or 1 March (the 'completed full year' reading). Neither is universally right, which is why leap-day age questions are the classic interview problem for date libraries — and why a calculator should tell you which convention it uses instead of pretending the question has one answer.",
  },
  { h2: "Why 'age in days' never lies" },
  {
    p: "Years and months are calendar conventions; days are physics. Converting both dates to a day number (the epoch-day count used by every serious date library) and subtracting gives an exact, convention-free interval: no borrowing, no month lengths, no leap-day opinions. That is why eligibility systems, medical dosing and visa rules increasingly state thresholds in days, and why 'you are 9,872 days old' is the one age statement nobody can argue with.",
  },
  {
    ul: [
      "Epoch-day subtraction handles leap years automatically — the calendar already absorbed them.",
      "Weeks, hours and minutes follow by division; no borrow logic anywhere.",
      "For legal 'completed years', keep the anniversary rule; use days for measurement, years for paperwork.",
    ],
  },
  { h2: "The three bugs that make calculators disagree" },
  {
    ul: [
      "Inclusive off-by-one: counting both endpoints adds a day — 'day 1 vs day 0' — and shows up in age-in-days answers that differ by exactly 1.",
      "Timezone drift: parsing '1998-12-30' as UTC while displaying in a local zone can shift the boundary by hours and flip a day near midnight.",
      "The 365.25 shortcut: dividing days by 365.25 to get years is fine for astronomy and wrong for forms — completed years must come from anniversaries.",
    ],
  },
  {
    note: {
      tone: "info",
      title: "Which answer does the form want?",
      text: "Almost every official form wants completed years (and sometimes completed months for infants). Eligibility cut-offs — school entry, driving, pensions — are anniversary rules with a fixed cutoff date, not roundings. When in doubt, compute years/months/days with the borrow algorithm and read the years field; never round a decimal.",
    },
  },
  { h2: "A worked example, end to end" },
  {
    p: "Born 1999-08-31, today 2026-09-01. Anniversaries passed: 27 (the 27th fell on 2026-08-31). Months since: 0 (today is 1 September, one day past the anniversary). Days: 1. So 27 y 0 m 1 d — and in days: 9,863. A subtract-the-years shortcut would have said 27 too, but only by luck; move 'today' to 2026-08-30 and the shortcut still says 27 while the correct answer is 26 y 11 m 30 d. The algorithm is the point.",
  },
  {
    p: "Age feels like arithmetic and is really calendar law. Get the borrow right, declare your leap-day convention, keep days as the unambiguous backbone, and every form, cutoff and birthday argument becomes answerable in one line.",
  },
  {
    faq: [
      {
        q: "Why does my age calculator disagree with my own subtraction?",
        a: "Because age counts completed years since the anniversary, not calendar-year differences. Between 1 January and your birthday, subtraction overstates by one year — and near month boundaries, month lengths make the months field disagree too.",
      },
      {
        q: "How old is someone born on 29 February in a common year?",
        a: "Systems choose a convention: 28 February (practical/legal default) or 1 March (strict completed-year reading). A honest calculator states which it uses; the day count is identical either way.",
      },
      {
        q: "Is age in days more accurate than years and months?",
        a: "Yes — it is the only convention-free measure. Epoch-day subtraction absorbs leap years and month lengths automatically, which is why medical and eligibility systems state thresholds in days.",
      },
      {
        q: "Can I divide days by 365.25 to get my age in years?",
        a: "For curiosity, roughly. For any form or cutoff, no: completed years must come from anniversaries with the borrow algorithm. The 365.25 shortcut drifts by days across decades and fails exactly at the boundaries that matter.",
      },
    ],
  },
  {
    cta: {
      tool: "age-calculator",
      text: "Get years, months and days — plus the exact day count — with the borrow algorithm done properly, in your browser. No upload, no account, instant.",
    },
  },
];
