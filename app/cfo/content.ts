export const cfoExampleUrl = "https://cfo.linkd.com/retail/example";
export const cfoDemoUrl = "/schedule-demo?focus=cfo";

export const cfoTopics = [
  {
    id: "break-even" as const, label: "Break-even analysis", eyebrow: "Know your target",
    title: "Know what it takes to make a profit.",
    description: "See the sales required to cover modeled costs, compare revenue with break-even, and understand the cushion at each location. Bring a clearer target to your next business review.",
    href: cfoExampleUrl + "#Break-even%20analysis",
    caption: "Interactive illustration · Generated fictional data",
    features: [
      { title: "Monthly & annual targets", copy: "See comparable sales requirements based on the period and cost model you select." },
      { title: "Cost scenarios", copy: "Explore how changes in sales, margin, and costs affect your break-even point." },
      { title: "Margin of safety", copy: "Understand how far revenue sits above or below the modeled target." },
    ],
  },
  {
    id: "associate-roi" as const, label: "Sales associate ROI", eyebrow: "Understand your team’s contribution",
    title: "Look beyond the sales leaderboard.",
    description: "Bring associate sales, gross profit, and compensation together. Understand the contribution behind the sales total and bring better context to coaching, staffing, and compensation conversations.",
    href: cfoExampleUrl + "#Associate%20ROI",
    caption: "Interactive illustration · Fictional associates and pay",
    features: [
      { title: "Return on compensation", copy: "See the gross profit generated per dollar of associate compensation." },
      { title: "Contribution after pay", copy: "Review gross profit remaining after compensation, before other store expenses." },
      { title: "Associate & location detail", copy: "Compare performance and inspect the sales, costs, and pay behind the result." },
    ],
  },
  {
    id: "operating-margin" as const, label: "Operating margin", eyebrow: "Follow profitability through the year",
    title: "See the months that need your attention.",
    description: "Follow operating margin on a month-by-month line graph. Spot seasonal dips, switch between profit dollars and margin percentage, and open a month to understand what drove the result.",
    href: cfoExampleUrl + "#Overview",
    caption: "Interactive illustration · Generated fictional data",
    features: [
      { title: "Year-round perspective", copy: "Keep quieter months and peak season in the same view." },
      { title: "Profit dollars or margin %", copy: "Review both the amount earned and the share of sales your business retains." },
      { title: "Month-level detail", copy: "Follow a point on the line into the revenue and expenses behind that month." },
    ],
  },
];

export const cfoFaqs = [
  { question: "What is the Owner’s Box?", answer: "The Owner’s Box is how we describe Linkd CFO’s view of your business: profitability, expense management, break-even analysis, associate ROI, and the operational context behind the numbers. It gives owners a place to review the business across locations and throughout the year." },
  { question: "How up to date is the information?", answer: "Linkd CFO shows the latest available information from your configured sources, with reporting dates and data coverage. Store activity and accounting reports can update on different schedules. You can see what period a number covers and where more information is still needed." },
  { question: "Can I use it to explore ways to improve profitability?", answer: "Yes. Follow your operating-margin trend, review expenses, compare revenue with modeled break-even targets, and explore associate contribution. Scenario tools help you understand how changes in sales, margin, or cost assumptions could affect your plan." },
  { question: "Can I explore it before connecting my store?", answer: "Yes. The example workspace uses fictional retail data. Explore the financial overview, break-even analysis, and associate ROI without connecting your books or store records." },
  { question: "How do we get started, and what does it cost?", answer: "Request a CFO walkthrough. We’ll discuss your locations, current systems, reporting needs, pricing, and setup scope with you before you get started." },
];
