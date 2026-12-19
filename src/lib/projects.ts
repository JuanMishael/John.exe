export type Shot = { src: string; alt: string };

export type Project = {
  slug: string;
  name: string;
  category: string;
  blurb: string;
  tags: string[];
  problem: string;
  role: string;
  challenge: string;
  outcome: string;
  /* optional — files live in public/projects/; without any, the striped placeholder shows */
  shots?: Shot[];
};

export const PROJECTS: Project[] = [
  {
    slug: "market-pulse",
    name: "Market Pulse",
    category: "MOBILE · REAL-TIME",
    blurb: "A real-time US stock market app: live prices, top movers, sector performance and market news, with a watchlist that needs no account.",
    tags: ["React Native", "Expo", "Finnhub API", "AsyncStorage"],
    shots: [
      { src: "/projects/marketpulse-home.jpg", alt: "MarketPulse's home screen: the S&P 500, NASDAQ and Dow, the day's biggest mover, and top gainers with sparklines" },
      { src: "/projects/marketpulse-sectors.jpg", alt: "MarketPulse's sectors screen: eight industries with their stock counts and daily change" },
    ],
    problem: "Free stock apps were cluttered or wanted an account before showing anything — I wanted a clean read on the market and my own watchlist.",
    role: "Solo project: designed the neobrutalist UI as a browser prototype first, then built the React Native app on Finnhub and Yahoo Finance data.",
    challenge: "Stitching two data sources into one live view — quotes, candles and news from Finnhub, the major indices from Yahoo — while knowing whether the market is pre-market, open, after-hours or shut for the weekend.",
    outcome: "An installable Android app with live quotes, 1W/1M/1Y candle charts, sectors and news, refreshing itself in the background every hour.",
  },
  {
    slug: "deployment-patcher",
    name: "Deployment Patcher",
    category: "INTERNAL TOOL",
    blurb: "A .NET online file explorer that turns a multi-step manual deploy patch into just drag and drop.",
    tags: [".NET", "C#", "CLI"],
    problem: "Patching a production deployment took a long checklist of manual steps, prone to being skipped under pressure.",
    role: "Built solo for the team: scoped the workflow, wrote the CLI, and rolled it out with docs.",
    challenge: "Making the tool safe to run under pressure — clear dry-run output and no silent failures.",
    outcome: "Cut a 20-minute manual patch process down to a single command the whole team now relies on.",
  },
  {
    slug: "automation-tool",
    name: "Automation Tool",
    category: "QA · TESTING",
    blurb: "A Playwright + Appium suite covering web and mobile regression in one run.",
    tags: ["Playwright", "Appium", "TypeScript"],
    problem: "Web and mobile regression testing lived in two disconnected manual processes, both slow and easy to skip.",
    role: "Designed and built the shared test framework and CI wiring.",
    challenge: "Getting Playwright (web) and Appium (mobile) to share fixtures and reporting without duplicating test logic.",
    outcome: "One suite, one report, running on every merge — catching regressions before QA ever sees them.",
  },
  {
    slug: "dialga",
    name: "Dialga",
    category: "MOBILE",
    blurb: "A time tracker for people who forget to start the timer — clock in with one tap, or add the session afterwards.",
    tags: ["React Native", "Expo", "AsyncStorage", "SheetJS"],
    shots: [
      { src: "/projects/dialga-activities.jpg", alt: "Dialga's activity list, each with total hours, sessions and average session length" },
      { src: "/projects/dialga-new-activity.jpg", alt: "Creating an activity in Dialga: a name, an emoji icon, a colour and a category" },
      { src: "/projects/dialga-detail.jpg", alt: "An activity's detail sheet in Dialga, with its stats and logged sessions" },
    ],
    problem: "Most time trackers assume you remember to hit start — I never do.",
    role: "Solo build: the React Native app, its on-device storage, the pixel UI and the CSV/Excel export.",
    challenge: "Keeping the record honest: a running session survives the app being killed and picks up on reopen, and every time is stored in local time so a timezone change can't shift a day's hours.",
    outcome: "One-tap clock in/out, a weekly history chart and CSV or Excel export, one sheet per activity — no account, and the data never leaves the phone.",
  },
  {
    slug: "vantor",
    name: "Vantor App",
    category: "DESKTOP",
    blurb: "An Electron desktop tool wrapping a React front end around local workflows.",
    tags: ["Electron", "React", "Node.js"],
    shots: [
      { src: "/projects/vantor-main.png", alt: "VantorExtract's main screen: a drop zone for a .geojson file and a Process button" },
      { src: "/projects/vantor-filters.png", alt: "VantorExtract's filters: satellite collections, ground resolution, cloud cover and a date range" },
    ],
    problem: "A recurring local workflow needed a proper interface instead of scattered scripts.",
    role: "Built the Electron shell, the React UI, and the Node.js integration layer.",
    challenge: "Keeping the app feeling native — window behavior, file access, and performance — while shipping fast in web tech.",
    outcome: "A desktop tool that replaced a folder of ad-hoc scripts with one interface people actually open.",
  },
  {
    slug: "telco-platform",
    name: "Telco Web App",
    category: "ENTERPRISE",
    blurb: "A large-scale .NET platform supporting enterprise telecom operations.",
    tags: [".NET", "C#", "SQL Server"],
    problem: "Details are under NDA, but the shape of it: legacy processes needed a modern, reliable web platform at enterprise scale.",
    role: "Full-stack contributor on a larger team — backend services in .NET, front-end features, and data layer work.",
    challenge: "Working within strict enterprise constraints — uptime, security review, and integration with existing systems.",
    outcome: "A platform now running core operations in production, with my work shipped across multiple releases.",
  },
  {
    slug: "trash-classifier",
    name: "Trash Segregation Classifier",
    category: "ML",
    blurb: "An on-device TensorFlow Lite model that sorts trash by camera in real time.",
    tags: ["TensorFlow Lite", "Python"],
    problem: "Manual waste sorting is inconsistent — a lightweight, on-device classifier could help get it right at the point of disposal.",
    role: "Trained and tuned the model, and built the on-device inference pipeline.",
    challenge: "Getting real-time inference and reasonable accuracy on-device without a cloud round-trip.",
    outcome: "A working prototype that classifies trash by camera in real time, fully on-device.",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
