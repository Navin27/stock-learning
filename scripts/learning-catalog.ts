/**
 * Structured learning paths: layman → FA/growth → technical & swing.
 * Imported by seed-courses.ts (excluded from app tsconfig — run via tsx).
 */

export type QuizQ = { id: string; prompt: string; options: string[]; correctIndex: number };

export type CatalogLesson = {
  title: string;
  slug: string;
  excerpt: string;
  contentMd: string;
  order: number;
  chartSeries?: { name: string; color?: string; points: { label: string; value: number }[] }[];
  examples?: string[];
  quiz: QuizQ[];
};

export type CatalogModule = { title: string; slug: string; order: number; lessons: CatalogLesson[] };

export type CatalogCourse = {
  course: {
    title: string;
    slug: string;
    level: "beginner" | "intermediate" | "advanced";
    description: string;
    order: number;
  };
  modules: CatalogModule[];
};

const q = (id: string, prompt: string, options: string[], correctIndex: number): QuizQ => ({
  id,
  prompt,
  options,
  correctIndex,
});

/** Slugs of the first-generation catalog — hidden after v2 seed. */
export const DEPRECATED_COURSE_SLUGS = [
  "beginner-markets",
  "intermediate-technicals",
  "advanced-strategy",
];

export const LEARNING_PATH: CatalogCourse[] = [
  {
    course: {
      title: "Path 1 — Stock fundamentals: from layman to market-ready",
      slug: "fundamentals-layman-to-ready",
      level: "beginner",
      description:
        "Structured basics: what a stock is, DEMAT & accounts, broker economics, every essential cash-market term (orders, prices, circuits, corporate actions), settlement, and survival mindset.",
      order: 1,
    },
    modules: [
      {
        title: "Section A — What equity is (before you open an account)",
        slug: "section-equity-basics",
        order: 1,
        lessons: [
          {
            title: "What is a stock (share) and why it exists",
            slug: "what-is-a-stock-share",
            excerpt: "Ownership, limited liability, and what you actually buy on the exchange.",
            order: 1,
            contentMd: `## What is a stock?

A **stock** (or **share**) is a standardized unit of **ownership** in a public company. Owning shares typically gives you:

- A claim on **residual** earnings after debt and preferred obligations (via dividends when declared, and long-term value via growth).
- **Voting rights** in many jurisdictions (class of share matters).

You are **not** lending money to the company (that is a bond). You are buying a slice of the equity cap table that trades in a **secondary market** after the IPO.

### Why companies list

Listing exchanges **liquidity** and a **public currency** (the share price) for acquisitions, employee stock plans, and future capital raises.

### Layman takeaway

If the business compounds value per share faster than alternatives, your slice can appreciate — but **nothing is guaranteed**; price also reflects mood, liquidity, and macro shocks.`,
            quiz: [
              q("eq1", "A common stock primarily represents:", ["A loan to the firm", "Fractional equity ownership", "A fixed coupon", "A futures contract"], 1),
              q("eq2", "The secondary market is where:", ["IPO shares are first sold", "Existing shareholders trade among themselves", "Only bonds trade", "Regulators set daily prices"], 1),
            ],
          },
          {
            title: "Primary vs secondary market & IPO basics",
            slug: "primary-secondary-ipo-basics",
            excerpt: "Where capital is raised vs where you normally trade.",
            order: 2,
            contentMd: `## Primary market

**Primary issuance** is when the company (or large holders via offer for sale) sells **new or existing** shares to investors — IPO, FPO, rights issue, QIP, etc. Capital may flow to the company (new shares) or to selling shareholders (OFS).

## Secondary market

After listing, most daily activity is **secondary trading**: buyers and sellers matched on the exchange **order book**. The company is not a party to each trade.

### IPO in one paragraph

An **IPO** converts private ownership into a **free-float** that price-discovers continuously. Post-IPO, your edge is **analysis and discipline**, not early allocation luck.`,
            quiz: [
              q("ip1", "In a typical secondary-market trade, cash goes to:", ["The exchange only", "The selling counterparty", "The company automatically", "The government only"], 1),
              q("ip2", "An IPO is primarily:", ["A bond auction", "A path for shares to become publicly tradable", "A guaranteed profit event", "A tax filing"], 1),
            ],
          },
          {
            title: "Indices: Sensex, Nifty, and what they measure",
            slug: "stock-indices-explained",
            excerpt: "Baskets, not individual advice — benchmarks for the market mood.",
            order: 3,
            contentMd: `## What is an index?

An **index** is a **rules-based basket** of stocks (by size, liquidity, sector, etc.). Examples: **Nifty 50**, **Sensex**. The index level is a **summary statistic** of that basket’s performance — useful as a **benchmark**, not as a buy signal by itself.

### Why indices matter to learners

- They teach **diversification** and **base rates** (how the broad market behaves over decades).
- They anchor **relative performance** (did your stock add alpha vs its sector index?).`,
            examples: ["Nifty Bank tracks large banks; sector indices help sector rotation studies."],
            chartSeries: [
              {
                name: "Illustrative index level",
                points: [
                  { label: "M1", value: 100 },
                  { label: "M2", value: 102 },
                  { label: "M3", value: 101 },
                  { label: "M4", value: 105 },
                ],
              },
            ],
            quiz: [
              q("ix1", "An equity index is best described as:", ["One guaranteed stock", "A weighted basket of shares", "A bond yield curve", "A tax bracket"], 1),
              q("ix2", "Indices are most useful for:", ["Replacing company research", "Benchmarking and context", "Avoiding all risk", "Fixing daily prices"], 1),
            ],
          },
        ],
      },
      {
        title: "Section B — DEMAT, trading account & why you need them",
        slug: "section-demat-and-account",
        order: 2,
        lessons: [
          {
            title: "What is a DEMAT account and why you need it",
            slug: "what-is-demat-why-you-need-it",
            excerpt: "Electronic book-entry of shares — legal and practical reasons.",
            order: 1,
            contentMd: `## What is DEMAT?

**DEMAT** (dematerialised) means your shares are held as **electronic book entries** with a **depository** (in India: **NSDL** or **CDSL**) through your **Depository Participant (DP)** — usually your broker or bank.

### Why you need it

Modern exchanges settle trades in **dematerialised form**. Without DEMAT-compatible settlement, you cannot **hold or transfer** listed shares cleanly in the T+1 ecosystem.

### What DEMAT is *not*

- Not a **bank savings account** for cash interest.
- Not proof of **profit skill** — it is **infrastructure**.

### Safety mental model

Your **securities balance** sits with the depository chain; **cash** for purchases sits with the broker’s **trading** / clearing arrangement. Segregation and statements are your hygiene checklist.`,
            quiz: [
              q("dm1", "DEMAT primarily holds:", ["Physical share certificates in a locker", "Electronic records of securities", "Only mutual funds", "Only currency"], 1),
              q("dm2", "A Depository Participant (DP) is:", ["The stock exchange", "An intermediary between you and the depository", "A rating agency", "The company CEO"], 1),
            ],
          },
          {
            title: "Trading account vs DEMAT — cash path vs securities path",
            slug: "trading-account-vs-demat",
            excerpt: "Two rails that work together on each buy/sell.",
            order: 2,
            contentMd: `## Trading account

Your **trading account** is the **front door for orders**: margin checks, order placement, brokerage, taxes, and reporting. **Cash** (or pledged collateral rules) lives in the broker/clearing ecosystem.

## DEMAT account

Your **DEMAT** is the **securities ledger**: credited on buy settlement, debited on sell settlement.

### One buy, two rails

1. Order routed → trade executed → **funds** debited (trading/clearing).
2. **Shares** credited to DEMAT on **settlement** (e.g. T+1 for cash market in India).

### Layman takeaway

Think **wallet + warehouse**: trading account is the **wallet/process**, DEMAT is the **warehouse receipt chain** for shares.`,
            quiz: [
              q("tr1", "On a normal cash-market buy, shares typically appear in DEMAT:", ["Instantly at click", "After settlement cycle completes", "Never", "Only if you send physical certificates"], 1),
              q("tr2", "Order placement happens through:", ["Only the depository website", "The trading/broker platform", "The company secretary", "The RBI retail portal"], 1),
            ],
          },
          {
            title: "Brokers, charges (STT, brokerage), and choosing wisely",
            slug: "brokers-charges-and-choosing",
            excerpt: "Where costs hide and why they matter for returns.",
            order: 3,
            contentMd: `## What a broker does

Routes your orders, provides **risk/margin** systems, statements, and often research/education. They earn **brokerage** and may charge **platform** fees.

### Common cost buckets (varies by market)

- **Brokerage** — per order / % of turnover slabs.
- **STT / transaction taxes** — statutory, not negotiable.
- **Exchange / SEBI / clearing** charges — small but real.
- **GST** on services.

### Teaching point

A frequent trader feels **friction** more than a long-term investor. **Costs are certain**; edge is uncertain — model them in your expectancy.`,
            quiz: [
              q("br1", "STT (securities transaction tax) is typically:", ["Negotiated down to zero with skill", "A statutory levy on trades", "Paid only on losses", "Optional for retail"], 1),
              q("br2", "Brokerage affects:", ["Only IPO allotments", "Net returns especially for active strategies", "Index construction", "Dividend record date"], 1),
            ],
          },
        ],
      },
      {
        title: "Section C — Order types & execution vocabulary",
        slug: "section-orders-vocabulary",
        order: 3,
        lessons: [
          {
            title: "Market order vs limit order",
            slug: "market-order-vs-limit-order",
            excerpt: "Speed vs price control.",
            order: 1,
            contentMd: `## Market order

Executes **now** against the best opposite-side quotes until filled or rejected — **price is not guaranteed** beyond what the book offers at that instant (slippage in fast markets).

## Limit order

Rests in the book until **price-time priority** allows a match at **your limit or better**. You may **not** fill if price never trades through your level.

### When learners use which

- **Limit** when price discipline matters.
- **Market** when immediacy dominates and slippage is acceptable (liquidity permitting).`,
            quiz: [
              q("or1", "A pure market order emphasizes:", ["Guaranteed closing price next week", "Immediate execution subject to available liquidity", "Fixed dividend", "Bond duration"], 1),
              q("or2", "A limit buy at ₹100 fills when:", ["Never if price is below ₹100", "There is a willing seller at ≤ ₹100 per priority rules", "Regulator approves", "Only at exactly ₹100.00"], 1),
            ],
          },
          {
            title: "Stop-loss, trigger price, SL vs SL-M",
            slug: "stop-loss-trigger-sl-vs-sl-m",
            excerpt: "Protection orders and gap risk.",
            order: 2,
            contentMd: `## Stop-loss (protective stop)

A **stop** order **arms** when the market **trades through your trigger** (exchange rules define “trade through”). Once armed, it behaves like a **market** or **limit** exit depending on product (e.g. **SL** vs **SL-M** variants on Indian retail platforms — names vary by broker UI).

### Trigger price vs limit price (conceptual)

- **Trigger** — the alarm threshold.
- **Limit** (where applicable) — the worst price you accept **after** trigger — may leave you **unfilled** in a gap.

### Gap risk

Stops are **not magic** — prices can **open beyond** your stop in gap events; slippage can exceed expectations.

### Teaching emphasis

Stops are **risk infrastructure**, not alpha. Pair with **position sizing** and **liquidity** awareness.`,
            quiz: [
              q("st1", "A stop-loss primarily helps with:", ["Guaranteed profit", "Defining pre-defined exit / risk points", "Eliminating gaps", "Removing brokerage"], 1),
              q("st2", "Gap-down open through your stop suggests:", ["Zero risk ever", "Stop may execute far from prior trigger intuition", "Market is closed", "DEMAT is frozen"], 1),
            ],
          },
          {
            title: "Day order, IOC, GTC (validity) and special sessions",
            slug: "order-validity-and-sessions",
            excerpt: "Time-in-force and auction concepts at a high level.",
            order: 3,
            contentMd: `## Validity

- **DAY** — cancels end of session if unfilled.
- **IOC** — immediate or cancel remainder.
- **GTC / GTT** styles — carry until hit or cancelled (product-dependent).

### Special sessions / auctions

Exchanges run **pre-open**, **call auctions**, or **surveillance-driven** sessions — your fills and volatility can differ from continuous sessions.

### Layman takeaway

Always know **until when** your resting order lives.`,
            quiz: [
              q("va1", "A DAY order typically:", ["Stays forever automatically", "Expires at session end if not filled", "Buys bonds only", "Sets dividend rate"], 1),
              q("va2", "IOC means:", ["Investor-only club", "Fill immediately what you can; cancel the rest", "Guaranteed full fill", "IPO only"], 1),
            ],
          },
        ],
      },
      {
        title: "Section D — Prices, liquidity & market-structure terms",
        slug: "section-prices-liquidity",
        order: 4,
        lessons: [
          {
            title: "Last traded price (LTP), open, high, low, close",
            slug: "ltp-ohlc-explained",
            excerpt: "What each field in a quote means.",
            order: 1,
            contentMd: `## LTP

**Last traded price** — price of the **most recent match**. It updates with each trade; it is **not** a promise of the next fill.

## OHLC

- **Open** — first trade of the session (definition can vary by exchange rules).
- **High / Low** — extremes traded.
- **Close** — last trade of session (or official closing auction print).

### Why OHLC matters

Candlesticks compress **auction path** into a visual; understanding OHLC prevents naive “LTP-only” decisions.`,
            chartSeries: [
              {
                name: "Session schematic (close path)",
                points: [
                  { label: "O", value: 100 },
                  { label: "H", value: 104 },
                  { label: "L", value: 99 },
                  { label: "C", value: 102 },
                ],
              },
            ],
            quiz: [
              q("oh1", "LTP reflects:", ["The next guaranteed trade", "The most recent executed trade", "Company book value", "Face value only"], 1),
              q("oh2", "The 'high' of a session is:", ["The CEO salary", "The highest traded price in that window", "The IPO price always", "The NAV of a mutual fund"], 1),
            ],
          },
          {
            title: "Bid, ask, spread, and market depth",
            slug: "bid-ask-spread-market-depth",
            excerpt: "Order book literacy for any serious learner.",
            order: 2,
            contentMd: `## Bid and ask

- **Bid** — highest price buyers are willing to pay **now**.
- **Ask / offer** — lowest price sellers demand **now**.

## Spread

**Ask − bid** — **transaction cost** proxy for immediacy. Wide spreads often mean **thin liquidity** or stress.

## Market depth

Queues of passive orders at multiple prices — teaches **absorption**, **walls**, and **slippage** intuition (advanced reading comes in Path 3).`,
            quiz: [
              q("bd1", "The bid side of the book represents:", ["Sellers' limit prices", "Buyers' limit prices", "Dividend rate", "Face value"], 1),
              q("bd2", "A wider spread often suggests:", ["More immediacy cost / thinner liquidity", "Guaranteed profit", "No trading allowed", "IPO lock"], 0),
            ],
          },
          {
            title: "Volume, turnover, and circuit limits (price bands)",
            slug: "volume-and-circuit-limits",
            excerpt: "Participation and exchange safety brakes.",
            order: 3,
            contentMd: `## Volume & turnover

**Volume** — shares/contracts traded. **Turnover** — value traded (roughly volume × price path). Spikes flag **events** or **liquidity shifts**.

## Circuits / price bands

Exchanges impose **daily movement limits** or surveillance bands to damp disorderly moves — you may see **freeze**, **call auction**, or **trade halt** behaviors.

### Teaching point

Circuits explain **“my stop didn’t behave like the chart”** stories — rules and gaps matter.`,
            quiz: [
              q("vo1", "Unusually high volume can signal:", ["Nothing ever", "Heightened interest or event risk", "Fixed NAV", "Guaranteed mean reversion"], 1),
              q("vo2", "Circuit filters exist partly to:", ["Set fair value forever", "Reduce disorderly discontinuities", "Ban retail", "Eliminate brokers"], 1),
            ],
          },
        ],
      },
      {
        title: "Section E — Corporate actions, settlement, risk mindset",
        slug: "section-corporate-risk",
        order: 5,
        lessons: [
          {
            title: "Dividend, record date, ex-date (basics)",
            slug: "dividend-record-ex-date-basics",
            excerpt: "Cash distribution and price adjustment intuition.",
            order: 1,
            contentMd: `## Dividend

A **dividend** is a distribution of profits (usually cash) to eligible shareholders per **board proposal** and **corporate action timeline**.

### Record date vs ex-date

- **Record date** — company checks eligible holders from **depository** records.
- **Ex-date** — first day **without** dividend entitlement in the **secondary** price; prices typically **adjust** for the cash payout (all else equal).

### Layman note

Dividend yield is **not** total return; growth vs payout tradeoffs define **capital allocation** quality (Path 2).`,
            quiz: [
              q("dv1", "Ex-dividend date generally means:", ["Guaranteed bonus shares", "Buyers on/after may not get the declared dividend", "IPO opens", "Stock stops trading"], 1),
              q("dv2", "Dividends are:", ["Always fixed forever", "Declared by the board subject to approvals/process", "A tax-free bond", "Same as stock split"], 1),
            ],
          },
          {
            title: "Stock split, bonus, rights (vocabulary level)",
            slug: "split-bonus-rights-vocabulary",
            excerpt: "Share count vs price — avoid folklore.",
            order: 2,
            contentMd: `## Stock split

**More shares, lower price per share** — economic stake per rupee invested unchanged **before frictions** (splits aid liquidity/mental accounting).

## Bonus issue

Additional shares from **reserves** per entitlement ratio — similar **per-share normalization** intuition.

## Rights issue

Chance to **subscribe new shares** at an **offer price** — can dilute if you skip and others participate.

### Teaching point

Corporate actions change **labels and counts** — always reconcile **your cost basis** and **tax** with your broker statements.`,
            quiz: [
              q("ca1", "A 1:1 bonus generally:", ["Changes enterprise value mechanically by itself", "Increases share count; price adjusts downward in principle", "Removes DEMAT need", "Guarantees higher EPS"], 1),
              q("ca2", "A rights issue offers:", ["Free insurance", "Eligible shareholders a chance to subscribe new shares", "A bond default", "Index inclusion"], 1),
            ],
          },
          {
            title: "Settlement (T+1), margins, and pledge (intro)",
            slug: "settlement-t1-margins-pledge-intro",
            excerpt: "When ownership actually moves.",
            order: 3,
            contentMd: `## T+1 settlement (cash equity, India context)

Trade day **T**; settlement often **T+1 business day** — shares and funds **exchange hands** via clearing.

## Margins

Brokers collect **margin** per exchange **SPAN / exposure** rules for derivatives; for cash, pay-in rules still matter for **leverage** products.

## Pledge

**Pledge** of holdings for **margin** or loans — you still own subject to **lien** rules; **unpledge** risk and **corporate action** entitlements need care.

### Layman takeaway

**Traded ≠ settled** until the settlement chain completes.`,
            quiz: [
              q("se1", "Settlement primarily finalizes:", ["Instagram followers", "Exchange of securities vs funds per rules", "IPO marketing", "Index divisor"], 1),
              q("se2", "Pledged shares typically:", ["Cannot exist", "May carry liens affecting sale/withdrawal until released", "Auto-sell daily", "Remove voting forever"], 1),
            ],
          },
          {
            title: "Risk, diversification, and realistic expectations",
            slug: "risk-diversification-expectations",
            excerpt: "Survival chapter before analysis paths.",
            order: 4,
            contentMd: `## Risk is not a bug

**Risk** is the distribution of outcomes wider than you like. Markets compensate **risk-bearing** unevenly and non-linearly.

## Diversification

**Diversification** reduces **idiosyncratic** shock from one name — not **systemic** macro shocks.

## Expectations

- No holy grail indicator.
- Costs and taxes are certain.
- Process beats prophecy.

### Transition

Path 2 teaches **business reading**; Path 3 teaches **auction reading** — complementary skills, different failure modes.`,
            quiz: [
              q("rk1", "Diversification mainly reduces:", ["All risk including systemic", "Concentration to single-name shocks (idiosyncratic)", "Brokerage to zero", "Tax filing"], 1),
              q("rk2", "A realistic retail goal is:", ["Never lose", "Build competence with defined risk", "Beat every fund every quarter", "Ignore costs"], 1),
            ],
          },
        ],
      },
    ],
  },
  {
    course: {
      title: "Path 2 — Fundamental & growth analysis (business + numbers)",
      slug: "analysis-fundamental-growth",
      level: "intermediate",
      description:
        "Read financial statements, judge profitability and balance-sheet strength, analyse growth, valuation, moat, and thesis. Includes Screener.in-style key metrics: snapshot ratios, bank/NBFC P&L & NPA, and shareholding pattern — with interpretation, not one-number ‘holy grails’.",
      order: 2,
    },
    modules: [
      {
        title: "Section F — Financial statements (P&L, balance sheet, cash flow)",
        slug: "section-financial-statements",
        order: 1,
        lessons: [
          {
            title: "Income statement: revenue to profit after tax",
            slug: "income-statement-revenue-to-pat",
            excerpt: "Gross → EBITDA → PBT → PAT map.",
            order: 1,
            contentMd: `## Income statement (P&L)

Flows over a period: **Revenue** minus costs → **PAT** (profit after tax). Intermediate lines include **gross profit**, **EBITDA**, **depreciation**, **interest**, and **tax**.

### Why structure matters

Analysts **normalize** earnings (one-offs, cycles) to see **recurring** economics.

### Layman bridge

If revenue grows but **cash conversion** is weak, Path 2 later asks **why** (working capital, capex, recognition).`,
            quiz: [
              q("fa1", "EBITDA is often used as:", ["Cash in bank always", "A pre-interest, pre-tax operating earnings proxy", "Dividend rate", "Share count"], 1),
              q("fa2", "PAT is:", ["Same as revenue always", "Profit after tax for the period", "Only EBITDA", "Only gross profit"], 1),
            ],
          },
          {
            title: "Balance sheet: assets, liabilities, and equity",
            slug: "balance-sheet-assets-liabilities-equity",
            excerpt: "Stock vs flow — snapshot solvency.",
            order: 2,
            contentMd: `## Balance sheet snapshot

**Assets** = **Liabilities** + **Shareholders’ equity** at a date.

### Key buckets

- **Current assets** vs **non-current** (liquidity vs long-lived).
- **Debt** vs **equity financing** (leverage and cost of capital).
- **Reserves** built from retained earnings.

### Teaching point

**Earnings quality** must reconcile to **balance sheet expansion** (are profits **real** on the balance sheet?).`,
            quiz: [
              q("bs1", "Assets = Liabilities + Equity is:", ["Optional", "The accounting identity for a balance sheet", "Only for banks", "A tax formula"], 1),
              q("bs2", "Higher leverage generally means:", ["Always higher returns with no risk", "More fixed financial obligations", "No interest payments", "No equity"], 1),
            ],
          },
          {
            title: "Cash flow statement: CFO, investing, financing",
            slug: "cash-flow-cfo-cfi-cff",
            excerpt: "Profits ≠ cash timing.",
            order: 3,
            contentMd: `## Three sections

- **CFO** — cash from core operations.
- **CFI** — capex, M&A, investments.
- **CFF** — debt/equity raises, repayments, dividends.

### Free cash flow intuition

**FCF** ≈ cash available after maintaining/growing the asset base — links to **dividend capacity** and **reinvestment**.

### Red flag teaser

PAT up but **CFO weak** → investigate **working capital**, **revenue recognition**, or **capex intensity**.`,
            quiz: [
              q("cf1", "CFO focuses on:", ["Only bond coupons", "Cash generated by core operations", "Only marketing", "IPO fees only"], 1),
              q("cf2", "Heavy capex typically shows up in:", ["CFO only", "CFI", "CFF only", "Index divisor"], 1),
            ],
          },
        ],
      },
      {
        title: "Section G — Margins, returns, leverage, growth",
        slug: "section-margins-growth",
        order: 2,
        lessons: [
          {
            title: "Margins: gross, operating, and net",
            slug: "margins-gross-operating-net",
            excerpt: "Where the business bleeds or scales.",
            order: 1,
            contentMd: `## Margins

**Gross margin** — pricing power vs direct costs. **Operating margin** — includes opex. **Net margin** — after interest/tax/exceptionals.

### Compare apples

Use **peer groups** and **same accounting policies** when comparing margins across companies.`,
            quiz: [
              q("mg1", "Rising gross margin with stable pricing may suggest:", ["Always fraud", "Mix shift or cost efficiency (investigate)", "No revenue", "Bond default"], 1),
              q("mg2", "Net margin includes:", ["Only COGS", "Interest and tax effects among others", "Only EBITDA", "Only share count"], 1),
            ],
          },
          {
            title: "ROE, ROCE, and capital efficiency",
            slug: "roe-roce-capital-efficiency",
            excerpt: "What management does with each rupee of capital.",
            order: 2,
            contentMd: `## ROE / ROCE (intuition)

**ROE** — return on equity; **ROCE** — return on capital employed (definitions vary by analyst convention).

### Teaching angle

High ROE with **unsustainable leverage** is fragile. Pair **returns** with **risk** on the balance sheet.`,
            quiz: [
              q("ro1", "ROE generally relates:", ["Price to sales only", "Returns to equity holders", "Coupon on bonds", "Index weight"], 1),
              q("ro2", "ROCE discussions should consider:", ["Only logo color", "Debt-funded returns vs stability", "Only marketing spend", "DEMAT fees"], 1),
            ],
          },
          {
            title: "Growth analysis: revenue, earnings, runway, guidance",
            slug: "growth-analysis-revenue-earnings-runway",
            excerpt: "Separating hype from compounding.",
            order: 3,
            contentMd: `## Growth stack

- **Revenue growth** — demand and pricing.
- **Earnings growth** — operating leverage, mix, one-offs stripped.
- **Runway** — **TAM/SAM**, penetration, category expansion.
- **Guidance** — management communication vs **delivery** track record.

### Quality of growth

Prefer **durable** unit economics over **buying growth** via unsustainable promo or leverage.`,
            quiz: [
              q("gr1", "Operating leverage means:", ["Higher output can raise profit faster than revenue", "No fixed costs exist", "Bond duration rises", "DEMAT required"], 0),
              q("gr2", "TAM stands for:", ["Total addressable market", "Tax at maturity", "Technical analysis metric", "Trade allocation model"], 0),
            ],
          },
        ],
      },
      {
        title: "Section H — Valuation, moat, and thesis",
        slug: "section-valuation-moat-thesis",
        order: 3,
        lessons: [
          {
            title: "Valuation lenses: PE, PB, PEG, DCF intuition",
            slug: "valuation-pe-pb-peg-dcf-intuition",
            excerpt: "Multiples vs cashflows — no single silver bullet.",
            order: 1,
            contentMd: `## Multiples

**P/E** — price per unit earnings; **P/B** — price vs book (bank-heavy contexts differ).

**PEG** — growth-adjusted P/E intuition (watch estimate quality).

## DCF intuition

Discount **future free cash flows** at a **required return** minus **growth** — highly sensitive to assumptions; use as **ranges**, not prophecy.

### Teaching humility

Valuation **anchors** decisions; it does not **remove** uncertainty.`,
            quiz: [
              q("vl1", "P/E uses:", ["Book value per share in numerator", "Price relative to earnings per share", "Dividend only", "Volume only"], 1),
              q("vl2", "DCF outputs are sensitive to:", ["Only logo", "Discount rate and growth assumptions", "Only yesterday’s volume", "STT rate only"], 1),
            ],
          },
          {
            title: "Economic moat and management quality (intro)",
            slug: "moat-and-management-intro",
            excerpt: "Sustainable advantage and capital allocation.",
            order: 2,
            contentMd: `## Moat signals

Network effects, scale economies, switching costs, intangible assets, efficient scale — **any** can erode; stress-test with **competition**.

## Management

Read **capital allocation**: reinvestment vs buybacks vs dividends; **related-party** disclosures; **promoter** pledges (where relevant).

### Bridge to Path 3

Great business + **bad entry price** = weak near-term returns; great chart + **bad business** = fragile trade.`,
            quiz: [
              q("mo1", "A moat refers to:", ["Daily volatility band", "Sustainable competitive advantage (conceptual)", "Brokerage slab", "IPO greenshoe only"], 1),
              q("mo2", "Capital allocation includes decisions on:", ["Only office furniture", "Reinvestment, M&A, dividends, buybacks", "Only STT", "Only chart colors"], 1),
            ],
          },
          {
            title: "Building a one-page fundamental thesis",
            slug: "one-page-fundamental-thesis",
            excerpt: "Hypothesis, evidence, risks, kill criteria.",
            order: 3,
            contentMd: `## One-page thesis

1. **What** does the business do and **why** can it win?
2. **Numbers** that matter (margins, growth, leverage, cash).
3. **Valuation** band vs history/peers.
4. **Risks** (demand, regulation, balance sheet, execution).
5. **Kill criteria** — what would make you **wrong**?

### Discipline

Update thesis on **new data**, not on **price noise alone**.`,
            quiz: [
              q("th1", "A kill criterion is:", ["Never sell rule", "A pre-defined signal you were wrong", "Broker tip", "Index level"], 1),
              q("th2", "A thesis should connect:", ["Only memes", "Business drivers to financial outcomes", "Only candle color", "Only STT"], 1),
            ],
          },
        ],
      },
      {
        title: "Section Screener 1 — Key snapshot: price, size, book & 52-week range",
        slug: "screener-snapshot-size-price-range",
        order: 4,
        lessons: [
          {
            title: "Market cap, current price, 52W high/low, face value & book value",
            slug: "screener-market-cap-price-52w-face-book",
            excerpt: "Screener.in-style first row: size, where price sits in the year, and balance-sheet anchor per share.",
            order: 1,
            contentMd: `## How to use this (important)

Tools like **Screener.in** show a **snapshot** of reported numbers. **“Ideal” values are not universal** — they change by **industry, growth stage, and macro cycle**. What follows is **interpretation**, not a buy/sell rule.

| Term | What it is | “Good” / what to check |
| --- | --- | --- |
| **Market cap** | Price × shares outstanding; **size** of the listed equity | **Liquidity** and index inclusion; not “cheap vs expensive” by itself. **Large** ≠ safe; **small** ≠ bad. |
| **Current price** | Last traded / last available close on the feed | Compare to **book value (P/B)**, **earnings (P/E)**, and your **thesis** — not in isolation. |
| **52-week high / low** | Range over ~last year | **Context**: price near **high** = strong run or crowded; near **low** = weak narrative or value — needs **quality** check (not a timing tool alone). |
| **Face value** | Nominal per-share value in accounts (e.g. ₹2, ₹5, ₹10) | Used in **dividend per share** and **corporate action** math; **not** “true worth” of the share. Splits **change** face value and count, not economics per se. |
| **Book value (per share)** | Shareholders’ equity ÷ shares; accounting net worth per share | **Banks & financials**: often central. **Asset-light / tech**: book may understate intangibles. **P/B** is more meaningful when book is **credible** (less goodwill noise). |

### Takeaway

Read **market cap** with **turnover/liquidity**, **current price** with **valuation and quality**, and **52W range** with **business trend**, not hope.`,
            quiz: [
              q("sc1", "Market cap mainly tells you:", ["Exact fair value of the company", "Listed equity size / scale — compare with care to peers and business quality", "Brokerage you will pay", "IPO date only"], 1),
              q("sc2", "Face value is best described as:", ["Market price of the stock", "Nominal value per share in accounts; not intrinsic value", "Same as 52-week high", "EPS"], 1),
            ],
          },
          {
            title: "Stock P/E, industry P/E, PEG & dividend yield",
            slug: "screener-pe-industry-pe-peg-yield",
            excerpt: "Relative valuation and growth-adjusted P/E; yield is return from dividends, not total return.",
            order: 2,
            contentMd: `## P/E (Price to earnings)

**Stock P/E** = Price **÷** EPS (usually **trailing** or **forward**; Screener labels matter — check which EPS).

| Idea | How to read it | “Ideal” (rules of thumb) |
| --- | --- | --- |
| **P/E** | **Multiple** the market pays per rupee of annual earnings | **No magic number**. **Mature, low-growth** firms often have **lower** stable P/E; **high-growth** (if sustainable) can justify **higher** P/E. **Loss-making** = P/E N/A. |
| **Industry P/E** | Average/aggregate for the sector | If **stock P/E >> industry**, market expects **superior growth/quality** — or it’s **overpriced**; you must **justify** the premium. If **P/E << industry**, ask: **bargain** or **trap** (cyclical top, bad governance, structural decline)? |
| **PEG** | P/E **relative to** earnings **growth** (definitions vary) | **~1** (rough Gurufocus-style idea) = growth roughly “pays for” the multiple — but **unreliable** if growth is one-off, negative, or highly uncertain. **Negative PEG** often means **falling/negative** earnings — do not “buy because PEG is low”. |
| **Dividend yield** | Dividend per share **÷** price (%) | **Higher** yield can mean **return of cash** or **distress** (unsustainable pay-out). Check **payout vs earnings**, **debt**, and **reinvestment needs**. **Growth** stocks often have **low** yield (reinvest). |

### India-specific habit

Check whether EPS is **consolidated**, **TTM**, and **adjusted** for exceptional items the way the site documents.`,
            quiz: [
              q("sc3", "Industry P/E is most useful for:", ["Guaranteed outperformance", "Context — is this stock’s multiple rich vs peers, and is that justified?", "Calculating STT", "DEMAT balance"], 1),
              q("sc4", "A very high dividend yield can sometimes indicate:", ["Always a safe buy", "High cash return *or* stress — verify earnings cover and strategy", "IPO mandate", "PEG is always below 1"], 1),
            ],
          },
          {
            title: "ROE, ROCE, debt-to-equity, profit & sales growth",
            slug: "screener-roe-roce-debt-growth",
            excerpt: "Returns, leverage, and growth in one pass — with sector caveats (especially banks).",
            order: 3,
            contentMd: `## Return ratios

| Term | What it shows | “Better” direction (generally) |
| --- | --- | --- |
| **ROE** | Profit vs **shareholders’ equity** | **Higher** = efficient use of equity — but **leverage** can **inflate** ROE. Cross-check **debt** and **one-offs**. **Mid-teens+** sustainable is often *talked* about for quality non-financials; **context matters**. |
| **ROCE** | Profit vs **debt+equity** employed in operations | **Higher** = better **operating** returns on total capital. Useful for **capital-heavy** businesses. **Banks** use other norms (NIM, NPA) — see next module. |

## Leverage

| **Debt to equity (D/E)** | Total debt **vs** equity | **Non-financials**: **Lower** often = safer; **~0–0.5** is often *cited* for strong balance sheets in many consumer/industrial cases — **commodity cyclicals** may run **higher** by design. **Banks / NBFCs** are **leveraged by business model** — **do not** compare D/E to a manufacturing co. |

## Growth

| **Sales (revenue) growth** | Top-line % change | **Consistency** and **unit economics** beat one blockbuster year. Use **3–5 year** CAGRs when possible, and strip **M&A** effects. |
| **Profit growth** | PAT / EPS growth | Align with **sales**, **margins**, and **one-offs**. Earnings can grow from **accounting** or **cuts** while sales stall — be suspicious. |

### Anti-pattern (teaching)

Chasing the **highest** ROE on screen without reading **leverage, accounting, and moat** is how **good numbers hide bad risk**.`,
            quiz: [
              q("sc5", "A very high ROE combined with spiking debt may mean:", ["Always a quality business", "Returns might be juiced by leverage — verify sustainability", "P/E is irrelevant", "NPA is zero"], 1),
              q("sc6", "Comparing D/E of a bank to a non-financial company is:", ["Apples to apples", "Mostly misleading — banks are inherently leverage-driven businesses", "Required by SEBI", "The same as PEG"], 1),
            ],
          },
        ],
      },
      {
        title: "Section Screener 2 — Bank & NBFC: P&L lines + NPA (asset quality)",
        slug: "screener-bank-nbfc-pl-npa",
        order: 5,
        lessons: [
          {
            title: "Revenue, interest, expenses, financing profit & PBT (banks)",
            slug: "bank-nbfc-pl-structure-financing-profit",
            excerpt: "How a lender’s P&L differs from a manufacturing company (Screener-style list).",
            order: 1,
            contentMd: `## Why this screen looks different

**Banks and NBFCs** earn on **loans, investments, and fees**; their “product” is **interest spread** and **fee income**, not physical goods. Line labels often mirror **Screener.in** for lenders.

| Line (typical) | Meaning (plain) | What to watch |
| --- | --- | --- |
| **Revenue** / interest income | Core interest earned on **assets** (loans, bonds, etc.); sometimes split in detail | **Growth** with **NPA** — bad loans can hide in “growth” if not disbursing well. |
| **Interest (expense)** | Cost of **deposits / borrowings** you fund the book with | Lower **funding cost** = advantage — compare **cost of funds** to peers. |
| **Expenses** | Opex, staff, provisions (sometimes separate line) | **Cost-to-income** efficiency over time. |
| **Financing profit** (or operating profit / NIM layer) | Core spread **before** some opex/dep (definition follows company disclosure) | Trend vs **NIM** (net interest margin) narrative in annual reports. |
| **Financing margin %** | Financing profit as % of a defined base (site-specific) | **Direction** and **sustainability**; compare **year-on-year** and to peers. |
| **Other income** | Non-core: treasury gains, fees, recovery, **watch one-offs** | **Spiky** other income = understand **recurrence** before valuing. |
| **Depreciation** | On fixed assets, IT, branches | Smaller for banks but not zero. |
| **Profit before tax** | **Before** tax; key **operating+other** subtotal | Bridge to **net profit** with **tax %**. |
| **Tax %** | Effective tax on PBT | Compare to **statutory** rate and **jurisdictions**. |
| **Net profit** | **Bottom line** (after tax) | **Quality** of earnings: core banking vs one-offs. |
| **EPS in Rs** | Net profit **÷** weighted shares | Use **diluted** if options/convertibles matter (check report). |

### “Ideal” (directional, not a scorecard)

- **Rising** financing profit and **stable/improving** margins **with** **stable/ improving asset quality (NPA)** = healthier than profit up only because **provisions** were **reversed** without underlying improvement.`,
            quiz: [
              q("bn1", "For a bank, “financing profit” is closest to:", ["Raw material cost", "A core spread-based profit layer before/around full PBT stack (per disclosure)", "Dividend only", "Index weight"], 1),
              q("bn2", "Other income for a bank should be read with:", ["Always ignored", "Whether gains are one-off or recurring", "52-week high only", "Face value only"], 1),
            ],
          },
          {
            title: "Gross NPA % and Net NPA % (and provisioning)",
            slug: "bank-gross-npa-net-npa-ideal-direction",
            excerpt: "Asset quality beats headline profit for lenders: lower problem loans vs stable coverage.",
            order: 2,
            contentMd: `## What is NPA?

**Non-performing assets** — loans (or other exposures) where **interest/principal** is not serviced per RBI/classification rules for a **defined period** (buckets: substandard, doubtful, loss — India context).

| Metric | What it means | “Better” direction (generally) |
| --- | --- | --- |
| **Gross NPA %** | Problem loans as **%** of **total advances** (before specific provisions) | **Lower** = fewer stressed loans. **Rising** trend is a **red flag** even if current number looks “ok”. **Compare to peers** and **cycle** (e.g. stress in certain sectors). |
| **Net NPA %** | After **provisions** held against those assets — **residual** stress on the book | **Lower** = better. **Net** < **Gross** always, by definition. Watch **if provisions are adequate** — aggressive write-backs to boost profit can make **NPA%** look good temporarily. |

## Provisioning (intuition)

Banks set aside **provisions** (expense) for expected losses. **PCR** (provision coverage) is often discussed — **higher** coverage on bad loans = **cushion**; definitions vary; read **RBI/company notes**.

### Teaching line

A bank can show **profit growth** while **Gross/Net NPA** **worsen** — the **latter** is often the **truer** read of **solvency stress** in early stages. **Never** ignore NPA and **only** look at P/E.`,
            quiz: [
              q(
                "np1",
                "Between two banks with similar P/E, you should usually prefer (all else equal):",
                [
                  "Lower and stable NPA% with credible provisioning",
                  "Higher NPA% only because the stock looks cheap on P/E",
                  "Highest other income regardless of quality",
                  "Lowest face value",
                ],
                0
              ),
              q(
                "np2",
                "Net NPA % relative to Gross NPA % for the same bank typically:",
                [
                  "Is higher than gross (impossible)",
                  "Is lower or reflects net of provisions — read together with coverage",
                  "Equals industry P/E",
                  "Is reported only for insurance companies",
                ],
                1
              ),
            ],
          },
        ],
      },
      {
        title: "Section Screener 3 — Shareholding pattern (who owns the company)",
        slug: "screener-shareholding-pattern",
        order: 6,
        lessons: [
          {
            title: "Promoters, FIIs, DIIs, government & public",
            slug: "shareholding-promoter-fii-dii-government-public",
            excerpt: "Screener-style ownership pie: what each slice means and how to interpret changes over time.",
            order: 1,
            contentMd: `## Numbers in percent

Ownership is shown as **% of total share capital** (fully diluted where stated). **There is no universal “ideal” split** — context: **free float**, **stability**, **liquidity**, **governance**.

| Holder | Meaning (plain) | What to look for (not rules, heuristics) |
| --- | --- | --- |
| **Promoters** | Founders/controlling group + related entities (as per disclosure) | **Alignment** can be high when promoters **skin in the game**; **watch** high **pledging** of promoter shares (India) — **risk** of forced sales. Very **low** promoter + **weak** governance = different risk. |
| **FIIs** | Foreign institutional investors (FPI/FII routes) | **Rising** FII stake can mean **global** interest and **liquidity**; **exit** can pressure price. Flows are **volatile** — not a moral vote, a **capital** one. |
| **DIIs** | Domestic institutions (MFs, insurers, pension **in India**) | Often **stickier** than hot money; rising DII can mean **domestic conviction** — still check **concentration** in a few funds. |
| **Government** | Central/state/strategic stake | **PSU** story: policy, **dividend**, **capex**, **regulation** drive value as much as multiples. |
| **Public** | Retail + others not in above buckets (broadly) | **High** retail with **low** institutional interest can mean **under-research** or **speculation** — not automatically bad; verify **liquidity** and **float**. |

## “Ideal” framing (teaching)

- **Stability + skin in the game + clean float** beats chasing the **highest** promoter % with **pledged** shares.
- **Track 8–12 quarters of shareholding** — **trend** (who is **accumulating** vs **exiting**) matters more than one screenshot.

### Legal note

Ownership data is **disclosed** under exchange rules; **delay** and **rounding** exist. Use the **company’s** shareholding pattern filing for decisions, not third-party scrapers alone.`,
            quiz: [
              q("sh1", "High promoter pledge in India is often a red flag because:", ["It guarantees high ROE", "Lenders can sell pledged stock in stress, hurting price and control", "It increases face value", "It removes NPA"], 1),
              q("sh2", "FII flows into a stock can be:", ["Always permanent", "Volatile — useful as context, not as proof of moat", "Same as mutual fund NAV", "Ignored for banks"], 1),
            ],
          },
        ],
      },
      {
        title: "Section Lab 1 — Fundamental workflow: annual report to thesis",
        slug: "section-lab-annual-report-workflow",
        order: 7,
        lessons: [
          {
            title: "How to read an annual report (step-by-step)",
            slug: "annual-report-reading-step-by-step",
            excerpt: "Exactly what to read first, where beginners get trapped, and what to extract into notes.",
            order: 1,
            contentMd: `## Annual report workflow (for layman to analyst)

![Annual report map](/learning/fundamental-annual-report-map.svg)

Use this **sequence** to avoid random reading:

1. **Business overview**: what the company sells, customer segments, geography mix.
2. **Management commentary / MD&A**: demand, costs, competition, risks.
3. **Financial highlights**: 5-year trend of sales, EBITDA, PAT, CFO.
4. **Notes to accounts**: debt terms, contingent liabilities, related-party details.
5. **Auditor report**: qualifications, emphasis of matter, internal control comments.
6. **Corporate governance**: promoter pledge, remuneration, board quality.

### Beginner extraction template

| Field | Example notes |
| --- | --- |
| Business model | “Industrial cables, 70% B2B, replacement + project demand” |
| Growth driver | “Capacity expansion in FY27 + export orderbook” |
| Biggest risk | “Copper cost volatility + customer concentration top 3 = 45%” |
| Balance-sheet risk | “Net debt up 2x in 3 years” |
| What must happen | “CFO conversion above 70% PAT for 3 quarters” |

### Common beginner mistakes

- Reading only ratio pages, skipping notes/auditor sections.
- Taking management guidance at face value without checking delivery history.
- Ignoring working-capital stretch when revenue grows fast.`,
            quiz: [
              q("ar1", "In a first-pass annual report read, which section often reveals hidden risks?", ["Logo and brand story", "Notes to accounts and auditor remarks", "Share price chart only", "Twitter posts"], 1),
              q("ar2", "A good beginner workflow is:", ["Read random pages and trade quickly", "Business → MD&A → Financials → Notes → Auditor → Governance", "Only valuation ratios", "Only promoter speeches"], 1),
            ],
          },
          {
            title: "From numbers to one-page thesis (worked example)",
            slug: "fundamental-thesis-worked-example",
            excerpt: "Convert annual-report findings into buy-zone, risk triggers, and invalidation criteria.",
            order: 2,
            contentMd: `## Worked thesis example (illustrative only)

Company: **ABC Consumer Ltd** (fictional for learning)

### Snapshot
- Sales CAGR 5Y: **14%**
- PAT CAGR 5Y: **17%**
- ROCE: **23%**
- Debt/Equity: **0.18**
- CFO/PAT avg 3Y: **0.86**
- P/E today: **42** vs Industry: **36**

### Thesis draft
- **Why it can win**: distribution moat + premiumization.
- **Why it can fail**: raw-material inflation compressing margin.
- **Valuation stance**: quality premium exists; buy only on earnings-supportive corrections.
- **Invalidation**: if volume growth < 5% for 2 years and ad-spend cannot defend market share.

### Decision discipline

| Item | Rule |
| --- | --- |
| Entry | Staggered buying only when valuation band is reasonable vs growth |
| Position size | Cap at 8–10% single-stock for learners |
| Review frequency | Quarterly result + annual report update |
| Exit / trim | Thesis break, not random volatility |

This is how beginners move from “nice company” to a **testable investment memo**.`,
            quiz: [
              q("ar3", "A thesis invalidation criterion should be:", ["Vague and emotional", "Specific, measurable, and linked to business drivers", "Only based on intraday candles", "Always never sell"], 1),
              q("ar4", "Strong growth + very high valuation implies:", ["Guaranteed returns", "Need for stricter entry discipline and monitoring", "No need for thesis", "Ignore cash flow"], 1),
            ],
          },
        ],
      },
      {
        title: "Section Lab 2 — Sector frameworks, red flags, and fraud filters",
        slug: "section-lab-sector-redflags",
        order: 8,
        lessons: [
          {
            title: "Sector checklists: IT, FMCG, manufacturing, pharma, banks",
            slug: "sector-checklists-fundamental-analysis",
            excerpt: "Each sector needs different key metrics; one checklist for all sectors fails.",
            order: 1,
            contentMd: `## Sector-specific fundamental lens

![Sector checklist matrix](/learning/fundamental-sector-checklist-matrix.svg)

### Quick matrix

| Sector | What matters most | Typical traps |
| --- | --- | --- |
| IT services | Deal wins, attrition, utilization, pricing, margin resilience | Currency tailwind mistaken for structural growth |
| FMCG | Volume growth, gross margin, distribution reach, brand pricing power | Only premium multiple, ignoring slowdown in rural demand |
| Manufacturing | Capacity utilization, order book quality, working capital, debt cycle | Revenue growth with poor receivable quality |
| Pharma | ANDA pipeline, compliance warnings, product mix, R&D outcomes | One-time launches treated as durable moat |
| Banks/NBFC | NIM, cost of funds, GNPA/NNPA, provision coverage, growth quality | Loan growth without asset-quality discipline |

### Rule for learners
Never compare companies across sectors using only one ratio (e.g. P/E or D/E).`,
            quiz: [
              q("sf1", "Cross-sector comparison is safest when:", ["Using one universal P/E threshold", "Using sector-specific drivers first, then valuation", "Ignoring business model differences", "Only checking market cap"], 1),
              q("sf2", "For banks, which pair is especially critical?", ["Book value and face value only", "NPA metrics and provisioning quality", "Only dividend yield", "Only promoter holding"], 1),
            ],
          },
          {
            title: "Red flags and fraud signals for beginners",
            slug: "fundamental-redflags-fraud-signals",
            excerpt: "A practical filter for avoiding blow-ups: cash-flow mismatch, pledging, related-party abuse, auditor risk.",
            order: 2,
            contentMd: `## Red flag funnel (practical)

![Red flag funnel](/learning/fundamental-red-flag-funnel.svg)

### High-signal warnings

- **PAT rises, CFO weak** for multiple years.
- **Receivables / inventory** rising much faster than sales.
- **Promoter pledge** increasing sharply.
- Frequent **related-party transactions** with weak disclosure.
- Auditor resignation / repeated emphasis without clean resolution.
- “Other income” driving most profits in operating businesses.

### Scoring idea for learners

| Red flag count | Interpretation |
| --- | --- |
| 0–1 | Continue deep analysis |
| 2–3 | High caution; require stronger margin of safety |
| 4+ | Usually avoid for beginners |

No checklist is perfect, but this filter avoids many obvious value traps.`,
            quiz: [
              q("rf1", "Which combination is a strong accounting-quality warning?", ["Stable CFO with stable PAT", "PAT growth with persistently weak CFO", "Low debt and high ROCE", "Rising market share"], 1),
              q("rf2", "A sudden rise in promoter pledge usually means:", ["Always bullish", "Potential funding stress / collateral risk; investigate deeply", "Guaranteed bonus issue", "Tax refund"], 1),
            ],
          },
        ],
      },
      {
        title: "Section Lab 3 — Fair value range, margin of safety, and portfolio construction",
        slug: "section-lab-valuation-mos-portfolio",
        order: 9,
        lessons: [
          {
            title: "Fair value range and margin of safety (MOS) in practice",
            slug: "fair-value-range-margin-of-safety",
            excerpt: "Use base/bull/bear scenarios instead of one target price.",
            order: 1,
            contentMd: `## Margin of safety for real life

![Valuation band and MOS](/learning/fundamental-mos-valuation-band.svg)

Instead of one “target price”, create a **range**:

| Scenario | Assumption | Implied fair value |
| --- | --- | --- |
| Bear | Growth slows, margins compress | ₹420 |
| Base | Normal growth + stable margin | ₹520 |
| Bull | Strong growth + premium multiple | ₹620 |

If current price = ₹500:
- Upside to base: limited.
- Downside to bear: meaningful.
- Decision: wait or buy small tranche only if thesis conviction is high.

### MOS guideline for learners
- **High quality, stable business**: smaller MOS acceptable.
- **Cyclical / uncertain** business: demand larger MOS.
- Never average down blindly without thesis review.`,
            quiz: [
              q("mos1", "Best beginner valuation habit is:", ["One exact target price forever", "Scenario range (bear/base/bull) with assumptions", "Only industry P/E", "Ignore downside"], 1),
              q("mos2", "Margin of safety should generally be larger when:", ["Business quality and visibility are weaker", "Company is famous", "Volume is high", "Face value is ₹10"], 0),
            ],
          },
          {
            title: "Portfolio construction for fundamental learners",
            slug: "portfolio-construction-for-beginners",
            excerpt: "Position sizing, diversification, and review frequency for long-term investors.",
            order: 2,
            contentMd: `## Portfolio construction basics

![Portfolio pyramid](/learning/fundamental-portfolio-pyramid.svg)

### Suggested starter structure (learning stage)

| Bucket | Allocation idea | Role |
| --- | --- | --- |
| Core quality compounders | 40–60% | Stability + long runway |
| Growth opportunities | 20–35% | Higher return potential |
| Cyclical / tactical | 0–15% | Controlled risk bets |
| Cash / buffer | 10–20% | Optionality during corrections |

### Position size rules (beginner-friendly)
- Single stock: typically cap around **8–10%**.
- New thesis: start smaller, add only on confirmation.
- Review quarterly; rebalance when thesis changes, not due to noise.

### Avoid these mistakes
- Over-diversifying into 30 low-conviction names.
- Concentrating 40% in one “story” stock.
- Mixing long-term investment and short-term trading capital.`,
            quiz: [
              q("pf1", "For new learners, portfolio sizing should prioritize:", ["Maximum concentration in one high-beta stock", "Risk control, diversification, and thesis-based adds", "Only dividend yield", "Only 52-week high"], 1),
              q("pf2", "Rebalancing should usually be triggered by:", ["Any red candle day", "Thesis change, valuation excess, or risk concentration", "Social media buzz", "Festival season"], 1),
            ],
          },
          {
            title: "Case-study lab template: quality compounder vs value trap",
            slug: "case-study-quality-vs-value-trap-template",
            excerpt: "Hands-on exercise format with scoring sheet and decision rubric.",
            order: 3,
            contentMd: `## Compare two stocks with a scorecard

![Case study scorecard](/learning/fundamental-case-study-scorecard.svg)

### Exercise

Pick two companies in the same sector:
- **Stock A**: high quality, expensive.
- **Stock B**: cheap-looking, weaker quality.

Score each (1–5):
1. Growth durability  
2. Balance-sheet strength  
3. Cash-flow quality  
4. Governance confidence  
5. Valuation attractiveness  

| Output | What to write |
| --- | --- |
| Winner | A / B / pass (no investment) |
| Why | Top 3 reasons |
| Key risk | What can prove you wrong |
| Action | Buy now / stagger / watchlist / avoid |

This builds real analysis muscle better than memorizing ratios.`,
            quiz: [
              q("cs1", "If both companies score low on governance and cash-flow quality, best action is often:", ["Buy the cheaper one immediately", "Pass / watchlist until quality improves", "Go all-in on momentum", "Ignore red flags"], 1),
              q("cs2", "A useful case-study output includes:", ["Only a target price", "Decision + reasons + invalidation + action plan", "Only social sentiment", "Only moving average crossover"], 1),
            ],
          },
        ],
      },
    ],
  },
  {
    course: {
      title: "Path 3 — Technical analysis & swing trading (auctions on charts)",
      slug: "trading-technical-swing",
      level: "intermediate",
      description:
        "Chart literacy, trend and structure, deep dive on MAs (20/50/100/200, SMA/EMA, golden & death cross, whipsaw), momentum & volatility tools, volume and patterns, then a swing playbook.",
      order: 3,
    },
    modules: [
      {
        title: "Section I — Charts, candles, structure",
        slug: "section-charts-structure",
        order: 1,
        lessons: [
          {
            title: "Candles, OHLC, and choosing timeframes",
            slug: "candles-ohlc-timeframes",
            excerpt: "Each bar is an auction summary.",
            order: 1,
            contentMd: `## OHLC candle

Each candle summarizes **Open, High, Low, Close** for the interval. **Wicks** show intrabar rejection.

## Timeframes

Higher timeframes **filter noise**; lower timeframes add **execution granularity**. Swing traders often anchor **daily/4H** and drill to **hourly** for entry hygiene.

### Caveat

**Heikin-Ashi** smooths differently — do not mix signals without understanding the transform.`,
            quiz: [
              q("ch1", "The candle 'body' relates to:", ["Only volume", "Open vs close range (directional)", "Dividend only", "Face value"], 1),
              q("ch2", "Swing traders often:", ["Ignore all risk", "Use multi-timeframe context", "Only tick charts", "Only annual reports for entries"], 1),
            ],
          },
          {
            title: "Trend, support, resistance, and breaks",
            slug: "trend-support-resistance-breaks",
            excerpt: "Structure, not astrology.",
            order: 2,
            contentMd: `## Trend

**Higher highs / higher lows** (uptrend) vs inverse. Trends end when structure **breaks**.

## Support / resistance

**Zones** where flow previously flipped — not lines of magic. **Retests** and **role reversal** (broken resistance → support) are core swing ideas.

### Volume confirmation

Breaks with **expanding participation** often matter more than thin breaks.`,
            quiz: [
              q("trd1", "Support is best thought of as:", ["A guaranteed floor forever", "A zone where demand previously emerged", "IPO price", "Book value"], 1),
              q("trd2", "A clean break with continuation often involves:", ["Always zero volume", "Participation / follow-through context", "Only news headlines", "DEMAT balance"], 1),
            ],
          },
        ],
      },
      {
        title: "Section J — Indicators & volatility tools",
        slug: "section-indicators-volatility",
        order: 2,
        lessons: [
          {
            title: "Moving averages — quick primer (read the deep-dive next)",
            slug: "moving-averages-crossovers",
            excerpt: "SMA/EMA, lag, and why the next section covers 20–200 in full.",
            order: 1,
            contentMd: `## What is a moving average?

A **moving average (MA)** is the **average of the last *n* closes** (for an **n**-period simple MA, **SMA**). It **smooths** price and **lags** it — the longer **n**, the **smoother** and the **slower** to react.

**EMA** (exponential) weights **recent** prices more, so it reacts **faster** than an SMA of the same length (still a lagging tool).

## Why 20, 50, 100, 200 get quoted

| Period (typical) | Intuition (daily chart) | Not a law |
| --- | --- | --- |
| **20** | ~one **trading month**; short trend / swing filter | Works only if *your* horizon matches. |
| **50** | ~2.5 months; very common for **swing** structure | Same. |
| **100** | ~5 months; slower regime filter | Use on **daily**; meaningless if you mix random timeframes. |
| **200** | ~10 months; long memory — **200-day** is famous on **dailies** for bull/bear context | On **weekly**, a “200” means something else. |

**Next lessons** in *Section MA depth* go through **stacking** (price vs MAs), **golden / death cross**, and **whipsaw** — with **charts and diagrams** baked into those pages.`,
            quiz: [
              q("ma1", "Moving averages are:", ["Leading indicators with no lag", "Smoothed, lagging summaries of past prices", "Dividend schedules", "Circuit limits"], 1),
              q("ma2", "A 200-day SMA on a daily chart uses roughly:", ["200 hours of 1m data", "The last 200 *daily* closes", "200 weeks always", "Face value"], 1),
            ],
          },
          {
            title: "RSI, MACD, and regime context",
            slug: "rsi-macd-regime-context",
            excerpt: "Momentum vs trend — read the room.",
            order: 2,
            contentMd: `## RSI

Bounded oscillator; **divergences** can flag waning momentum — not automatic reversals.

## MACD

Trend/momentum hybrid; watch **signal line crosses** and **histogram** expansions/contractions.

### Regime

In strong trends, **RSI can stay stretched**. Context beats single thresholds.`,
            quiz: [
              q("in1", "RSI is primarily:", ["A balance sheet ratio", "A momentum oscillator", "A tax form", "DEMAT status"], 1),
              q("in2", "MACD combines ideas of:", ["Only dividends", "Moving averages / momentum", "Only volume at price", "Only P/E"], 1),
            ],
          },
          {
            title: "ATR and Bollinger Bands (volatility toolkit)",
            slug: "atr-bollinger-volatility",
            excerpt: "Sizing stops vs noise.",
            order: 3,
            contentMd: `## ATR

**Average True Range** — average bar range proxy; used to **scale stops** to instrument noise.

## Bollinger Bands

Mean ± multiples of volatility; **squeeze** hints at impending expansion (direction not guaranteed).

### Swing use

Volatility tools inform **where stops breathe**, not **whether** edge exists.`,
            quiz: [
              q("bb1", "ATR is often used for:", ["Computing EPS", "Stop distance / volatility normalization", "IPO allotment", "Dividend rate"], 1),
              q("bb2", "A Bollinger squeeze suggests:", ["Guaranteed upside", "Volatility compression; prepare for expansion", "No trading allowed", "Bankruptcy"], 1),
            ],
          },
        ],
      },
      {
        title: "Section J+ — Moving averages: 20 / 50 / 100 / 200, crosses & stack",
        slug: "section-moving-averages-depth",
        order: 3,
        lessons: [
          {
            title: "SMA & EMA: 20, 50, 100, 200 day — meaning, lag, and which chart",
            slug: "ma-depth-periods-20-50-100-200",
            excerpt: "Why institutions cite these numbers; how SMA differs from EMA; weekly vs daily.",
            order: 1,
            contentMd: `## Simple vs exponential

- **SMA(n)** — arithmetic mean of last **n** closes. Equal weight to each bar in the window.
- **EMA(n)** — same idea but **exponential weighting**; **more weight to recent** prices → **less lag** than SMA for the same *labelled* n (but parameters are not 1:1 comparable across vendors).

## Common periods and how people use them

| MA | Usual *daily* read | “Ideal” | Reality check |
| --- | --- | --- | --- |
| **20** | Short **swing** / one-month **rhythm**; some use 10/22 variants | There is no magic | In **trends**, price *often* bounces to the 20/21 zone; in **chop**, it *cuts* through non-stop. |
| **50** | **Intermediary** trend; popular for **“market tone”** (above/below) | **Above** 50 in uptrends is *supportive* — not a buy signal by itself | Must align with **higher** timeframe trend if you are swinging weeks. |
| **100** | Slower; filters **headline** noise on **daily** | Same caveats | Less common in retail than 50/200, still on many pro desks. |
| **200** | **Long** memory; **200-day** often used as “bullish if price & MA slope up” | **Death/golden** crosses often use **50 vs 200** | On **indices**, 200W is a different animal than 200D. |

## The “MA stack” (trend **quality** language)

**Bullish stack (concept):** *Price* > *shorter* MAs > *longer* MAs, each **slope** generally **up**. The opposite for bearish. This describes **persistence** — not **value**.

![Bullish MA stack schematic](/learning/ma-bullish-stack.svg)

## Interactive-style chart (illustrative)

Below: **fictional** **daily**-style series — **close**, **SMA(20)**, **SMA(50)**, **SMA(200)**. Your broker chart will recompute on **live** data; use this only to *visualize separation and lag*.

> **Not investment advice** — education only.`,
            chartSeries: [
              {
                name: "Close (illustrative)",
                color: "#0ea5e9",
                points: [
                  { label: "1", value: 100 },
                  { label: "2", value: 102 },
                  { label: "3", value: 101 },
                  { label: "4", value: 99 },
                  { label: "5", value: 100 },
                  { label: "6", value: 104 },
                  { label: "7", value: 108 },
                  { label: "8", value: 110 },
                  { label: "9", value: 114 },
                  { label: "10", value: 118 },
                ],
              },
              {
                name: "SMA(20)",
                color: "#a855f7",
                points: [
                  { label: "1", value: 100 },
                  { label: "2", value: 100.5 },
                  { label: "3", value: 101 },
                  { label: "4", value: 100.5 },
                  { label: "5", value: 100.5 },
                  { label: "6", value: 102 },
                  { label: "7", value: 105 },
                  { label: "8", value: 107 },
                  { label: "9", value: 110 },
                  { label: "10", value: 112 },
                ],
              },
              {
                name: "SMA(50)",
                color: "#f97316",
                points: [
                  { label: "1", value: 99 },
                  { label: "2", value: 99 },
                  { label: "3", value: 99.2 },
                  { label: "4", value: 99.2 },
                  { label: "5", value: 99.5 },
                  { label: "6", value: 100 },
                  { label: "7", value: 102 },
                  { label: "8", value: 104 },
                  { label: "9", value: 106 },
                  { label: "10", value: 108 },
                ],
              },
              {
                name: "SMA(200)",
                color: "#22c55e",
                points: [
                  { label: "1", value: 97 },
                  { label: "2", value: 97.1 },
                  { label: "3", value: 97.1 },
                  { label: "4", value: 97.2 },
                  { label: "5", value: 97.2 },
                  { label: "6", value: 97.3 },
                  { label: "7", value: 97.4 },
                  { label: "8", value: 97.5 },
                  { label: "9", value: 97.6 },
                  { label: "10", value: 97.7 },
                ],
              },
            ],
            quiz: [
              q("mad1", "A longer-period MA (same chart) generally:", ["Leads price", "Lags more and smooths more", "Removes all losses", "Equals EPS"], 1),
              q("mad2", "EMA vs SMA of the *same* nominal length — EMA usually:", ["Ignores recent prices", "Reacts faster to new prices than SMA", "Only works on weekly charts", "Is the same as face value"], 1),
            ],
          },
          {
            title: "Golden cross, death cross & short/long MA crossovers",
            slug: "ma-golden-death-cross-crossover-detail",
            excerpt: "50/200 and 20/50 signals with diagrams; what “counts” as a cross on your software.",
            order: 2,
            contentMd: `## What is a “cross”?

A **cross** happens when a **faster** MA (fewer bars) and a **slower** MA (more bars) **meet and pass** on the chart — same as two lines on a graph crossing.

### Golden cross (name used in media)

**Classic definition:** **50-day** SMA **crosses above** the **200-day** SMA (on **daily** data). Treated as a **long-lag bullish** *regime* signal — **not** a guarantee of future returns. Often **late** after a big part of a bull move.

![Golden cross schematic](/learning/ma-golden-cross.svg)

### Death cross

**50-day** crosses **below** the **200-day** — a **caution / bearish-regime** label in the same *slow* frame. **Indices** and **stocks** both get the headline; **sensitivity** to whipsaw remains.

![Death cross schematic](/learning/ma-death-cross.svg)

## Other pairs traders use (examples)

| Pair | What it tries to catch | Whipsaw risk |
| --- | --- | --- |
| **20 / 50** | Swing trend **faster** than 50/200 | **High** in ranges — more signals, more fakes. |
| **9 / 21** (intraday) | Short swing / **pullback** | **Very high** if you ignore **volatility** and **session** rules. |
| **100 / 200** | Very **slow** confirmation | **Low** trade count, **big** lag. |

## Worked *illustration* (50 vs 200 — stylized)

The chart below uses **fictional** **50** and **200** EMA/SMA-style series to show a **faster** line crossing **up** through a **slower** line. Notice the cross happens **after** a good part of the move — that’s **lag** by design.

> Always verify **which** MA type and **period** your platform uses (SMA/EMA, adjusted prices, etc.).`,
            chartSeries: [
              {
                name: "Faster MA (e.g. 50)",
                color: "#f97316",
                points: [
                  { label: "1", value: 100 },
                  { label: "2", value: 99 },
                  { label: "3", value: 99 },
                  { label: "4", value: 100 },
                  { label: "5", value: 102 },
                  { label: "6", value: 105 },
                  { label: "7", value: 108 },
                  { label: "8", value: 110 },
                  { label: "9", value: 112 },
                  { label: "10", value: 115 },
                ],
              },
              {
                name: "Slower MA (e.g. 200)",
                color: "#22c55e",
                points: [
                  { label: "1", value: 108 },
                  { label: "2", value: 107 },
                  { label: "3", value: 106 },
                  { label: "4", value: 105 },
                  { label: "5", value: 104 },
                  { label: "6", value: 102 },
                  { label: "7", value: 101 },
                  { label: "8", value: 100 },
                  { label: "9", value: 100 },
                  { label: "10", value: 100 },
                ],
              },
            ],
            examples: [
              "Nifty 50’s 50/200 cross gets TV attention — the *index* is not a stock; position-size any derivative play separately.",
              "A golden cross in a **sideways** 6-month range can flip back quickly (whipsaw) — add **S/R** or **volatility** filters if you test rules.",
            ],
            quiz: [
              q("mad3", "The classic *golden cross* label usually means:", [
                "Price crossed yesterday’s LTP",
                "A faster MA (often 50) crossed *above* a slower MA (often 200) on a defined timeframe",
                "Dividend was declared",
                "RSI = 50",
              ], 1),
              q("mad4", "Crossover systems are often **late** because:", [
                "MAs are **lagging** summaries of past prices",
                "Exchanges delay all data",
                "DEMAT blocks MAs",
                "PEG is always negative",
              ], 0),
            ],
          },
          {
            title: "Whipsaw, regime & pairing MAs with level / volume",
            slug: "ma-whipsaw-regime-filters",
            excerpt: "Why crosses fail in ranges; add structure, ATR, or time filters — not more indicators only.",
            order: 3,
            contentMd: `## Whipsaw = fast MA cross / uncross in **chop**

When price **has no** sustained trend, **short/long** pairs **cross back and forth**. Your **backtest** may look good in strong trends and **bleed** in 2015-style ranges.

**Mitigations (concepts, not products):**
- **Higher timeframe** filter (e.g. only long **if** W **trend** agrees with D).
- **Structure** — don’t long **only** because 20>50; check **S/R** and **failed breakdown** context.
- **ATR** or **stops** — define **max loss** per trade; MAs don’t do that for you.
- **Fewer** trades: require **second** bar **close** beyond both MAs, or **slope** agreement.

## 20 / 50 / 100 / 200 — not a dashboard of four mandatory lines

**Clutter** confuses. Many traders use **2–3** MAs (e.g. 20+50+200 **or** 50+200) and **one** higher timeframe. Adding **20+50+100+200+9+13** *because* you can is a recipe for **analysis paralysis**.

### Summary

| Topic | One-line takeaway |
| --- | --- |
| 20,50,100,200 | **Conventions** tied to **calendar** roughness on **dailies**; verify on **your** timeframe. |
| Crossover | **Event** in a **system**; test **overhead** and **whipsaw** before sizing real capital. |
| Golden / death | **Slow**; **regime** labels, not **entry** tick precision. |`,
            quiz: [
              q("mad5", "Whipsaw in MA systems is *most* associated with:", [
                "Completely random IPO dates",
                "Rangebound / choppy price action",
                "High dividend yield only",
                "STT = 0",
              ], 1),
              q("mad6", "A sound process usually pairs MAs with:", [
                "Only more MAs, indefinitely",
                "Defined risk, structure (S/R or trend), and awareness of market regime",
                "Face value of the share",
                "Pledge % only",
              ], 1),
            ],
          },
        ],
      },
      {
        title: "Section K — Volume, patterns, swing process",
        slug: "section-volume-patterns-swing",
        order: 4,
        lessons: [
          {
            title: "Volume: trends, climaxes, and confirmation",
            slug: "volume-trends-climax-confirmation",
            excerpt: "Participation validates moves.",
            order: 1,
            contentMd: `## Volume basics

Rising prices on **rising participation** can validate; **climax** spikes can mark exhaustion — context on **structure** matters.

### Relative volume

Compare today’s participation to **average** for the timeframe — retail scanners use this heavily.`,
            quiz: [
              q("vo1", "Volume primarily measures:", ["CEO age", "Participation / contracts traded", "P/E ratio", "Book value"], 1),
              q("vo2", "Breakout confirmation often looks for:", ["Zero volume", "Participation vs prior baseline", "Only news", "DEMAT opening"], 1),
            ],
          },
          {
            title: "Chart & candlestick patterns (working vocabulary)",
            slug: "chart-candlestick-patterns-vocabulary",
            excerpt: "Names are shortcuts — always confirm with structure.",
            order: 2,
            contentMd: `## Candle patterns

Doji, hammer, engulfing, morning/evening star — describe **auction psychology** in a window.

## Chart patterns

Head & shoulders, triangles, flags — describe **compression and resolution** paths.

### Anti-folklore

Patterns fail; **risk definition** and **position sizing** decide survival.`,
            quiz: [
              q("pt1", "A 'head and shoulders' is chiefly:", ["A tax form", "A classical reversal structure (conceptual)", "A dividend schedule", "A bond duration"], 1),
              q("pt2", "Pattern failure is:", ["Impossible with indicators", "Normal; risk must be defined", "Illegal", "Only in crypto"], 1),
            ],
          },
          {
            title: "Swing trading playbook: sizing, stops, journal",
            slug: "swing-playbook-sizing-stops-journal",
            excerpt: "From analysis to repeatable process.",
            order: 3,
            contentMd: `## Swing definition

Hold periods from **days to weeks** — fewer decisions than intraday, more gap risk than long-term investing.

## Sizing

Risk **R** per trade as % of equity → share count from **stop distance**.

## Stops

**Technical** vs **time** stops; honor **max loss** per trade.

## Journal

Record **setup**, **hypothesis**, **actual**, **emotion**, **rule violations**. Improvement lives in the journal, not in indicators alone.

### Integration

Use Path 2 for **what** to swing; Path 3 for **when/how** to express the trade with defined risk.`,
            quiz: [
              q("sw1", "Position size from stop distance links:", ["Risk per trade to share count", "Only chart color", "Dividend yield", "Index divisor"], 0),
              q("sw2", "A trading journal best helps:", ["Removing all losses", "Process improvement and bias control", "Avoiding taxes", "Guaranteeing fills"], 1),
            ],
          },
        ],
      },
      {
        title: "Section L — Technical strategy lab (SRCC-inspired)",
        slug: "section-technical-strategy-lab",
        order: 5,
        lessons: [
          {
            title: "Trend-following setup: trend + support/resistance + crossover + RSI",
            slug: "srcc-strategy-trend-support-crossover-rsi",
            excerpt: "A practical rule-based strategy inspired by technical-analysis classroom frameworks.",
            order: 1,
            contentMd: `## Strategy objective

Build a **repeatable** swing framework using classic technical-analysis pillars from your PDF: trend, support/resistance, chart confirmation, moving-average crossover, and momentum confirmation.

![Strategy flow](/learning/srcc-strategy-flow.svg)

## 5-step entry framework (bullish swing)

1. **Trend filter**: price above rising 50-day MA; optional broader filter above 200-day MA.  
2. **Structure**: price forms higher low near support zone (or reclaims broken resistance).  
3. **Trigger**: bullish breakout candle above recent swing high **with volume expansion**.  
4. **Indicator confirmation**: fast/slow MA crossover (e.g., 20 over 50) and RSI recovering above 50.  
5. **Risk plan before entry**: stop below structure low or ATR-based stop.

## Exit logic

- **Hard stop**: invalidation level hit.  
- **Trend exit**: close below 20MA and failed retest.  
- **Partial booking**: at 1.5R/2R with trailing stop for remainder.

## Example (illustrative)

| Item | Value |
| --- | --- |
| Entry | 520 |
| Stop | 495 |
| Risk per share | 25 |
| Position risk budget | 5,000 |
| Quantity | 5,000 / 25 = 200 shares |
| 1R target | 545 |
| 2R target | 570 |

This keeps the strategy **process-first**, not prediction-first.`,
            chartSeries: [
              {
                name: "Price (illustrative)",
                color: "#0ea5e9",
                points: [
                  { label: "D1", value: 470 },
                  { label: "D2", value: 476 },
                  { label: "D3", value: 481 },
                  { label: "D4", value: 478 },
                  { label: "D5", value: 485 },
                  { label: "D6", value: 493 },
                  { label: "D7", value: 502 },
                  { label: "D8", value: 510 },
                  { label: "D9", value: 520 },
                  { label: "D10", value: 534 },
                ],
              },
              {
                name: "MA(20)",
                color: "#a855f7",
                points: [
                  { label: "D1", value: 468 },
                  { label: "D2", value: 470 },
                  { label: "D3", value: 473 },
                  { label: "D4", value: 475 },
                  { label: "D5", value: 478 },
                  { label: "D6", value: 483 },
                  { label: "D7", value: 489 },
                  { label: "D8", value: 496 },
                  { label: "D9", value: 505 },
                  { label: "D10", value: 515 },
                ],
              },
              {
                name: "MA(50)",
                color: "#f97316",
                points: [
                  { label: "D1", value: 472 },
                  { label: "D2", value: 472 },
                  { label: "D3", value: 473 },
                  { label: "D4", value: 473 },
                  { label: "D5", value: 474 },
                  { label: "D6", value: 476 },
                  { label: "D7", value: 479 },
                  { label: "D8", value: 483 },
                  { label: "D9", value: 488 },
                  { label: "D10", value: 494 },
                ],
              },
            ],
            quiz: [
              q("sr1", "In this strategy, which comes first?", ["Buy on RSI alone", "Define trend + structure + trigger + risk plan", "Wait for rumors", "Ignore stops until profit"], 1),
              q("sr2", "Position size should primarily be based on:", ["Confidence level", "Predefined risk budget and stop distance", "Highest volume stock", "Dividend yield"], 1),
            ],
          },
          {
            title: "Pattern and gap strategy: breakaway vs exhaustion (with risk controls)",
            slug: "srcc-strategy-gaps-patterns-risk",
            excerpt: "Turn chart patterns and gap types into a structured decision tree.",
            order: 2,
            contentMd: `## Why this matters

Your PDF discusses **breakaway, runaway, and exhaustion gaps**, plus classic patterns (head & shoulders, double top/bottom, triangles, flags).  
Beginners lose money by treating all breakouts equally.

![Gap and pattern decision tree](/learning/srcc-gap-pattern-decision.svg)

## Gap strategy framework

| Gap type | Context | Bias | Risk note |
| --- | --- | --- | --- |
| **Breakaway gap** | Price exits long congestion/range | Trend continuation | Valid only if follow-through + volume persists |
| **Runaway gap** | Mid-trend acceleration | Continuation with momentum | Avoid chasing extended moves without stop discipline |
| **Exhaustion gap** | Late-stage trend, euphoric panic move | Reversal risk rises | Watch for failed continuation and volume climax |

## Pattern confirmation checklist

- Pattern location matches trend context (not random mid-noise).  
- Break level defined clearly (neckline / range edge / trendline).  
- Confirmation candle closes through level (not just intraday spike).  
- Volume supports the break.  
- Reward-to-risk is acceptable before entry (e.g., >= 1.8R).

## Example (double bottom breakout)

1. Downtrend ends near 310 and retests 312 (second trough).  
2. Neckline at 335 breaks on strong volume.  
3. Entry at 338, stop 324 (risk 14).  
4. If risk budget is 2,800 then size = 2,800 / 14 = 200 shares.  
5. First target 352 (1R), second target 366 (2R), trail after 1R.

### Weakness reminder

Technical setups can fail in macro shocks, low-liquidity names, and event gaps. Use this as a **probabilistic framework**, not certainty.`,
            quiz: [
              q("sr3", "An exhaustion gap is most often associated with:", ["Early trend initiation", "Late-stage move where reversal risk increases", "Guaranteed continuation", "Low-volatility base"], 1),
              q("sr4", "A valid breakout decision usually includes:", ["Only chart shape", "Context + close confirmation + volume + risk-to-reward", "Only RSI overbought/oversold", "Ignoring stop placement"], 1),
            ],
          },
        ],
      },
    ],
  },
];
