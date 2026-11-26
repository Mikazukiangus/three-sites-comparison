export type VersionKey = 'original' | 'enhancedV1' | 'enhancedV2';

export type ComparisonCategory =
  | 'Brand & Identity'
  | 'Visual System'
  | 'Navigation & Search'
  | 'Homepage Layout'
  | 'Core Features'
  | 'Checkout & Loyalty';

export type ChangeStatus =
  | 'Baseline'
  | 'Redesigned'
  | 'Added'
  | 'Restored'
  | 'Streamlined'
  | 'Retained';

export interface SiteMeta {
  key: VersionKey;
  label: string;
  shortLabel: string;
  brandName: string;
  url: string;
  displayUrl: string;
  embeddable: boolean;
  framework: string;
  fontStack: string;
  canvasHex: string;
  primaryHex: string;
  accentHex: string;
  summary: string;
  highlights: string[];
}

export interface CellComparison {
  status: ChangeStatus;
  summary: string;
  detail: string;
}

export interface ComparisonRow {
  id: string;
  category: ComparisonCategory;
  dimension: string;
  changedInV1: boolean;
  changedInV2: boolean;
  original: CellComparison;
  enhancedV1: CellComparison;
  enhancedV2: CellComparison;
  userGoal: string;
  mechanism: string;
  outcome: string;
}

export interface ColorTokenRow {
  role: string;
  original: { hex: string; label: string };
  enhancedV1: { hex: string; label: string };
  enhancedV2: { hex: string; label: string };
  note: string;
}

export interface TerminologyRow {
  concept: string;
  original: string;
  enhancedV1: string;
  enhancedV2: string;
}

export interface IterationPhase {
  id: string;
  phaseLabel: string;
  title: string;
  subtitle: string;
  accentHex: string;
  changes: {
    area: string;
    title: string;
    before: string;
    after: string;
    impact: string;
  }[];
}

export const SITES: Record<VersionKey, SiteMeta> = {
  original: {
    key: 'original',
    label: 'Original Site',
    shortLabel: 'Original',
    brandName: 'NTUC FairPrice Online',
    url: 'https://www.fairprice.com.sg/?srsltid=AYCX9vLbRRM-o-pJRLfJvtJx3OhcRyNDtB5-D8qY41vlIKdppZFmeciV',
    displayUrl: 'fairprice.com.sg',
    embeddable: false,
    framework: 'Next.js SSR',
    fontStack: 'Lato (400 / 700 / 900)',
    canvasHex: '#FFFFFF',
    primaryHex: '#1557BF',
    accentHex: '#E31837',
    summary:
      'Production supermarket storefront optimized for high-SKU merchandising with stacked promotional carousels, flash deals, and traditional category browsing.',
    highlights: [
      'Dense vertical retail feed with 8+ stacked product swimlanes',
      'Official FairPrice blue (#1557BF), Linkpoints, and Digital Club',
      'Traditional SKU-first search without recipe or pantry planning',
    ],
  },
  enhancedV1: {
    key: 'enhancedV1',
    label: 'Enhanced Site (V1)',
    shortLabel: 'Enhanced V1',
    brandName: 'Pantry Lane Online',
    url: 'https://fp2-enhanced.vercel.app',
    displayUrl: 'fp2-enhanced.vercel.app',
    embeddable: true,
    framework: 'React + Vite SPA',
    fontStack: 'Plus Jakarta Sans (400–800)',
    canvasHex: '#F5F6F8',
    primaryHex: '#0F766E',
    accentHex: '#EA580C',
    summary:
      'First UX overhaul introducing intent-driven workspaces, a built-in Meal Planner with serving scaling and pantry deduction, unified product/recipe search, and a clean-sheet Pantry Lane teal identity.',
    highlights: [
      'Rebranded to Pantry Lane (Teal #0F766E + Burnt Orange #EA580C)',
      '5 Shopping Intent tiles switching workspaces in-place on homepage',
      'Appends an Everyday Essentials product grid below Meal Planner & Vouchers',
    ],
  },
  enhancedV2: {
    key: 'enhancedV2',
    label: 'Enhanced Ver2',
    shortLabel: 'Enhanced Ver2',
    brandName: 'FairPrice Online (Redesigned)',
    url: 'https://fp-enhanced-ver2.vercel.app',
    displayUrl: 'fp-enhanced-ver2.vercel.app',
    embeddable: true,
    framework: 'React + Vite SPA',
    fontStack: 'Plus Jakarta Sans (400–800)',
    canvasHex: '#F5F7FA',
    primaryHex: '#004B93',
    accentHex: '#E31837',
    summary:
      'Second iteration restoring authentic FairPrice branding, palette, and loyalty terminology while decluttering the homepage by relocating Everyday Essentials into the top category bar.',
    highlights: [
      'Restored official FairPrice logo, Navy Blue (#004B93), Red (#E31837), Linkpoints & Digital Club',
      'Removed redundant Everyday Essentials block from bottom of homepage',
      'Promoted Everyday Essentials to Position #1 in the top category strip',
    ],
  },
};

export const COMPARISON_CATEGORIES: ComparisonCategory[] = [
  'Brand & Identity',
  'Visual System',
  'Navigation & Search',
  'Homepage Layout',
  'Core Features',
  'Checkout & Loyalty',
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'brand-logo',
    category: 'Brand & Identity',
    dimension: 'Brand Identity & Header Logo',
    changedInV1: true,
    changedInV2: true,
    original: {
      status: 'Baseline',
      summary: 'Official NTUC FairPrice brand & wordmark',
      detail: 'Displays official FairPrice wordmark, Linkpoints branding, and FairPrice housebrand catalog.',
    },
    enhancedV1: {
      status: 'Redesigned',
      summary: 'Rebranded as Pantry Lane with custom SVG basket',
      detail: 'Replaced FairPrice with custom teal/orange SVG shopping basket mark and two-tone "Pantry Lane" text wordmark.',
    },
    enhancedV2: {
      status: 'Restored',
      summary: 'Official FairPrice wordmark image restored',
      detail: 'Replaced custom Pantry Lane SVG with official FairPrice logo image (h-7/h-8) and restored FairPrice page title & metadata.',
    },
    userGoal: 'Immediately recognize a trusted Singapore supermarket while experiencing a modernized UI.',
    mechanism: 'Header logo lockup, `<title>` metadata, aria-labels, and housebrand SKU names.',
    outcome: 'Ver2 eliminates brand-recognition friction introduced in V1 while keeping every UX upgrade intact.',
  },
  {
    id: 'ecosystem-naming',
    category: 'Brand & Identity',
    dimension: 'Loyalty & Housebrand Terminology',
    changedInV1: true,
    changedInV2: true,
    original: {
      status: 'Baseline',
      summary: 'Linkpoints, Digital Club, Must Buy, FairPrice',
      detail: 'Native NTUC ecosystem terms across account, membership, promotions, and housebrand tissue/pantry items.',
    },
    enhancedV1: {
      status: 'Redesigned',
      summary: 'Lane Points, Lane Plus, Top Picks, Pantry Lane',
      detail: 'All loyalty, subscription, promo grouping, and private-label SKU names translated to fictional Pantry Lane branding.',
    },
    enhancedV2: {
      status: 'Restored',
      summary: 'Restored Linkpoints, Digital Club, Must Buy & FairPrice',
      detail: 'Reverted every touchpoint (checkout earn/redeem, membership trial toast, housebrand SKUs, QR footer) to FairPrice terminology.',
    },
    userGoal: 'Understand membership perks, points redemption, and housebrand value without learning new terms.',
    mechanism: 'Copy across header account drawer, Digital Club page, cart checkout summary, and SKU catalog.',
    outcome: '100% terminology alignment with real Singapore grocery shoppers in Ver2.',
  },
  {
    id: 'color-system',
    category: 'Visual System',
    dimension: 'Color Palette & Surface Hierarchy',
    changedInV1: true,
    changedInV2: true,
    original: {
      status: 'Baseline',
      summary: 'FairPrice Blue #1557BF + promotional red banners',
      detail: 'High-saturation retail blue header with multi-color campaign banners on white backgrounds.',
    },
    enhancedV1: {
      status: 'Redesigned',
      summary: 'Deep Teal #0F766E / #134E4A + Burnt Orange #EA580C',
      detail: 'Soft cool canvas (#F5F6F8), teal active intent cards (#E6F4F1 inactive / #134E4A active), and orange primary CTAs.',
    },
    enhancedV2: {
      status: 'Restored',
      summary: 'FairPrice Navy #004B93 / #003876 + Brand Red #E31837',
      detail: 'Subtle blue-tinted neutral canvas (#F5F7FA), ice-blue intent tiles (#EBF3FB / #004B93 active), and crimson CTAs (#E31837).',
    },
    userGoal: 'Scan promotions and active navigation states effortlessly without visual fatigue.',
    mechanism: 'Coordinated neutral canvas, surface borders (#E5E8EE), hero scrim gradients, and active button states.',
    outcome: 'Ver2 retains V1’s calm visual hierarchy while re-anchoring every interactive accent in official FairPrice blue and red.',
  },
  {
    id: 'typography',
    category: 'Visual System',
    dimension: 'Typography & Visual Density',
    changedInV1: true,
    changedInV2: false,
    original: {
      status: 'Baseline',
      summary: 'Lato font with dense multi-row retail cards',
      detail: 'Preloads Lato Regular, Bold, and Black; compact promotional tags and tightly packed product carousels.',
    },
    enhancedV1: {
      status: 'Redesigned',
      summary: 'Plus Jakarta Sans (400–800) with tabular pricing',
      detail: 'Modern geometric sans with tighter display tracking, balanced hero headlines, and structured 1280px container breathing room.',
    },
    enhancedV2: {
      status: 'Retained',
      summary: 'Plus Jakarta Sans (400–800) retained verbatim',
      detail: 'Maintains the exact typographic scale, line heights, tabular numerals for prices/postal codes, and generous spacing.',
    },
    userGoal: 'Compare unit prices, pack sizes, and bundle savings rapidly at a glance.',
    mechanism: 'Google Fonts Plus Jakarta Sans scale paired with `tabular-nums` on cart totals, prices, and delivery postal codes.',
    outcome: 'Cleaner scannability and reduced cognitive load compared to dense traditional supermarket grids.',
  },
  {
    id: 'header-architecture',
    category: 'Navigation & Search',
    dimension: 'Top Header & Delivery Selector',
    changedInV1: true,
    changedInV2: false,
    original: {
      status: 'Baseline',
      summary: 'Multi-row header with utility strips & app banners',
      detail: 'Separates store/service switcher, delivery address bar, mega-menu trigger, search, and account/cart utilities across stacked rows.',
    },
    enhancedV1: {
      status: 'Redesigned',
      summary: 'Single sticky 64px header with inline postal/slot trigger',
      detail: 'Consolidates brand, live postal code + delivery window button, unified search bar, Shopping List badge, Account, and Cart into one bar.',
    },
    enhancedV2: {
      status: 'Retained',
      summary: 'Same single-row 64px sticky header with FairPrice accents',
      detail: 'Preserves identical single-row ergonomics; switches location pin to FairPrice Red (#E31837) and hover states to #004B93.',
    },
    userGoal: 'Check delivery slot availability and jump to search or cart from anywhere on the site.',
    mechanism: 'Sticky 64px header (`h-16`) with inline postal code + slot summary button opening a Delivery / Click & Collect modal.',
    outcome: 'Reclaims vertical viewport space above the fold while keeping delivery status permanently visible.',
  },
  {
    id: 'category-strip',
    category: 'Navigation & Search',
    dimension: 'Category Strip & Everyday Essentials Slot',
    changedInV1: true,
    changedInV2: true,
    original: {
      status: 'Baseline',
      summary: 'Mega-menu dropdown + horizontal category links',
      detail: 'Broad supermarket taxonomy nested behind category menus and multiple homepage merchandising strips.',
    },
    enhancedV1: {
      status: 'Redesigned',
      summary: 'Icon strip led by dietary filters (starts at Halal Certified)',
      detail: 'Horizontal quick-access strip placing dietary filters (Halal, Organic, Wine, Health & Wellness) alongside fresh and pantry aisles.',
    },
    enhancedV2: {
      status: 'Streamlined',
      summary: 'Promoted "Everyday Essentials" to Position #1 in category strip',
      detail: 'Added a dedicated `everyday-essentials` entry (`filterType: "all"`, shopping-bag icon) as the very first tile ahead of Halal Certified.',
    },
    userGoal: 'Jump straight into either full-store essentials or dietary-filtered aisles in one click.',
    mechanism: 'Top icon category strip with explicit `filterType` routing (`all`, `dietary`, `category`).',
    outcome: 'Ver2 gives Everyday Essentials first-class navigation visibility while removing it as a repetitive homepage block.',
  },
  {
    id: 'unified-search',
    category: 'Navigation & Search',
    dimension: 'Live Product + Recipe Search',
    changedInV1: true,
    changedInV2: false,
    original: {
      status: 'Baseline',
      summary: 'SKU-only grocery search autocomplete',
      detail: 'Searches products, brands, and categories; does not surface cookable recipes or meal-plan bundles.',
    },
    enhancedV1: {
      status: 'Added',
      summary: 'Dual-entity dropdown (up to 4 products + 2 recipes)',
      detail: 'Live search filters both grocery SKUs and Meal Planner recipes simultaneously ("Meiji Milk, Sea Bass, Pork Stew, or recipes...").',
    },
    enhancedV2: {
      status: 'Retained',
      summary: 'Dual product + recipe autocomplete retained',
      detail: 'Identical instant dropdown behavior styled with FairPrice blue focus rings (#004B93).',
    },
    userGoal: 'Search by either an individual ingredient or a dinner dish name from one input.',
    mechanism: 'Single search bar querying both product catalog and recipe database with direct quick-view triggers.',
    outcome: 'Bridges inspiration ("what to cook") and replenishment ("what to buy") in a single query.',
  },
  {
    id: 'homepage-hero-intents',
    category: 'Homepage Layout',
    dimension: 'Homepage Hero & Shopping Intent Selector',
    changedInV1: true,
    changedInV2: false,
    original: {
      status: 'Baseline',
      summary: 'Promotional ImageSlideShow + VoucherSwimlane + Flash Deals',
      detail: 'Campaign-driven homepage dominated by stacked promotional banners and 8+ scrolling horizontal SKU swimlanes.',
    },
    enhancedV1: {
      status: 'Redesigned',
      summary: '3-slide Hero + 5 Shopping Intent Workspace Tiles',
      detail: 'Introduces 5 top-level intent buttons (Meal Planner, Promos, Limited Time Only, Vouchers, Wine List) that swap the active workspace in-place.',
    },
    enhancedV2: {
      status: 'Retained',
      summary: 'Same 3-slide Hero + 5 Intent Tiles in FairPrice Blue/Red',
      detail: 'Keeps the 5-tile intent architecture; updates hero scrim to deep navy (#00224D → #003876), CTA to #E31837, and tiles to #EBF3FB / #004B93.',
    },
    userGoal: 'Start a shopping trip by task (plan dinner, grab weekly promos, claim vouchers) instead of scrolling endlessly.',
    mechanism: '5-column intent switcher (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`) driving an inline Active Workspace region.',
    outcome: 'Turns a long passive retail billboard into a focused, task-oriented shopping console.',
  },
  {
    id: 'homepage-below-fold',
    category: 'Homepage Layout',
    dimension: 'Below-the-Fold Homepage Everyday Essentials Block',
    changedInV1: true,
    changedInV2: true,
    original: {
      status: 'Baseline',
      summary: 'Continuous stack of 8+ product collection carousels',
      detail: 'Stacks Fresh & Frozen, Weekly Offers, Digital Club Exclusives, Carton & Bundle Deals, Everyday Low Price, and Past Purchases.',
    },
    enhancedV1: {
      status: 'Redesigned',
      summary: 'Consolidated into 1 "Everyday Essentials" grid below Meal Planner/Vouchers',
      detail: 'Whenever Meal Planner or Vouchers is active, appends a full filterable Everyday Essentials product grid below a hairline divider.',
    },
    enhancedV2: {
      status: 'Streamlined',
      summary: 'Removed from homepage; moved to dedicated top-bar category aisle',
      detail: 'Eliminated the appended Everyday Essentials section from the homepage entirely so each intent workspace remains uncluttered and short.',
    },
    userGoal: 'Avoid visual competition and excessive scroll length when focused on meal planning or voucher claiming.',
    mechanism: 'Conditional homepage section removed in Ver2 and reassigned to the #1 category strip route (`everyday-essentials`).',
    outcome: 'Ver2 cuts homepage vertical noise substantially, achieving single-focal-anchor clarity per active intent.',
  },
  {
    id: 'meal-planner-pantry',
    category: 'Core Features',
    dimension: 'Meal Planner, Serving Scaler & My Pantry Deduction',
    changedInV1: true,
    changedInV2: false,
    original: {
      status: 'Baseline',
      summary: 'Not available on homepage storefront',
      detail: 'No built-in interactive recipe scaling, pantry inventory check-off, or multi-recipe consolidated ingredient cart builder.',
    },
    enhancedV1: {
      status: 'Added',
      summary: '8 SG/Asian recipes + 1–8 serving scaler + Pantry check-off',
      detail: 'Filter by Quick Meals, Main Ingredient, Occasions, Healthy Lifestyles, or Celebrity Chefs; mark pantry items already at home and add only missing SKUs in 1 click.',
    },
    enhancedV2: {
      status: 'Retained',
      summary: 'Full Meal Planner & Pantry workflow retained',
      detail: 'Identical recipe catalog, portion scaling, and 3-tab Shopping List drawer (To Buy, My Pantry, Saved) styled in FairPrice blue.',
    },
    userGoal: 'Plan weeknight dinners and buy only the ingredients not already sitting in the kitchen.',
    mechanism: 'Interactive Meal Planner workspace connected to a persistent Pantry state and consolidated Shopping List drawer.',
    outcome: 'Reduces duplicate grocery purchases and converts recipe browsing directly into basket additions.',
  },
  {
    id: 'wine-pairings',
    category: 'Core Features',
    dimension: 'Curated Wine List & Zero-Proof Pairings',
    changedInV1: true,
    changedInV2: false,
    original: {
      status: 'Baseline',
      summary: 'Standard Beer, Wine & Spirits aisle',
      detail: 'Categorized strictly by beverage type without dish-level pairing links to recipes.',
    },
    enhancedV1: {
      status: 'Added',
      summary: 'Dedicated Wine List intent with meal-pairing notes',
      detail: 'Curated bottles and alcohol-free cuvées explicitly cross-linked to Meal Planner dishes (e.g., Sauvignon Blanc paired with Hotpot Sea Bass) plus multi-bottle bundle deals.',
    },
    enhancedV2: {
      status: 'Retained',
      summary: 'Curated Wine List & pairing notes retained',
      detail: 'Same wine & zero-proof pairing filter and bundle pricing ("Any 2 bottles $49.00").',
    },
    userGoal: 'Pick a dinner-appropriate bottle or alcohol-free option without navigating a huge liquor catalog.',
    mechanism: 'Dedicated `wine-list` workspace with `showWineFilter` controls and `winePairingNote` metadata per bottle.',
    outcome: 'Increases cross-category discovery by tying beverages directly to planned meals.',
  },
  {
    id: 'vouchers-checkout',
    category: 'Checkout & Loyalty',
    dimension: 'Vouchers, Delivery Threshold & Checkout Flow',
    changedInV1: true,
    changedInV2: true,
    original: {
      status: 'Baseline',
      summary: 'VoucherSwimlane + $59 free delivery + Linkpoints/Trust checkout',
      detail: 'Supports $10 first-order promo, free delivery above $59, Linkpoints, and Digital Club benefits across multi-step checkout.',
    },
    enhancedV1: {
      status: 'Redesigned',
      summary: '1-click Claim & Apply Vouchers + Slide-over Cart + Lane Plus/Points',
      detail: 'Dedicated Vouchers workspace (`WELCOME5`, `FP10`, `FREESHIP`), live $59 free-delivery progress bar, Delivery vs Click & Collect slot modal, and Lane Points/Lane Plus trial toggle.',
    },
    enhancedV2: {
      status: 'Restored',
      summary: 'Restored Linkpoints, Digital Club & Trust Link Card alignment',
      detail: 'Keeps V1’s frictionless 1-click voucher claim, slide-over cart, and fulfillment picker while restoring Digital Club ($0 delivery trial) and Linkpoints earn/redeem labels.',
    },
    userGoal: 'Claim promos, verify $59 free-delivery eligibility, and check out with preferred Singapore payment options.',
    mechanism: 'Slide-over Cart Drawer + Checkout Modal supporting Trust Link Card, Visa/Mastercard, PayNow QR, and Cash on Delivery.',
    outcome: 'Combines modern single-page checkout speed with familiar FairPrice loyalty and payment trust signals.',
  },
];

export const COLOR_TOKENS: ColorTokenRow[] = [
  {
    role: 'Primary Brand / Active Surface',
    original: { hex: '#1557BF', label: 'FairPrice Cobalt' },
    enhancedV1: { hex: '#0F766E', label: 'Pantry Teal' },
    enhancedV2: { hex: '#004B93', label: 'FairPrice Royal Blue' },
    note: 'Used on active tabs, links, focus rings, and selected intent cards.',
  },
  {
    role: 'Deep Hero / Toast Background',
    original: { hex: '#0B3D91', label: 'Deep Retail Blue' },
    enhancedV1: { hex: '#134E4A', label: 'Dark Pine Teal' },
    enhancedV2: { hex: '#003876', label: 'FairPrice Deep Navy' },
    note: 'Hero banner scrim base, active navigation containers, and toast notifications.',
  },
  {
    role: 'Primary CTA / Promo Accent',
    original: { hex: '#E31837', label: 'FairPrice Red' },
    enhancedV1: { hex: '#EA580C', label: 'Burnt Orange' },
    enhancedV2: { hex: '#E31837', label: 'FairPrice Red' },
    note: 'Hero CTA buttons, location pin accent, and high-priority deal tags.',
  },
  {
    role: 'Intent Card Inactive Tint',
    original: { hex: '#F1F5F9', label: 'Neutral Slate Tint' },
    enhancedV1: { hex: '#E6F4F1', label: 'Soft Mint Tint' },
    enhancedV2: { hex: '#EBF3FB', label: 'Soft Ice Blue' },
    note: 'Resting background for the 5 Shopping Intent selector tiles.',
  },
  {
    role: 'Page Canvas Background',
    original: { hex: '#FFFFFF', label: 'Pure White' },
    enhancedV1: { hex: '#F5F6F8', label: 'Cool Neutral Gray' },
    enhancedV2: { hex: '#F5F7FA', label: 'Blue-Tinted Off-White' },
    note: 'Subtle tonal shift in Ver2 harmonizes page canvas with FairPrice blue.',
  },
];

export const TERMINOLOGY_ROWS: TerminologyRow[] = [
  {
    concept: 'Storefront Brand Name',
    original: 'FairPrice Online',
    enhancedV1: 'Pantry Lane Online',
    enhancedV2: 'FairPrice Online',
  },
  {
    concept: 'Loyalty Currency',
    original: 'Linkpoints',
    enhancedV1: 'Lane Points',
    enhancedV2: 'Linkpoints',
  },
  {
    concept: 'Subscription Membership',
    original: 'Digital Club',
    enhancedV1: 'Lane Plus',
    enhancedV2: 'Digital Club',
  },
  {
    concept: 'Weekly Promo Label',
    original: 'Must Buy',
    enhancedV1: 'Top Picks',
    enhancedV2: 'Must Buy',
  },
  {
    concept: 'Private-Label Housebrand',
    original: 'FairPrice (e.g. Soft 3-Ply Tissue)',
    enhancedV1: 'Pantry Lane (e.g. Soft 3-Ply Tissue)',
    enhancedV2: 'FairPrice (e.g. Soft 3-Ply Tissue)',
  },
  {
    concept: 'Mobile App Footer Prompt',
    original: 'FairPrice Group App',
    enhancedV1: 'Pantry Lane App',
    enhancedV2: 'FairPrice Mobile App',
  },
];

export const ITERATION_PHASES: IterationPhase[] = [
  {
    id: 'phase-1',
    phaseLabel: 'Phase 1 · Original → Enhanced V1',
    title: 'From Dense Retail Catalog to Intent-Driven Meal & Grocery Workspace',
    subtitle: 'Major structural UX redesign introducing meal planning, pantry tracking, unified search, and single-row navigation — tested under a new Pantry Lane identity.',
    accentHex: '#0F766E',
    changes: [
      {
        area: 'Information Architecture',
        title: 'Replaced 8+ stacked product swimlanes with 5 Shopping Intent workspaces',
        before: 'Scroll-heavy homepage stacking Flash Deals, Weekly Offers, Digital Club, Carton Deals, Everyday Low Price, and Past Purchases.',
        after: 'Compact hero banner + 5 intent switches (Meal Planner, Promos, Limited Time Only, Vouchers, Wine List) updating one focused workspace in-place.',
        impact: 'Cuts discovery friction and matches how households actually plan weekly grocery runs.',
      },
      {
        area: 'Meal & Pantry Feature',
        title: 'Added end-to-end Recipe → Serving Scaler → My Pantry → Cart loop',
        before: 'SKU-only shopping with no recipe scaling or kitchen inventory check-off.',
        after: '8 curated recipes with 1–8 serving scaling, "already at home" pantry toggles, and 1-click "Add Missing Ingredients" into the cart.',
        impact: 'Prevents overbuying staples and bridges dinner planning directly to checkout.',
      },
      {
        area: 'Search & Header',
        title: 'Collapsed multi-tier header into a 64px bar with Product + Recipe search',
        before: 'Stacked utility rows and SKU-only autocomplete.',
        after: 'Single sticky header integrating delivery postal/slot trigger, dual Product + Recipe dropdown, Shopping List count, Account, and Cart.',
        impact: 'Frees vertical space above the fold and keeps delivery slot context visible at all times.',
      },
      {
        area: 'Visual Identity (Experimental)',
        title: 'Tested clean-sheet Pantry Lane brand & Teal/Orange palette',
        before: 'FairPrice blue/red styling with Lato font.',
        after: 'Pantry Lane SVG logo, Teal (#0F766E) + Burnt Orange (#EA580C), Plus Jakarta Sans, Lane Points, and Lane Plus.',
        impact: 'Demonstrated calmer visual hierarchy, though detached from FairPrice brand equity.',
      },
    ],
  },
  {
    id: 'phase-2',
    phaseLabel: 'Phase 2 · Enhanced V1 → Enhanced Ver2',
    title: 'Authentic FairPrice Brand Restoration & Homepage Streamlining',
    subtitle: 'Targeted refinement pass that restores full NTUC FairPrice brand recognition and tightens homepage layout density without sacrificing any V1 UX capability.',
    accentHex: '#004B93',
    changes: [
      {
        area: 'Brand & Visual Tokens',
        title: 'Restored official FairPrice wordmark and Navy/Red design system',
        before: 'Pantry Lane custom SVG mark, Teal (#0F766E/#134E4A), Burnt Orange (#EA580C), and #F5F6F8 canvas.',
        after: 'Official FairPrice logo PNG, FairPrice Blue (#004B93/#003876), FairPrice Red (#E31837), and #F5F7FA canvas across all states and toasts.',
        impact: 'Preserves modern Plus Jakarta Sans polish while restoring instant Singapore retail trust.',
      },
      {
        area: 'Homepage Decluttering',
        title: 'Removed appended Everyday Essentials grid from bottom of homepage',
        before: 'Homepage appended a full "Everyday Essentials" product grid beneath the Meal Planner and Vouchers workspaces.',
        after: 'Removed below-the-fold grid completely so each of the 5 Shopping Intents owns the homepage canvas cleanly.',
        impact: 'Eliminates redundant scrolling and keeps attention anchored on the selected shopping task.',
      },
      {
        area: 'Category Navigation',
        title: 'Promoted Everyday Essentials to Position #1 in the top category strip',
        before: 'Category strip started at Halal Certified; no dedicated Everyday Essentials category tile.',
        after: 'Added `Everyday Essentials` (`filterType: "all"`, shopping-bag icon, Bestsellers/Top Rated/Recommended/Bundle Deals) as the first strip tile.',
        impact: 'Keeps 1-click access to all everyday groceries permanently accessible from every page.',
      },
      {
        area: 'Ecosystem Copy',
        title: 'Re-aligned loyalty, membership, promo, and housebrand naming',
        before: 'Lane Points, Lane Plus, Top Picks, and Pantry Lane housebrand tissue.',
        after: 'Linkpoints, Digital Club, Must Buy, and FairPrice housebrand SKUs across cart, checkout, account, and footer.',
        impact: 'Ready for real FairPrice customer testing with zero fictional brand confusion.',
      },
    ],
  },
];

export const ORIGINAL_BLUEPRINT_SECTIONS = [
  {
    label: 'Multi-Tier Header & Service Bar',
    detail: 'FairPrice logo, delivery/pickup address selector, mega-category menu, SKU search bar, Linkpoints login, cart total, and mobile app prompt.',
    tag: 'Header',
  },
  {
    label: 'Hero ImageSlideShow Carousel',
    detail: 'Full-width rotating campaign banners (e.g. seasonal promotions, $10 off first online order, free delivery min. $59).',
    tag: 'Hero',
  },
  {
    label: 'VoucherSwimlane & Flash Deals',
    detail: 'Horizontal claimable voucher strip followed by time-limited Flash Deal product tiles.',
    tag: 'Promotions',
  },
  {
    label: 'Stacked ProductCollection Carousels (6–8+ Rows)',
    detail: 'Fresh & Frozen · Weekly Offers · Digital Club Exclusives · JWC · Carton & Bundle Deals · Everyday Low Price · Your Past Purchases · Recommended For You.',
    tag: 'Merchandising Feed',
  },
];

export function generateMarkdownReport(): string {
  const lines: string[] = [
    '# FairPrice Website Evolution — Side-by-Side Comparison Report',
    '',
    '## Compared URLs',
    `- **Original Site**: ${SITES.original.url}`,
    `- **Enhanced Site (V1 — Pantry Lane)**: ${SITES.enhancedV1.url}`,
    `- **Enhanced Ver2 (FairPrice Restored)**: ${SITES.enhancedV2.url}`,
    '',
    '## Side-by-Side Change Matrix',
    '',
    '| Category | Dimension | Original Site | Enhanced (V1) | Enhanced Ver2 |',
    '| --- | --- | --- | --- | --- |',
  ];

  for (const row of COMPARISON_ROWS) {
    lines.push(
      `| ${row.category} | ${row.dimension} | **${row.original.status}**: ${row.original.summary} | **${row.enhancedV1.status}**: ${row.enhancedV1.summary} | **${row.enhancedV2.status}**: ${row.enhancedV2.summary} |`
    );
  }

  lines.push('', '## Key Delta Summary', '');
  for (const phase of ITERATION_PHASES) {
    lines.push(`### ${phase.phaseLabel} — ${phase.title}`, '');
    for (const c of phase.changes) {
      lines.push(`- **${c.title}** (${c.area}): ${c.before} → ${c.after}`);
    }
    lines.push('');
  }

  return lines.join('\n');
}
