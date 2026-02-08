const steps = [
  {
    id: 1,
    title: "Load Data",
    summary: "Connect Excel, CSV, or SQL sources.",
    bullets: [
      "Open Power BI Desktop.",
      "Select Get Data.",
      "Import Excel / CSV / SQL dataset.",
      "Verify numeric columns are set to Whole / Decimal Number."
    ]
  },
  {
    id: 2,
    title: "Clean Data (Power Query)",
    summary: "Fix data quality before modeling.",
    bullets: [
      "Open Transform Data.",
      "Remove nulls and duplicates.",
      "Fix number formats.",
      "Split combined columns if needed.",
      "Create derived numeric fields (Revenue = Price × Quantity).",
      "Close & Apply."
    ]
  },
  {
    id: 3,
    title: "Build Data Model",
    summary: "Relate fact and dimension tables.",
    bullets: [
      "Open Model view.",
      "Create relationships between tables.",
      "Link fact table to Date, Product, Region dimensions.",
      "Verify many-to-one cardinality."
    ]
  },
  {
    id: 4,
    title: "Create Core Measures (DAX)",
    summary: "Calculate totals, averages, and growth.",
    bullets: [
      "Create measures (not columns).",
      "Add totals, averages, percentages, ratios, and variance."
    ],
    code: `Total Sales = SUM(Sales[Amount])
Total Orders = COUNT(Sales[OrderID])
Avg Order Value = DIVIDE([Total Sales],[Total Orders])
Growth % = DIVIDE([Total Sales]-[Last Period Sales],[Last Period Sales])`
  },
  {
    id: 5,
    title: "Add KPI Cards",
    summary: "Summarize key metrics on top.",
    bullets: [
      "Add Card visuals for Total Sales, Total Count, Average, KPI %, Target vs Actual.",
      "Use the top row for summary metrics."
    ]
  },
  {
    id: 6,
    title: "Build Core Charts",
    summary: "Visualize trends and comparisons.",
    bullets: [
      "Line chart for trends over time.",
      "Bar chart for category comparison.",
      "Column chart for grouped values.",
      "Scatter for correlation.",
      "Table for detailed numbers."
    ]
  },
  {
    id: 7,
    title: "Add Filters & Slicers",
    summary: "Enable interactive analysis.",
    bullets: [
      "Insert slicers for Date range, Category, Region, Product, Numeric range.",
      "Enable cross-filtering."
    ]
  },
  {
    id: 8,
    title: "Add Time Intelligence",
    summary: "Calculate YTD, MTD, and YoY changes.",
    bullets: [
      "Use a Date table with DAX.",
      "Add YTD, MTD, YoY change, Moving average measures.",
      "Add trend visuals."
    ]
  },
  {
    id: 9,
    title: "Advanced Quant Tools",
    summary: "Use forecasts and drivers.",
    bullets: [
      "Add Forecast from the Analytics pane on line charts.",
      "Create What-if parameters.",
      "Use Decomposition Tree.",
      "Add Key Influencers visual."
    ]
  },
  {
    id: 10,
    title: "Layout & Design",
    summary: "Structure the dashboard for clarity.",
    bullets: [
      "KPIs top, trends middle, breakdown bottom.",
      "Keep 5–8 visuals per page.",
      "Use consistent scales."
    ]
  },
  {
    id: 11,
    title: "Validate Numbers",
    summary: "Reconcile and test.",
    bullets: [
      "Cross-check totals with source.",
      "Test slicers.",
      "Test drill-downs.",
      "Verify measures."
    ]
  },
  {
    id: 12,
    title: "Publish",
    summary: "Share the report with stakeholders.",
    bullets: [
      "Click Publish.",
      "Upload to Power BI Service.",
      "Set scheduled refresh.",
      "Share dashboard."
    ]
  }
];

const stepList = document.getElementById("stepList");
const stepContent = document.getElementById("stepContent");
const searchInput = document.getElementById("searchInput");
const resetProgress = document.getElementById("resetProgress");

const progressKey = "powerbi-quant-progress";

const loadProgress = () => {
  const stored = localStorage.getItem(progressKey);
  if (!stored) {
    return {};
  }
  return JSON.parse(stored);
};

const saveProgress = (progress) => {
  localStorage.setItem(progressKey, JSON.stringify(progress));
};

let progress = loadProgress();
let activeId = steps[0]?.id ?? null;

const matchesQuery = (step, query) => {
  if (!query) {
    return true;
  }
  const haystack = `${step.title} ${step.summary} ${step.bullets.join(" ")}`.toLowerCase();
  return haystack.includes(query.toLowerCase());
};

const renderSteps = (query = "") => {
  stepList.innerHTML = "";
  const filtered = steps.filter((step) => matchesQuery(step, query));
  filtered.forEach((step) => {
    const item = document.createElement("li");
    item.className = `step-item${step.id === activeId ? " active" : ""}`;
    item.dataset.stepId = step.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(progress[step.id]);
    checkbox.addEventListener("click", (event) => {
      event.stopPropagation();
      progress = { ...progress, [step.id]: event.target.checked };
      saveProgress(progress);
    });

    const textWrap = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = `Step ${step.id} — ${step.title}`;
    const summary = document.createElement("p");
    summary.textContent = step.summary;

    textWrap.appendChild(title);
    textWrap.appendChild(summary);
    item.appendChild(checkbox);
    item.appendChild(textWrap);

    item.addEventListener("click", () => {
      activeId = step.id;
      renderSteps(searchInput.value);
      renderContent(step);
    });

    stepList.appendChild(item);
  });

  if (filtered.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No steps match your search.";
    stepList.appendChild(empty);
  }
};

const renderContent = (step) => {
  stepContent.innerHTML = "";
  const pill = document.createElement("span");
  pill.className = "pill";
  pill.textContent = `Step ${step.id}`;

  const title = document.createElement("h2");
  title.textContent = step.title;

  const summary = document.createElement("p");
  summary.textContent = step.summary;

  const list = document.createElement("ul");
  list.className = "detail-list";
  step.bullets.forEach((bullet) => {
    const li = document.createElement("li");
    li.textContent = bullet;
    list.appendChild(li);
  });

  stepContent.appendChild(pill);
  stepContent.appendChild(title);
  stepContent.appendChild(summary);
  stepContent.appendChild(list);

  if (step.code) {
    const pre = document.createElement("pre");
    pre.textContent = step.code;
    stepContent.appendChild(pre);
  }
};

searchInput.addEventListener("input", (event) => {
  renderSteps(event.target.value);
});

resetProgress.addEventListener("click", () => {
  progress = {};
  saveProgress(progress);
  renderSteps(searchInput.value);
});

renderSteps();
const initialStep = steps.find((step) => step.id === activeId) ?? steps[0];
if (initialStep) {
  renderContent(initialStep);
}
