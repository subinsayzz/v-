import {
    Diamond, TrendingUp, Layers, Users, Zap, CheckCircle2,
    Rocket, Lock, CreditCard, Flag, Monitor, MessageCircle,
    BarChart3, Globe, Mail, Calendar, FileText, Bot, Star,
    Share2, Database, Code, Smartphone, Crown, Sparkles, Gem, HelpCircle, Video, Trophy, ShieldCheck, Gift,
    Store, Building2, ShoppingBag, ArrowRight, Instagram
} from 'lucide-react';

// Custom icons
const IceCreamIcon = ({ size, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11" /><path d="M17 11a5 5 0 0 0-10 0" /></svg>
);
const DollarSignIcon = ({ size, className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
);

export const slides = [
    {
        id: 1,
        type: 'title',
        title: "From Factory to Brand",
        subtitle: "Turning idle capacity into ₹50–100Cr revenue opportunity",
        tagline: "Confidential Proposal | January 2026",
        icon: IceCreamIcon,
        points: []
    },
    {
        id: 2,
        type: 'comparison',
        title: "The Problem We're Solving",
        subtitle: "Using Your Factory's Spare Capacity",
        mainIdea: "Market gap: 100+ new artisanal/premium ice cream brands launching in India in last 2 years",
        col1Title: "The Problem (Idle Capacity)",
        col1: [
            "Your factory runs at ~60–70% capacity",
            "Unutilized production = Lost margin every month",
            "Market demand for quality, branded ice cream is high but fragmented"
        ],
        col2Title: "The Opportunity (Revenue)",
        col2: [
            "Proven brands (Amadora, Go Zero) raising ₹15–30Cr+",
            "Consumer spending: ₹2k–3k per capita/year in metros",
            "Franchise model: ₹4–6L/month revenue per store",
            "D2C model: Scalable to ₹42Cr+ revenue (e.g. Go Zero)"
        ],
        conclusion: "Stop losing margin on unutilized capacity.",
        icon: TrendingUp
    },
    {
        id: 3,
        type: 'columns-3',
        title: "Your Factory's Asset",
        subtitle: "What You Already Have",
        mainIdea: "You're not starting from zero. We're just channeling output into branded products.",
        columns: [
            {
                title: "Production Capacity",
                points: ["Current output: [X] tons", "Potential max: [Y] tons", "Quality: FSSAI compliant", "Cold-chain ready"]
            },
            {
                title: "Cost Structure",
                points: ["Low COGS per liter", "Fixed overheads already covered", "Margin potential: 15–25% (higher with scale)"]
            },
            {
                title: "Infrastructure",
                points: ["Blast freezer & Hardening chamber", "Cold storage & Packaging", "Ideally located near Chennai"]
            }
        ],
        icon: Building2
    },
    {
        id: 4,
        type: 'grid-cards',
        title: "Three Paths Forward",
        subtitle: "Business Business Models",
        mainIdea: "All three use your factory as the production hub.",
        items: [
            {
                title: "Model 1: Flagship + Franchise",
                desc: "Capex: ₹45–50L. Factory Margin: ₹1–2L/mo. Timeline: 6mo to launch.",
                icon: Store
            },
            {
                title: "Model 2: Franchise-First",
                desc: "Capex: ₹25–30L. Factory Margin: ₹75K–2L/mo. Timeline: 3mo to buzz.",
                icon: Users
            },
            {
                title: "Model 3: D2C (Internet Only)",
                desc: "Capex: ₹70–80L. Factory Margin: ₹6–10/unit. Harder QuickComm onboarding.",
                icon: Smartphone
            }
        ],
        icon: Layers
    },
    {
        id: 5,
        type: 'split-table',
        title: "Model 1: Flagship + Franchising",
        subtitle: "Amadora-Style Model",
        vision: "Build a visible, premium brand with one store in Chennai, then replicate it via franchises.",
        tableData: [
            { label: "Year 1 Capex", value: "₹45–50L" },
            { label: "Store fit-out", value: "₹8–10L" },
            { label: "Equipment", value: "₹6–7L" },
            { label: "Artisanal Chef R&D", value: "₹2–3L" },
            { label: "Branding", value: "₹3–4L" },
            { label: "Working Cap", value: "₹5–8L" }
        ],
        rightContent: {
            title: "Factory Benefit (Yr 1-3)",
            points: [
                "Store + 3–5 franchises buy from factory",
                "Factory margin: ₹1–2L/month",
                "3-year ROI: ~120%",
                "Payback: 24–30 months"
            ],
            callout: "Lower risk, visible flagship, proven playbook."
        },
        icon: Store
    },
    {
        id: 6,
        type: 'split-table',
        title: "Model 2: Franchise-First",
        subtitle: "Brand Pre-Launch",
        vision: "Build brand buzz online (social + influencers), then sell franchise parlours without owning retail.",
        tableData: [
            { label: "Year 1 Capex", value: "₹25–30L" },
            { label: "Brand + Design", value: "₹2–3L" },
            { label: "Artisanal Chef R&D", value: "₹2–3L" },
            { label: "Content/Shoots", value: "₹1–1.5L" },
            { label: "Influencers", value: "₹1–2L" },
            { label: "Marketing", value: "₹2–3L" }
        ],
        rightContent: {
            title: "Factory Benefit (Yr 1-3)",
            points: [
                "3–5 franchise outlets buying stock",
                "Factory margin: ₹25–40K/mo per outlet",
                "Total: ₹1.25–2L/mo by Year 2",
                "3-year ROI: ~140%",
                "Payback: 18–24 months"
            ],
            callout: "Lowest upfront capex, fastest scaling."
        },
        icon: Instagram
    },
    {
        id: 7,
        type: 'split-table',
        title: "Model 3: D2C 'Internet Ice Cream'",
        subtitle: "Go Zero / NOTO Style",
        vision: "Launch a niche ice cream brand online (Blinkit, Zepto); scale rapidly via QuickComm.",
        tableData: [
            { label: "Year 1 Capex", value: "₹70–80L" },
            { label: "Product R&D", value: "₹5–7L" },
            { label: "Tech + Ops", value: "₹5–8L" },
            { label: "Marketing (1yr)", value: "₹12–24L" },
            { label: "Proj. Revenue", value: "₹20–40L" }
        ],
        rightContent: {
            title: "Factory Benefit",
            points: [
                "Factory produces all units",
                "Margin: ₹6–10/unit profit",
                "Challenge: QuickComm onboarding is harder now",
                "Cold chain logistics need solving"
            ],
            callout: "Highest ceiling. Requires high capital & logistics."
        },
        icon: ShoppingBag
    },
    {
        id: 8,
        type: 'table',
        title: "Model Comparison",
        subtitle: "At a Glance",
        headers: ["Metric", "Model 1 (Flagship)", "Model 2 (Franchise)", "Model 3 (D2C)"],
        rows: [
            ["Year 1 Capex", "₹45–50L", "₹25–30L", "₹70–80L"],
            ["Factory Margin (Y1)", "₹30K–50K/mo", "₹10K–20K/mo", "₹2L–4L/mo"],
            ["Factory Margin (Y3)", "₹1–2L/mo", "₹1–2L/mo", "₹6–10L/mo"],
            ["Payback Period", "24–30 months", "18–24 months", "30–40 months"],
            ["Risk Level", "Medium", "Low–Medium", "High (VC)"]
        ],
        footer: "Model 1 is balanced. Model 2 is lowest risk. Model 3 is highest upside.",
        icon: BarChart3
    },
    {
        id: 9,
        type: 'waterfall',
        title: "Financial Waterfall",
        subtitle: "Path to ₹1–2L/Month Margin",
        steps: [
            { label: "Current Baseline", value: "₹X (Status Quo)" },
            { label: "Add Model 1 (Store)", value: "+ ₹30–50K / mo" },
            { label: "Add Model 2 (Franchises)", value: "+ ₹75K–2L / mo" },
            { label: "Total Factory Margin", value: "₹1–2L / mo (Year 2)", highlight: true }
        ],
        note: "3-year cumulative profit: ₹40–70L+ (ROI on ₹45–50L investment)",
        icon: TrendingUp
    },
    {
        id: 10,
        type: 'comparison',
        title: "Recommendation",
        subtitle: "Start with Model 1 → Model 2",
        mainIdea: "A balanced approach to minimize risk and maximize visibility.",
        col1Title: "Why This Path?",
        col1: [
            "Flagship store is visible proof (real customers, reviews)",
            "Franchise system is easier to sell with a live store",
            "Factory gets consistent offtake from Day 1",
            "Balanced risk: Not betting everything on viral buzz"
        ],
        col2Title: "Timeline",
        col2: [
            "Months 1–6: Launch flagship in Chennai (Target ₹4–5L sales)",
            "Months 7–12: First store profitable. Launch franchise sales.",
            "Year 2: 3–5 franchises open. ₹1.5L/mo margin."
        ],
        conclusion: "By Month 9–12, store is stable → we turn on the franchise engine.",
        icon: CheckCircle2
    },
    {
        id: 11,
        type: 'columns-3',
        title: "Investment Snapshot",
        subtitle: "What We Ask & What You Get",
        columns: [
            {
                title: "Investment Required",
                points: ["Capex: ₹45–50L (Year 1)", "Working Capital: ₹5–10L", "Structure: Phased deployment"]
            },
            {
                title: "What You Get",
                points: ["55–60% Equity in Brand", "Immediate Factory Orders", "Upside: ₹1–2L/mo by Year 3", "Exit Potential: Year 5 @ ₹50Cr+"]
            },
            {
                title: "Your Role",
                points: ["Production stays as-is", "We handle Brand & Sales", "Monthly check-ins on Quality"]
            }
        ],
        icon: DollarSignIcon // Will define below
    },
    {
        id: 12,
        type: 'final-cta',
        title: "Let's Build This",
        subtitle: "Next Steps",
        tagline: "Let's turn spare capacity into a ₹50–100Cr brand.",
        points: [
            "Week 1: Align on Equity & Investment",
            "Week 2: Finalize Name & Hero Flavors",
            "Week 4: Execution & Location Scouting"
        ],
        ctaText: "Start the Pilot",
        icon: Rocket
    }
];


