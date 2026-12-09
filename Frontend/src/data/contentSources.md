# Content Source Tracking — Lunar Orbit Consultancy

This document tracks the origin, usage, verification status, and remaining gaps for company information displayed across the website.

## 1. Source-Supported Information Used

| Information | Source | Website Section(s) |
| --- | --- | --- |
| Company Name: **Lunar Orbit Consultancy** | LinkedIn Company Profile (`https://www.linkedin.com/company/lunar-orbit-consultancy/about/`) | Global Navbar, Footer, Metadata, Home, About |
| Tagline: **Consulting For The Next Horizon** | LinkedIn Company Profile | Global Metadata, Home Hero, Footer |
| Industry: **Staffing and Recruiting** | LinkedIn Company Profile | About Us |
| Founded: **2023 (LinkedIn listing)** | LinkedIn Company Profile | About Us |
| Company Size: **51–200 employees (LinkedIn listing)** | LinkedIn Company Profile | About Us |
| Positioning: India-based professional services firm with a growing presence across the United States | LinkedIn Company Profile | Home Intro, About Us, Footer |
| Division 1 — **Staffing & Talent Solutions** (IT Staffing, Non-IT Staffing, Business-function Recruitment, Contract, Full-time, Temp-to-Hire, Candidate Screening, Onboarding & Compliance Support, Visa Sponsorship Support incl. H-1B subject to verification) & **US IT Staffing Operations** (Bench Sales Recruitment, Consultant Marketing, Candidate Submissions, Vendor & Client Relationships, Interview Coordination, Talent Placement Support) | LinkedIn Company Profile & Posts (`https://www.linkedin.com/company/lunar-orbit-consultancy/posts/`) | Home, About Us, Services, For Clients, Contact Form |
| Division 2 — **Software & IT Consulting** (Mobile App, Web App, Enterprise App Development, System Integration, Product Deployment) | LinkedIn Company Profile | Home, About Us, Services, For Clients |
| Technology & Solution Domains: **MedTech, Artificial Intelligence, Fintech, Blockchain, Logistics, Cloud Solutions** | LinkedIn Company Profile | Home, Industries, Services |
| Division 3 — **Business Operations & Compliance** (Payroll Processing, Accounting Services, Tax Filing, Audit Readiness, Documentation Support, Corporate Training, Employee Upskilling, HR Solutions) | LinkedIn Company Profile | Home, About Us, Services, For Clients |
| Public Website: `https://lunarorbitinc.com/` | Public Company Listing / LinkedIn | Footer, Contact Us |
| Business Email: `info@lunarorbitinc.com` | Public Company Listing / LinkedIn | Contact Us, Contact Form (`mailto:`), Footer |
| Recruitment Email: `hr@lunarorbitinc.com` | LinkedIn Posts / Public Listing | Careers, Contact Us, Contact Form (`mailto:`) |
| Phone: `+91 77780 17767` | Public Company Listing / LinkedIn | Contact Us, Footer |
| Recruitment Location: **Bodakdev, Ahmedabad** | LinkedIn Posts (`https://www.linkedin.com/company/lunar-orbit-consultancy/posts/`) | Careers, Contact Us |

---

## 2. Claims Requiring Management Approval (Excluded from Verified Facts)

The following statements appeared in LinkedIn or public snippets and **must not** be presented as independently verified facts without management confirmation and supporting documentation:

- Government registration details & legal entity structure
- E-Verify enrollment status
- ISO compliance / certifications
- "300+ professionals" headcount claim (excluded because LinkedIn separately lists company size as `51–200 employees`)
- Multiple development hubs
- Successful placement statistics or client count metrics
- Visa sponsorship / H-1B capability (displayed only with `(subject to verification)` qualifier)
- Discrepancies between LinkedIn and public registration listings regarding headquarters, company type, founding date, and street address

---

## 3. Illustrative / Missing Information

- **Official Logo Asset:** `src/components/BrandLogo.jsx` and `public/favicon.svg` currently use the orbital vector placeholder; replace with the approved high-resolution company logo file in `src/assets/`.
- **Verified Office Street Address:** `verifiedOfficeAddress` in `src/config/site.js` is intentionally blank until management confirms an exact physical address.
- **Live Job Vacancies:** Fictional demo job listings were removed from `src/pages/CareersPage.jsx`. Approved live openings should be added to `src/data/careersData.js` when available.
- **Insights Articles:** Articles in `src/data/insightsData.js` remain **illustrative sample content** until replaced with approved company articles.
- **Confirmed Client Industries / Case Studies:** `src/pages/IndustriesPage.jsx` presents LinkedIn technology & solution domains (`MedTech`, `AI`, `Fintech`, `Blockchain`, `Logistics`, `Cloud Solutions`) and explicitly avoids claiming unverified client relationships or case studies.
- **Leadership / Team Profiles & Testimonials:** Omitted until verified biographies, client approvals, and metrics are provided.
