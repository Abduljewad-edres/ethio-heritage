# Heritage360 – Ethiopian Cultural Heritage Explorer

> **Project Tagline:** *Discover Ethiopia. Preserve Its Heritage. Share Its Stories.*  
> **Initial Languages:** English (`en`), Afaan Oromoo (`om`), Amharic (`am`)

---

## 🚀 Quick Start Guide

### 1. Run Backend Server
In your terminal, navigate to the `server` directory and run:
```bash
cd server
npm run dev
```
- Server URL: **http://localhost:5000**
- Health Check: **http://localhost:5000/api/v1/health**

### 2. Run Frontend Client
In a second terminal window, navigate to the `ethioheritage` directory and run:
```bash
cd ethioheritage
npm run dev
```
- Frontend Web App: **http://localhost:5173**

---

## 👥 Demo Accounts Available for Instant Testing

| Role | Email | Password | Key Permissions & Features |
| :--- | :--- | :--- | :--- |
| **👑 Admin** | `admin@heritage360.et` | `Admin@123` | Full administrative control, contribution peer review & publication, historian verification, user status/role management, complaints resolution, system audit logs. |
| **📜 Historian** | `historian@heritage360.et` | `Historian@123` | Author & submit cultural heritage records with citations, view review status and curator feedback, manage submissions. |
| **🏛️ Institution** | `institution@heritage360.et` | `Institution@123` | Institutional profile, expedited publishing privileges, official cultural archives. |
| **👤 Member** | `user@heritage360.et` | `User@123` | Bookmarks collection, educational quizzes & scoring, report content inaccuracies, submit oral history stories. |

*(Note: On the login screen, convenient 1-Click quick fill buttons are available to sign in immediately as any of the four demo personas!)*

---

## 🌟 Implemented Features Matrix (SRS 1.0)

| Feature Code | Description | Implementation Details |
| :--- | :--- | :--- |
| **FR-01** | Authentication & RBAC | JWT authentication, bcrypt password hashing, roles: `visitor`, `user`, `historian`, `institution`, `admin`. |
| **FR-02** | Multilingual Support | Full trilingual UI and content translation across English, Afaan Oromoo, and Amharic with missing translation indicators. |
| **FR-03** | Historical Places Management | Rock-Hewn Churches of Lalibela, Fasil Ghebbi Gondar Castles, Harar Jugol, Axum Obelisks, visiting info, conservation status. |
| **FR-04** | Cultures & Traditions | The Gadaa System of the Oromo, UNESCO intangible cultural heritage, democratic generational grades, customs. |
| **FR-05** | Food & Coffee Heritage | Sacred Buna Tetu ceremony (Abol, Tona, Bereka rounds), sourdough teff injera, regional culinary traditions. |
| **FR-06** | Music & Performing Arts | Traditional instruments (Krar, Masenqo, Kebero, Washint) with interactive audio players; Eskista and Dhichisa dances. |
| **FR-07** | Festivals & Celebrations | Irreecha thanksgiving festival, Meskel Demera bonfire, Timket epiphany, calendar information and significance. |
| **FR-08** | Stories & Oral History | Living oral history archive, narrator consent verification badge (BR-08), trilingual transcript reader. |
| **FR-09** | Traditional Arts & Crafts | Handloom Shemma weaving, pottery, silver filigree crosses, woodcarvings, production methods. |
| **FR-10** | Languages & Literature | Ancient Ge'ez script, Fidel syllabary, Afaan Oromoo Qubee, historical manuscripts and proverbial wisdom. |
| **FR-11** | Interactive Heritage Map | Leaflet map with custom pins for historical monuments across Ethiopia, category & region filters, popups. |
| **FR-12** | 360° Virtual Tours | High-definition panoramic 360° virtual tour viewer with drag-to-look, zoom, auto-rotation, hotspots, and full-screen mode. |
| **FR-13 & FR-14** | Content Review Workflow | Multi-stage review: Pending -> Under Review -> Approved / Rejected / Changes Requested. Enforces BR-05 (contributors cannot approve own submissions). |
| **FR-15** | Search & Discovery | Global search across English, Afaan Oromoo, and Amharic with region, category, and record type filters. |
| **FR-16** | Bookmarks & Collection | Registered user bookmarks with personal collection dashboard. |
| **FR-17** | Cultural Knowledge Quizzes | Educational quizzes with multiple-choice questions, difficulty levels, score calculation, and historical explanations. |
| **FR-18** | Reporting & Inaccuracies | Reporting modal for incorrect facts, copyright concerns, or broken media with administrative resolution workflow. |
| **FR-19** | Notifications | In-platform notification center for submissions, reviews, and status changes. |
| **FR-20 & FR-21** | Admin Analytics & Audit Logs | Metric counters for users, historians, records, and immutable system audit logs recording actors and timestamps. |

---

## 🗄️ Database & Environment Configuration

The backend is pre-configured in `server/.env`:
- `PORT=5000`
- `MONGODB_URI`: Pre-configured for MongoDB Atlas. The server also contains an automated fallback dataset so you can run, explore, test, and authenticate immediately even before connecting your own remote MongoDB Atlas cluster!
- To seed or re-seed your MongoDB Atlas database with rich authentic data, run:
  ```bash
  cd server
  npm run seed
  ```

