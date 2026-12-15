export type PlanId = "essential" | "growth" | "advisory";

export interface SubscriptionPlan {
  id: PlanId;
  name: string;
  tagline: string;
  price: number;
  badge?: string;
  highlightNote?: string;
  description: string;
  ctaLabel: string;
  isTopTier?: boolean;
  isPopular?: boolean;
  features: string[];
  deliverables: {
    closeCadence: string;
    accountsLimit: string;
    accountingBasis: string;
    supportLevel: string;
    forecasting: string;
    financialModeling: string;
  };
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: "essential",
    name: "Essential",
    tagline: "Solo & Early Stage",
    price: 200,
    description:
      "Clean, audit-ready monthly books and tax-season clarity without hourly billing surprises.",
    ctaLabel: "Start with Essential",
    features: [
      "Monthly transaction categorization & bank/card reconciliation",
      "Up to 2 connected bank or credit card accounts",
      "Cash-basis Profit & Loss + Balance Sheet",
      "Dedicated Ledgeryak bookkeeper",
      "Year-end tax-ready financial package",
      "Standard email support (48-hour SLA)",
    ],
    deliverables: {
      closeCadence: "By 15th of month",
      accountsLimit: "Up to 2 accounts",
      accountingBasis: "Cash basis",
      supportLevel: "Email (48h SLA)",
      forecasting: "—",
      financialModeling: "—",
    },
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "Growing Businesses",
    price: 400,
    badge: "Most Popular",
    isPopular: true,
    description:
      "Full-cycle accrual bookkeeping, processor sync, and faster monthly closes built for scaling teams.",
    ctaLabel: "Choose Growth",
    features: [
      "Everything in Essential ($200/mo)",
      "Multi-account & processor sync (Stripe, Square, PayPal — up to 6 accounts)",
      "Accrual-basis accounting & revenue recognition",
      "Accounts Payable / Receivable tracking & payroll reconciliation",
      "Guaranteed monthly close by the 10th of the month",
      "Monthly 30-minute financial review call",
    ],
    deliverables: {
      closeCadence: "By 10th of month",
      accountsLimit: "Up to 6 accounts",
      accountingBasis: "Accrual basis",
      supportLevel: "Priority + Monthly call",
      forecasting: "Basic cash snapshot",
      financialModeling: "—",
    },
  },
  {
    id: "advisory",
    name: "Advisory Pro",
    tagline: "Scaling & Investor-Ready",
    price: 600,
    badge: "Forecasting + Modeling",
    highlightNote: "Includes Forecasting & Financial Modeling",
    isTopTier: true,
    description:
      "Executive-grade controller oversight paired with rolling cash flow forecasting and custom 3-statement models.",
    ctaLabel: "Unlock Advisory Pro",
    features: [
      "Everything in Growth ($400/mo)",
      "Rolling 12-month Cash Flow Forecasting & runway tracking",
      "Custom 3-Statement Financial Modeling (P&L, Balance Sheet, Cash Flow)",
      "Interactive Base / Upside / Downside scenario planning",
      "Budget vs. Actuals variance analysis & KPI board pack",
      "Dedicated senior financial controller + bi-weekly strategy sessions",
    ],
    deliverables: {
      closeCadence: "By 7th of month",
      accountsLimit: "Unlimited standard feeds",
      accountingBasis: "Full GAAP-aligned accrual",
      supportLevel: "Dedicated controller + Bi-weekly",
      forecasting: "Rolling 12-mo cash & runway",
      financialModeling: "Custom 3-statement + scenarios",
    },
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  tierBadge: string;
  isProFeature?: boolean;
  iconName:
    | "Layers"
    | "Landmark"
    | "FileSpreadsheet"
    | "ShieldCheck"
    | "TrendingUp"
    | "Calculator";
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "categorization",
    title: "Precision Categorization",
    summary:
      "Every bank swipe, SaaS subscription, and vendor invoice coded accurately to your chart of accounts.",
    tierBadge: "Included from $200/mo",
    iconName: "Layers",
  },
  {
    id: "reconciliation",
    title: "Multi-Feed Reconciliation",
    summary:
      "Automated feeds across checking, credit cards, Stripe, and payroll matched down to the cent.",
    tierBadge: "Included from $200/mo",
    iconName: "Landmark",
  },
  {
    id: "statements",
    title: "Monthly Financial Package",
    summary:
      "Clean Profit & Loss, Balance Sheet, and Cash Flow statements delivered reliably every single month.",
    tierBadge: "Included from $200/mo",
    iconName: "FileSpreadsheet",
  },
  {
    id: "tax-ready",
    title: "Tax-Ready Compliance",
    summary:
      "Organized audit trails, receipt matching, and CPA-ready year-end workpapers with zero scramble.",
    tierBadge: "All Plans ($200–$600)",
    iconName: "ShieldCheck",
  },
  {
    id: "forecasting",
    title: "Cash Flow Forecasting",
    summary:
      "Rolling 12-month cash projections, net burn alerts, and hiring runway visibility updated monthly.",
    tierBadge: "Included in $600/mo Pro",
    isProFeature: true,
    iconName: "TrendingUp",
  },
  {
    id: "modeling",
    title: "3-Statement Financial Modeling",
    summary:
      "Dynamic driver-based P&L, Balance Sheet, and Cash Flow models with upside/downside scenario toggles.",
    tierBadge: "Included in $600/mo Pro",
    isProFeature: true,
    iconName: "Calculator",
  },
];

export type ScenarioKey = "conservative" | "base" | "upside";

export interface ForecastMonth {
  month: string;
  revenue: number;
  expenses: number;
  cashBalance: number;
  netBurn: number;
}

export interface ForecastScenario {
  key: ScenarioKey;
  label: string;
  subtitle: string;
  runwayMonths: string;
  endingCash: string;
  grossMargin: string;
  mrrGrowth: string;
  months: ForecastMonth[];
}

export const FORECAST_SCENARIOS: Record<ScenarioKey, ForecastScenario> = {
  conservative: {
    key: "conservative",
    label: "Conservative",
    subtitle: "Slower pipeline conversion & paused discretionary hiring",
    runwayMonths: "18.5 mo",
    endingCash: "$542K",
    grossMargin: "71.4%",
    mrrGrowth: "+4.2% MoM",
    months: [
      { month: "Jan", revenue: 62, expenses: 78, cashBalance: 640, netBurn: -16 },
      { month: "Feb", revenue: 65, expenses: 79, cashBalance: 626, netBurn: -14 },
      { month: "Mar", revenue: 67, expenses: 80, cashBalance: 613, netBurn: -13 },
      { month: "Apr", revenue: 70, expenses: 81, cashBalance: 602, netBurn: -11 },
      { month: "May", revenue: 73, expenses: 82, cashBalance: 591, netBurn: -9 },
      { month: "Jun", revenue: 76, expenses: 83, cashBalance: 584, netBurn: -7 },
      { month: "Jul", revenue: 78, expenses: 84, cashBalance: 578, netBurn: -6 },
      { month: "Aug", revenue: 81, expenses: 86, cashBalance: 573, netBurn: -5 },
      { month: "Sep", revenue: 84, expenses: 87, cashBalance: 570, netBurn: -3 },
      { month: "Oct", revenue: 88, expenses: 92, cashBalance: 566, netBurn: -4 },
      { month: "Nov", revenue: 91, expenses: 103, cashBalance: 554, netBurn: -12 },
      { month: "Dec", revenue: 94, expenses: 106, cashBalance: 542, netBurn: -12 },
    ],
  },
  base: {
    key: "base",
    label: "Base Case",
    subtitle: "Steady historical conversion with planned Q3 team expansion",
    runwayMonths: "24+ mo",
    endingCash: "$748K",
    grossMargin: "76.8%",
    mrrGrowth: "+7.8% MoM",
    months: [
      { month: "Jan", revenue: 64, expenses: 78, cashBalance: 642, netBurn: -14 },
      { month: "Feb", revenue: 69, expenses: 79, cashBalance: 632, netBurn: -10 },
      { month: "Mar", revenue: 75, expenses: 81, cashBalance: 626, netBurn: -6 },
      { month: "Apr", revenue: 81, expenses: 83, cashBalance: 624, netBurn: -2 },
      { month: "May", revenue: 88, expenses: 85, cashBalance: 627, netBurn: 3 },
      { month: "Jun", revenue: 95, expenses: 88, cashBalance: 634, netBurn: 7 },
      { month: "Jul", revenue: 102, expenses: 91, cashBalance: 645, netBurn: 11 },
      { month: "Aug", revenue: 110, expenses: 94, cashBalance: 661, netBurn: 16 },
      { month: "Sep", revenue: 118, expenses: 98, cashBalance: 681, netBurn: 20 },
      { month: "Oct", revenue: 126, expenses: 104, cashBalance: 703, netBurn: 22 },
      { month: "Nov", revenue: 134, expenses: 111, cashBalance: 726, netBurn: 23 },
      { month: "Dec", revenue: 142, expenses: 120, cashBalance: 748, netBurn: 22 },
    ],
  },
  upside: {
    key: "upside",
    label: "Growth Upside",
    subtitle: "Enterprise tier launch + accelerated annual prepay collections",
    runwayMonths: "Cashflow+",
    endingCash: "$985K",
    grossMargin: "81.2%",
    mrrGrowth: "+11.4% MoM",
    months: [
      { month: "Jan", revenue: 68, expenses: 79, cashBalance: 645, netBurn: -11 },
      { month: "Feb", revenue: 76, expenses: 81, cashBalance: 640, netBurn: -5 },
      { month: "Mar", revenue: 86, expenses: 84, cashBalance: 642, netBurn: 2 },
      { month: "Apr", revenue: 96, expenses: 87, cashBalance: 651, netBurn: 9 },
      { month: "May", revenue: 108, expenses: 91, cashBalance: 668, netBurn: 17 },
      { month: "Jun", revenue: 121, expenses: 95, cashBalance: 694, netBurn: 26 },
      { month: "Jul", revenue: 135, expenses: 100, cashBalance: 729, netBurn: 35 },
      { month: "Aug", revenue: 150, expenses: 106, cashBalance: 773, netBurn: 44 },
      { month: "Sep", revenue: 166, expenses: 112, cashBalance: 827, netBurn: 54 },
      { month: "Oct", revenue: 182, expenses: 121, cashBalance: 888, netBurn: 61 },
      { month: "Nov", revenue: 196, expenses: 135, cashBalance: 949, netBurn: 61 },
      { month: "Dec", revenue: 210, expenses: 174, cashBalance: 985, netBurn: 36 },
    ],
  },
};

export const ONBOARDING_STEPS = [
  {
    step: "01",
    title: "Connect Your Financial Stack",
    duration: "10 minutes",
    description:
      "Link bank accounts, corporate cards, Stripe, and payroll via read-only Plaid or QuickBooks/Xero permissions.",
  },
  {
    step: "02",
    title: "Dedicated Team Reconciles & Cleans",
    duration: "Days 1–5",
    description:
      "Your Ledgeryak bookkeeper structures your chart of accounts, reconciles balances, and builds your close checklist.",
  },
  {
    step: "03",
    title: "Monthly Books & Live Forecasts",
    duration: "Every Month",
    description:
      "Receive accurate P&L and Balance Sheet statements—plus rolling cash forecasts and 3-statement models on the $600/mo tier.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Can I start on the $200/mo plan and upgrade to $600/mo later?",
    answer:
      "Yes. Many Ledgeryak clients start at $200/mo for clean monthly bookkeeping and upgrade seamlessly to $400/mo or $600/mo as transaction volume grows or when they need cash flow forecasting and financial modeling for fundraising or hiring decisions.",
  },
  {
    question: "What exactly is included in Forecasting & Financial Modeling ($600/mo)?",
    answer:
      "Your senior controller builds and maintains a custom 3-statement model (Profit & Loss, Balance Sheet, and Cash Flow) tailored to your revenue drivers and hiring plan. Every month, we update actuals against budget, refresh your rolling 12-month cash runway forecast, and run Conservative, Base, and Upside scenarios with you.",
  },
  {
    question: "Why is pricing capped at $600/mo right now?",
    answer:
      "We designed Ledgeryak to replace opaque hourly retainers with predictable subscriptions between $200 and $600/mo for early-stage and growing businesses. Everything is flat-rate month-to-month with zero hidden setup or close fees.",
  },
  {
    question: "Which accounting software and banks do you support?",
    answer:
      "We integrate natively with QuickBooks Online, Xero, Mercury, Brex, Ramp, Stripe, Gusto, Rippling, Square, PayPal, and over 11,000 US and international bank feeds via Plaid.",
  },
  {
    question: "Are there any long-term contracts?",
    answer:
      "Never. All Ledgeryak subscriptions ($200, $400, and $600/mo) are month-to-month. You can pause, switch tiers, or cancel anytime with 14 days notice before your next billing cycle.",
  },
];

export const INTEGRATIONS = [
  { name: "QuickBooks Online", category: "General Ledger" },
  { name: "Xero", category: "General Ledger" },
  { name: "Stripe", category: "Payments" },
  { name: "Mercury", category: "Banking" },
  { name: "Brex", category: "Corporate Cards" },
  { name: "Gusto", category: "Payroll" },
  { name: "Plaid", category: "Bank Feeds" },
];
