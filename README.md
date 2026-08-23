# 🌿 Dr. Sunny Joshi, BAMS | Ayurvedic & Botanical Medicine Platform

[![Cloudflare Pages](https://img.shields.io/badge/Deploy%20with-Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/)

An authoritative, elegant web platform for **Dr. Sunny Joshi, BAMS** featuring:
- 🩺 **Clinical Tele-Consultation Packages** with interactive booking intake.
- 🎯 **Interactive Dosha Assessment Quiz** for patient lead generation.
- 🌿 **Filterable Dravyaguna (Herbal Pharmacology) Encyclopedia**.
- 📸 **High-Resolution Botanical Photography Showcase**.
- 📝 **Evidence-Based Clinical Articles & Wellness Guides**.

---

## 🚀 How to Deploy to Cloudflare Pages (Free Forever)

### Step 1: Create a GitHub Repository
1. Go to [github.com/new](https://github.com/new)
2. Create a new repository named: **`dr-sunny-ayurveda`** (or `ayurveda-wellness`).
3. Keep it **Public** (or Private).

### Step 2: Push your local code
```bash
cd /home/sunnyjoshi/Work/ayurveda-wellness
git init
git branch -M main
git add .
git commit -m "Initial launch of Dr. Sunny Joshi Ayurveda Platform"
git remote add origin https://github.com/avantadoor/dr-sunny-ayurveda.git
git push -u origin main
```

### Step 3: Connect to Cloudflare Pages
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com/) → **Compute (Workers & Pages)** → **Create** → **Pages** → **Connect to Git**.
2. Select repository: `avantadoor/dr-sunny-ayurveda`.
3. Set **Framework Preset**: `None` (Static HTML).
4. Click **Save and Deploy**.

Your website will instantly go live with free global CDN and automatic SSL at:
👉 `https://dr-sunny-ayurveda.pages.dev`
