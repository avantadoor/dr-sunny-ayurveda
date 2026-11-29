# 🌿 Dr. Sunny Joshi, BAMS | Ayurvedic & Botanical Medicine Platform

Cloudflare Workers · static HTML/CSS/JS · self-hosted fonts · no runtime dependencies

An authoritative, elegant web platform for **Dr. Sunny Joshi, BAMS** featuring:
- 🩺 **Clinical Tele-Consultation Packages** with interactive booking intake.
- 🎯 **Interactive Dosha Assessment Quiz** for patient lead generation.
- 🌿 **Filterable Dravyaguna (Herbal Pharmacology) Encyclopedia**.
- 📸 **Original botanical photography slots** — add your files to `assets/images/`.
- 📝 **Evidence-Based Clinical Articles & Wellness Guides**.

---

## Deploy

Pushing to `main` publishes the static files through the existing Cloudflare Worker at
`https://dr-sunny-ayurveda.drsunny.workers.dev/`. `_headers` is served by Cloudflare and is preserved.

Booking requests are handed to the visitor's email app as a prefilled message to
`joshisunny82194@gmail.com`. There is no backend and no patient data is stored by the site.

Add your original photographs to `assets/images/` using the filenames in `assets/images/README.md`.
