# Step-by-Step: Quantitative Dashboard in Power BI

## Step 1 — Load Data

- Open Power BI Desktop.
- Click **Get Data**.
- Import Excel / CSV / SQL dataset.
- Verify numeric columns are set to **Whole / Decimal Number**.

## Step 2 — Clean Data (Power Query)

Click **Transform Data**:

- Remove nulls and duplicates.
- Fix number formats.
- Split combined columns if needed.
- Create derived numeric fields (e.g., Revenue = Price × Quantity).
- Close & Apply.

## Step 3 — Build Data Model

- Go to **Model view**.
- Create relationships between tables.
- Fact table → dimension tables (Date, Product, Region, etc.).
- Ensure correct cardinality (many-to-one typical).

## Step 4 — Create Core Measures (DAX)

Create measures (not columns). Examples:

```
Total Sales = SUM(Sales[Amount])
Total Orders = COUNT(Sales[OrderID])
Avg Order Value = DIVIDE([Total Sales],[Total Orders])
Growth % = DIVIDE([Total Sales]-[Last Period Sales],[Last Period Sales])
```

Add:

- Totals
- Averages
- Percentages
- Ratios
- Variance

## Step 5 — Add KPI Cards

Add Card visuals for:

- Total Sales
- Total Count
- Average
- KPI %
- Target vs Actual

Top row = summary metrics.

## Step 6 — Build Core Charts

Add:

- Line chart → trends over time
- Bar chart → category comparison
- Column chart → grouped values
- Scatter → correlation
- Table → detailed numbers

## Step 7 — Add Filters & Slicers

Insert slicers for:

- Date range
- Category
- Region
- Product
- Numeric range

Enable cross-filtering.

## Step 8 — Add Time Intelligence

Use a Date table + DAX:

- YTD
- MTD
- YoY change
- Moving average

Add trend visuals.

## Step 9 — Advanced Quant Tools

Add if needed:

- Forecast (Analytics pane → line chart)
- What-if parameters
- Decomposition Tree
- Key Influencers visual

## Step 10 — Layout & Design

- KPIs top
- Trends middle
- Breakdown bottom
- Keep 5–8 visuals per page
- Use consistent scales

## Step 11 — Validate Numbers

- Cross-check totals with source.
- Test slicers.
- Test drill-downs.
- Verify measures.

## Step 12 — Publish

- Click **Publish**.
- Upload to Power BI Service.
- Set scheduled refresh.
- Share dashboard.
