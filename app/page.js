"use client";

import { useState, useEffect } from "react";

/* ════════════════════════════════════════════════════════════
   ⬇️  YOUR CONTENT — edit everything below. No other file needed.
   ════════════════════════════════════════════════════════════ */

const profile = {
  name: "Rishikumar Mathiazhagan",
  title: "Data Analyst",
  bio: "Analyst with 3+ years of experience and an MS in Business Analytics from UC San Diego. I build SQL and Python pipelines that bring together messy, multi-source data, automate repetitive processes, and ship dashboards, predictive models, and AI tools — with client-facing experience scoping analytics and AI solutions and translating requirements into technical projects.",
  email: "rishimathi@gmail.com",
  phone: "(858) 241-1288",
  linkedin: "https://www.linkedin.com/in/rishimathi",
  github: "https://github.com/rishimathi2824?tab=repositories", //
  picture: "/rishi_headshot.jpg", // ← drop your photo in /public and point here (e.g. "/me.jpg")
  resumeFile: "/resume.pdf", // ← drop your resume PDF in /public to enable the download button
};

const skills = [
  {
    title: "Programming & Data",
    items: ["Python", "Pandas", "NumPy", "Scikit-learn", "SQL", "PySpark"],
  },
  {
    title: "Modeling & Analytics",
    items: ["XGBoost", "Predictive Modeling", "Regression & Classification", "A/B Testing", "Hypothesis Testing"],
  },
  {
    title: "Data Engineering",
    items: ["ETL / Data Pipelines", "dbt", "Data Quality"],
  },
  {
    title: "BI & Visualization",
    items: ["Tableau", "Power BI"],
  },
  {
    title: "AI & Cloud",
    items: ["Claude API & LLM Agents", "AI-Assisted Development", "AWS", "Git / GitHub"],
  },
  {
    title: "Consulting & Delivery",
    items: ["Requirements Gathering & Solution Scoping", "Stakeholder Management"],
  },
];

const experience = [
  {
    role: "Data Analyst",
    org: "University of California, San Diego, CA",
    when: "05/2025 — Present",
    points: [
      "Built reusable Python/SQL data-quality pipelines sourcing 30,000+ banking records from 5+ systems, applying validation, reconciliation, duplicate detection, and standardization to flag ~15% of records for review.",
      "Built a Python scheduling tool with AI-assisted development that loads weekly Excel files and staff shifts into DuckDB, validates them with automated dbt data-quality tests, and applies rule-based logic to allocate each week's work across staff by shift hours.",
      "Automated Python-based text/email processing and entity matching, filtering out roughly two-thirds of replies that were newsletters and mapping valid records to originating banks by sender domain and message content.",
    ],
  },
  {
    role: "Data Analyst (Capstone for Thermo Fisher)",
    org: "University of California, San Diego, CA",
    when: "04/2025 — 06/2025",
    points: [
      "Tested hypotheses on what drove customer satisfaction across survey responses and KPI records using SQL and Pandas, identifying order-to-promise time and order status communication as top drivers and recommending pilots on expedited delivery and proactive delay updates.",
      "Built and compared four predictive models in Python (Scikit-learn) on 12 quarters of survey responses, narrowing dozens of candidate drivers with VIF and permutation importance and reaching 84% weighted precision and 78% recall.",
      "Developed interactive Tableau dashboards to visualize customer satisfaction and operational KPIs, showing how each key driver moved the score and letting the client monitor trends over time.",
    ],
  },
  {
    role: "Business Analyst",
    org: "Quantiphi Analytics, Bangalore, India",
    when: "07/2021 — 08/2023",
    points: [
      "Translated client requirements into clear specifications for Product and Engineering teams and supported delivery of an adaptive e-learning recommendation engine, preparing and validating student-performance data with SQL and Python.",
      "Collaborated with Product and Engineering teams to map AWS-based data pipelines, developing an understanding of how data moved through Amazon S3, SageMaker, Lambda, and API Gateway for model training and inference.",
      "Scoped and pitched 60+ analytics and AI prospect conversations across finance, media & entertainment, and healthcare, translating stakeholder requirements into solutions and converting 10–20% into qualified $100K–250K opportunities.",
    ],
  },
];

const education = [
  {
    school: "University of California, San Diego, CA",
    degree: "M.S. in Business Analytics",
    when: "Jul 2024 – Dec 2025 · GPA 3.8",
  },
  {
    school: "Manipal Institute of Technology, India",
    degree: "B.Tech in Mechanical Engineering",
    when: "Aug 2021 · GPA 3.62",
  },
];

/* PROJECTS
   - Set `featured: true` on the ones you want shown as big tabs up top.
   - `tags` are the filter buttons in "More Projects" (tools / use cases).
     The filter list builds itself from whatever tags you use here.
   - To add a project: copy one block, edit it, done. Tabs/filters auto-update.
*/
const projects = [
  {
    name: "AML Analytics Agent",
    featured: true,
    blurb: "Natural-language analytics agent that turns questions into safe, self-correcting SQL over a 255K-transaction bank database.",
    stack: ["Python", "Claude API (Tool Use)", "SQLite", "Streamlit"],
    tags: ["Python", "AI Agents", "SQL"],
    points: [
      "Built a natural-language analytics agent (Claude API tool-use) that turns plain-English questions into SELECT-only, self-correcting SQL over a 255K-transaction bank database.",
      "Added an evaluation harness that catches plausible-but-wrong answers — such as mixed-currency sums — so the agent fails safely instead of returning confident errors.",
      "Constrained the agent to read-only queries with self-correction, making it safe to point at real transaction data.",
    ],
    link: "", // TODO: add GitHub repo link for the AML Analytics Agent
  },
  {
    name: "Fraud Analytics",
    featured: true,
    blurb: "Identity-fraud model on 1M credit applications — 3,000+ engineered variables cut to 20, catching ~59% of fraud in the riskiest 3%.",
    stack: ["Python", "LightGBM", "Scikit-learn"],
    tags: ["Python", "Machine Learning"],
    points: [
      "Ran an end-to-end identity-fraud model on 1M credit applications (1.44% fraud rate), building and evaluating on an out-of-time split.",
      "Engineered 3,000+ candidate variables and cut them to 20 using LightGBM forward selection, keeping the model lean and interpretable.",
      "Caught ~59% of fraud in the riskiest 3% of applications on out-of-time data, concentrating review effort where it pays off most.",
    ],
    link: "", // TODO: add GitHub repo link for Fraud Analytics
  },
  {
    name: "Pentathlon Email Personalization",
    featured: true,
    blurb: "Per-customer promotional-message targeting via two-stage expected-profit modeling across four ML model families.",
    stack: ["Python", "XGBoost", "scikit-learn"],
    tags: ["Python", "Machine Learning", "Growth"],
    points: [
      "Built a next-product-to-buy pipeline: a purchase-probability classifier and an order-size regression combine into an expected-profit estimate per customer per message.",
      "Trained and tuned logistic regression, neural networks, random forests, and XGBoost, selecting the final model on test-set fit (AUC, RMSE, gains curves).",
      "Personalizing the message improved expected profit by ~14% over the best single message and ~24% over the random status quo, scaling to large absolute gains on a 5M-customer blast.",
    ],
    link: "https://github.com/rishimathi2824/Pentathlon-Personalization",
  },
  {
    name: "Intuit Next-Best-Offer Targeting",
    featured: true,
    blurb: "Regression propensity models + A/B testing that drove $380K in incremental profit.",
    stack: ["Python", "Regression", "A/B Testing"],
    tags: ["Python", "A/B Testing", "Growth"],
    points: [
      "Built regression-based propensity models and automated Python/SQL pipelines to forecast upgrade likelihood across 75,000 small-business customers.",
      "Designed and analyzed A/B tests to validate lift and tune targeting thresholds, translating results into a repeatable campaign strategy that drove $380K in incremental profit.",
      "Benchmarked a neural-network model to capture non-linear signals and folded the strongest insights into an interpretable solution to improve targeting quality and stakeholder trust.",
    ],
    link: "https://github.com/rishimathi2824/Intuit---Targeting",
  },

  // ── More projects (not featured). Add as many as you like below. ──
  {
    name: "Customer Churn & Lifetime Value Analysis",
    featured: false,
    blurb: "Weighted churn model on 39K customers with a 60-month CLV impact model.",
    stack: ["Python", "Logistic Regression", "Neural Nets"],
    tags: ["Python", "Machine Learning", "Growth"],
    points: [
      "Built a weighted logistic-regression churn model on 39,000 customers calibrated to a 2% base rate, captured non-linear effects via a neural-network benchmark, and identified top churn drivers through permutation importance.",
      "Designed a data-driven retention strategy and 60-month CLV impact model, prioritizing cohorts with churn up to 4.17% vs. a 2% baseline and validating offer economics with 8% annual growth and a 10% discount rate.",
      "Translated churn drivers into a targeted retention playbook (device upgrades, overage-plan adjustments, proactive service-quality outreach, segment offers), sizing expected churn reduction across priority cohorts.",
    ],
    link: "https://github.com/rishimathi2824/Churn-Prediction",
  },
  {
    name: "Credit Card Financial Dashboard",
    featured: false,
    blurb: "Interactive Power BI dashboard on PostgreSQL visualizing $55M in revenue.",
    stack: ["PostgreSQL", "Power BI", "DAX"],
    tags: ["Power BI", "SQL", "Dashboards"],
    points: [
      "Developed an interactive Power BI dashboard on PostgreSQL to visualize $55M in revenue and $45M in transaction volume.",
      "Quantified KPIs including delinquency (6.06%) and activation (57%), optimizing risk monitoring.",
      "Engineered DAX measures tracking WoW performance — found a 28.8% revenue spike and 93% transaction contribution from Blue & Silver segments.",
    ],
    link: "https://app.powerbi.com/view?r=eyJrIjoiMDczNWZiODYtMDU2ZC00YWYzLWJmMDYtZTEyODU5MWM1OTRkIiwidCI6IjhhMTk4ODczLTRmZWMtNGU3Ni04MTgyLWNhNDc5ZWRiYmQ2MCIsImMiOjZ9",
  },
  {
    name: "Statistical Modeling & Hypothesis Testing",
    featured: false,
    blurb: "Regression & hypothesis testing, pricing analytics, and Monte Carlo simulation — shown through charts, diagnostics, and methods.",
    stack: ["Python", "statsmodels", "scipy", "NumPy"],
    tags: ["Python", "Statistics", "Machine Learning"],
    points: [
      "Modeled NBA player salary with multiple regression specifications (log transforms, model comparison, residual diagnostics) and tested the 'hot hand' effect with paired t-tests (significant at p = 0.0256).",
      "Analyzed pricing and name-your-own-price sales data to surface the relationships and significance behind pricing decisions.",
      "Built a 100,000-run Monte Carlo simulation to evaluate four aircraft-insurance plans against cost-ceiling and downside-risk criteria.",
    ],
    link: "https://github.com/rishimathi2824/Statistics-Projects",
  },
  {
    name: "Delivery Performance & Profitability Analysis",
    featured: false,
    blurb: "Tableau dashboards on 100K Brazilian e-commerce orders — revenue, profitability, and delivery performance.",
    stack: ["Tableau", "SQL"],
    tags: ["Tableau", "SQL", "Dashboards"],
    points: [
      "Analyzed 100,000 orders (2016–2018) generating $606,288 revenue and $121,258 profit to identify delay drivers, cancellations (80+ per month), and regional bottlenecks using Tableau dashboards.",
      "Highlighted high-impact regions (e.g., São Paulo) and high-revenue categories, translating findings into recommendations to improve on-time delivery and fulfillment efficiency.",
      "Built two dashboards — Revenue Analysis and Delivery Performance — on a seven-table Olist dataset joined via SQL.",
    ],
    link: "https://github.com/rishimathi2824/Target-Brazil-Analysis",
  },
  {
    name: "Mobile Game Player Targeting & Uplift",
    featured: false,
    blurb: "Causal ad experiment plus propensity and uplift modeling to target the persuadable, across logistic, NN, random forest, and XGBoost.",
    stack: ["Python", "XGBoost", "scikit-learn"],
    tags: ["Python", "Machine Learning", "Growth"],
    points: [
      "Designed a 3-group control/treatment analysis to separate the ad's causal effect from the model's, lifting response from 5.7% to 21.5% and roughly doubling profit at fixed budget.",
      "Built uplift models (treatment minus control) to target incremental buyers rather than likely buyers, worth ~$13.8K additional profit over a propensity approach on the best 30K of 120K customers.",
      "Compared logistic regression, neural network, random forest, and XGBoost on gains, AUC, and incremental profit, and derived the profit-optimal targeting fraction from unit economics.",
    ],
    link: "https://github.com/rishimathi2824/Propensity-Uplift-Modeling",
  },
  {
    name: "Experimentation & Profit-Driven Targeting",
    featured: false,
    blurb: "Designed a test-and-rollout email experiment: weighted logistic response modeling, power-based sizing, and profit-driven budget allocation.",
    stack: ["Python", "statsmodels", "pandas"],
    tags: ["Python", "Statistics", "Growth"],
    points: [
      "Modeled credit-card offer response with a weighted logistic regression over product attributes and risk segments, predicting across the full design grid.",
      "Sized a controlled test mailing with two-proportion power analysis, then blended pre-test and post-test predictions to cut uncertainty before committing budget.",
      "Allocated the rollout in proportion to expected profit (response x lifetime value - cost) rather than raw response rate, favoring durable, higher-value customers.",
    ],
    link: "https://github.com/rishimathi2824/Profit-Driven-Targeting",
  },
  {
    name: "Supply Chain & Retail Analytics",
    featured: false,
    blurb: "EDA on 180K retail orders — market share, fulfillment, delivery risk, profitability.",
    stack: ["Python", "Pandas", "Seaborn"],
    tags: ["Python", "EDA"],
    points: [
      "Built an exploratory analysis of a global retail supply chain (~180,000 orders) in Python, examining market share, category contribution, inventory health, and order fulfillment to surface operational and profitability insights.",
      "Quantified late-delivery risk, on-time and processing-accuracy rates, and profit margin per order, pinpointing where the supply chain leaks volume and margin.",
      "Built treemaps and statistical visualizations to translate operational metrics into stakeholder-ready findings on supply-chain performance.",
    ],
    link: "https://github.com/rishimathi2824/Supply-Chain-Analytics",
  },
  {
    name: "Scalable & Cloud Analytics",
    featured: false,
    blurb: "Distributed processing with PySpark, AWS EMR, and model training on Amazon SageMaker.",
    stack: ["PySpark", "AWS", "SageMaker"],
    tags: ["PySpark", "AWS", "Machine Learning"],
    points: [
      "Worked through distributed data processing with PySpark on HDFS — DataFrame transformations, the MapReduce word-count pattern, and large-scale EDA.",
      "Covered batch Spark workloads on AWS EMR against data in S3, including a 1M-record job.",
      "Followed the end-to-end Amazon SageMaker workflow: training, deploying, and tuning an XGBoost model with a real-time inference endpoint.",
    ],
    link: "https://github.com/rishimathi2824/AWS-Scalable-Analytics",
  },
  {
    name: "Snowflake ETL Pipeline",
    featured: false,
    blurb: "Multi-source ETL into Snowflake: CSV, XML, and external data staged, loaded, and joined into integrated analytical tables.",
    stack: ["Snowflake", "Python", "SQL"],
    tags: ["Snowflake", "ETL", "SQL"],
    points: [
      "Built an end-to-end ETL pipeline ingesting CSV purchase orders, XML invoices, and external reference data into a Snowflake warehouse using staging and COPY INTO.",
      "Parsed semi-structured XML into typed tables and defined custom file formats for resilient, error-tolerant loading.",
      "Integrated sources through joins, views, and materialized tables to produce query-ready analytical models.",
    ],
    link: "https://github.com/rishimathi2824/ETL-Pipeline",
  },
];

/* ════════════════════════════════════════════════════════════
   ⬇️  Layout & logic — you usually won't need to touch below here.
   ════════════════════════════════════════════════════════════ */

function Icon({ name }) {
  const paths = {
    sun: "M12 7a5 5 0 100 10 5 5 0 000-10zM12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4",
    moon: "M21 12.8A9 9 0 1111.2 3 7 7 0 0021 12.8z",
    linkedin:
      "M4.98 3.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z",
    github:
      "M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 015 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.5 5 .3.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0012 2z",
    download: "M12 3v12M7 10l5 5 5-5M5 21h14",
    mail: "M3 5h18v14H3zM3 6l9 7 9-7",
    arrow: "M5 12h14M13 6l6 6-6 6",
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

export default function Portfolio() {
  const [theme, setTheme] = useState("dark");
  const [filter, setFilter] = useState("All");
  const [activeFeatured, setActiveFeatured] = useState(0); // which featured tab is open
  const [openProject, setOpenProject] = useState(null); // name of expanded "more" card

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "dark";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  // Split projects into the featured ones and the rest.
  const featured = projects.filter((p) => p.featured);
  const more = projects;

  // Build filter buttons automatically from the tags used in "more" projects.
  const allTags = ["All", ...new Set(more.flatMap((p) => p.tags || []))];
  const visibleMore =
    filter === "All" ? more : more.filter((p) => (p.tags || []).includes(filter));

  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="#top" className="brand">
            <span className="dot" />
            {profile.name.split(" ")[0]} {profile.name.split(" ")[1]?.[0]}.
          </a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#resume">Resume</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
            <button
              className="theme-btn theme-keep"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header id="top" className="hero">
        <div className="wrap hero-grid">
          <div className="reveal" style={{ animationDelay: "0.05s" }}>
            <div className="eyebrow"></div>
            <h1>
              {profile.name.split(" ")[0]}{" "}
              <span className="accent">{profile.name.split(" ").slice(1).join(" ")}</span>
            </h1>
            <p className="bio">{profile.bio}</p>
            <div className="cta-row">
              <a className="btn btn-primary" href={profile.resumeFile} download>
                <Icon name="download" /> Download Resume
              </a>
              <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                <Icon name="linkedin" /> LinkedIn
              </a>
              <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
                <Icon name="github" /> GitHub
              </a>
            </div>
          </div>
          <div className="avatar-wrap reveal" style={{ animationDelay: "0.2s" }}>
            <img className="avatar" src={profile.picture} alt={profile.name} />
          </div>
        </div>
      </header>

      {/* ABOUT / SKILLS */}
      <section id="about" className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="section-num">01 — About</span>
            <h2>Skills &amp; toolkit</h2>
          </div>
          <div className="skills-grid">
            {skills.map((s) => (
              <div className="skill-card" key={s.title}>
                <h3>{s.title}</h3>
                <div className="chips">
                  {s.items.map((i) => (
                    <span className="chip" key={i}>{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESUME */}
      <section id="resume" className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="section-num">02 — Resume</span>
            <h2>Experience &amp; education</h2>
          </div>
          <div className="timeline">
            {experience.map((e) => (
              <div className="tl-item" key={e.role + e.when}>
                <div className="tl-role">{e.role}</div>
                <div className="tl-meta">
                  <span>{e.org}</span>
                  <span className="when">{e.when}</span>
                </div>
                <ul className="tl-points">
                  {e.points.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="edu-grid">
            {education.map((ed) => (
              <div className="edu-card" key={ed.school}>
                <div className="when">{ed.when}</div>
                <div className="deg">{ed.degree}</div>
                <div className="school">{ed.school}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="section-num">03 — Projects</span>
            <h2>Featured work</h2>
          </div>

          {/* Featured: click between projects (tabs) */}
          <div className="tabs">
            {featured.map((p, i) => (
              <button
                key={p.name}
                className={"tab" + (i === activeFeatured ? " active" : "")}
                onClick={() => setActiveFeatured(i)}
              >
                {p.name}
              </button>
            ))}
          </div>
          {featured[activeFeatured] && (
            <div className="project-panel" key={activeFeatured}>
              <h3>{featured[activeFeatured].name}</h3>
              {featured[activeFeatured].blurb ? (
                <p className="feature-blurb">{featured[activeFeatured].blurb}</p>
              ) : null}
              <div className="stack">
                {featured[activeFeatured].stack.map((t) => (
                  <span className="chip" key={t}>{t}</span>
                ))}
              </div>
              <ul>
                {featured[activeFeatured].points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
              {featured[activeFeatured].link ? (
                <a
                  className="project-link"
                  href={featured[activeFeatured].link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View project <Icon name="arrow" />
                </a>
              ) : null}
            </div>
          )}

          {/* More projects: only render if there are any */}
          {more.length > 0 && (
            <div className="more-projects">
              <div className="section-head" style={{ marginTop: "10px" }}>
                <span className="section-num">More projects</span>
                <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>
                  Browse by tool or use case
                </h2>
              </div>

              {/* Filter buttons (auto-built from tags) */}
              <div className="tabs">
                {allTags.map((t) => (
                  <button
                    key={t}
                    className={"tab" + (t === filter ? " active" : "")}
                    onClick={() => {
                      setFilter(t);
                      setOpenProject(null);
                    }}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {/* Compact cards; click to expand details */}
              <div className="more-grid">
                {visibleMore.map((p) => {
                  const isOpen = openProject === p.name;
                  return (
                    <article
                      className={"mini-card" + (isOpen ? " open" : "")}
                      key={p.name}
                      onClick={() => setOpenProject(isOpen ? null : p.name)}
                    >
                      <div className="mini-head">
                        <h4>{p.name}</h4>
                        <span className="mini-toggle">{isOpen ? "–" : "+"}</span>
                      </div>
                      {p.blurb ? <p className="feature-blurb">{p.blurb}</p> : null}
                      <div className="stack">
                        {p.stack.map((t) => (
                          <span className="chip" key={t}>{t}</span>
                        ))}
                      </div>
                      {isOpen && (
                        <>
                          <ul>
                            {p.points.map((pt, idx) => (
                              <li key={idx}>{pt}</li>
                            ))}
                          </ul>
                          {p.link ? (
                            <a
                              className="project-link"
                              href={p.link}
                              target="_blank"
                              rel="noreferrer"
                              onClick={(e) => e.stopPropagation()}
                            >
                              View project <Icon name="arrow" />
                            </a>
                          ) : null}
                        </>
                      )}
                    </article>
                  );
                })}
                {visibleMore.length === 0 && (
                  <p className="empty-note">No projects tagged “{filter}” yet.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact">
        <div className="wrap">
          <div className="eyebrow">04 — Contact</div>
          <h2>Let&apos;s work together</h2>
          <p>
            Open to data analytics, growth, and BI roles. Reach out and I&apos;ll get
            back to you.
          </p>
          <div className="contact-row">
            <a className="btn btn-primary" href={`mailto:${profile.email}`}>
              <Icon name="mail" /> {profile.email}
            </a>
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
              <Icon name="linkedin" /> LinkedIn
            </a>
            <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
              <Icon name="github" /> GitHub
            </a>
          </div>
        </div>
      </section>
    </>
  );
}