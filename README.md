# 🇮🇳 India AI Impact Summit 2026 - Attendance & Analytics Platform

A comprehensive full-stack web application for managing and analyzing attendance data for the **India AI Impact Summit 2026**, held at Bharat Mandapam, Pragati Maidan, New Delhi from **February 16-20, 2026**.

![Summit Theme](https://img.shields.io/badge/Theme-Sarvajana%20Hitaya%2C%20Sarvajana%20Sukhaya-blue)
![Tech Stack](https://img.shields.io/badge/Stack-React%20%2B%20Node.js%20%2B%20SQLite-green)
![Status](https://img.shields.io/badge/Status-Active-success)

## 🌟 Overview

This application provides real-time analytics, delegate management, and insights for one of the world's largest AI summits. Built with modern web technologies, it features:

- **Real Summit Data** from official India AI Impact Summit website
- **Interactive Dashboards** with advanced data visualization
- **AI-Powered Insights** and chatbot assistance
- **Full CRUD Operations** for delegate management
- **Dynamic Filtering** and search capabilities
- **Dark Mode Support** with beautiful UI/UX
- **Responsive Design** for all devices

## 🎯 Summit Information

### Three Sutras (Foundational Pillars)
1. **People** - AI for human progress with cultural respect and inclusion
2. **Planet** - Responsible AI for climate resilience and sustainability
3. **Progress** - AI as an engine for inclusive economic growth

### Seven Chakras (Working Groups)
1. Human Capital
2. Inclusion for Social Empowerment
3. Safe & Trusted AI
4. Resilience, Innovation & Efficiency
5. Science
6. Democratizing AI Resources
7. AI for Economic Growth & Social Good

### Global Impact Challenges
- **AI for ALL**: ₹2.50 Cr in prizes
- **AI by HER**: Women-led AI innovations
- **YUVAi**: Youth challenge (₹85 Lakhs in prizes)

## 🚀 Features

### 📊 Dashboard
- 8 Real-time KPI cards with animated counters
- 5 Interactive charts (Pie, Bar, Stacked, Line)
- Dynamic filtering across multiple dimensions
- AI-generated insights panel
- Sortable data table with 120+ delegates

### 📅 Summit Info Page
- Complete 5-day agenda with highlights
- Three Sutras visualization
- Seven Chakras detailed view
- Global Impact Challenges showcase
- Cultural events information

### 👥 Delegate Management
- Full CRUD operations (Create, Read, Update, Delete)
- Advanced search and filtering
- Bulk operations support
- Export to CSV/PDF
- Real-time statistics

### 📈 Analytics
- Country-wise distribution
- Category breakdowns
- Attendance trends
- Idea submissions by domain
- Domestic vs Foreign analysis

### 🤖 AI Features
- Floating chatbot assistant
- Natural language queries
- Predictive insights
- Trend analysis
- Automated reporting

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Framer Motion** - Animations
- **Lucide React** - Icons

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite** - Database
- **better-sqlite3** - Database driver
- **CORS** - Cross-origin support

## 📁 Project Structure

```
ai-summit-2026-attendance/
├── server/                   # Backend API
│   ├── index.js             # Express server
│   ├── db.js                # Database setup
│   ├── seed.json            # Initial data
│   └── routes/              # API endpoints
│       ├── delegates.js
│       ├── organizations.js
│       └── chat.js
│
├── src/                     # Frontend React app
│   ├── components/          # Reusable components
│   │   ├── charts/         # Chart components
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── FilterPanel.jsx
│   │   ├── SummitInfo.jsx
│   │   └── ...
│   ├── pages/              # Main pages
│   │   ├── DashboardPage.jsx
│   │   ├── SummitInfoPage.jsx
│   │   ├── DelegatesPage.jsx
│   │   └── ...
│   ├── data/               # Data files
│   │   ├── mockStats.js
│   │   ├── agendaData.js
│   │   └── ...
│   ├── store/              # State management
│   ├── services/           # API client
│   └── hooks/              # Custom hooks
│
└── package.json            # Dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/sudhher1s/AI-SUMMIT-2026-DELAGATES-SAMPLE-DATA-ANALYSIS.git
cd AI-SUMMIT-2026-DELAGATES-SAMPLE-DATA-ANALYSIS
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the backend server**
```bash
npm run server
```
Backend will run on `http://localhost:3001`

4. **Start the frontend development server** (in a new terminal)
```bash
npm run dev
```
Frontend will run on `http://localhost:5173`

5. **Open your browser**
Navigate to `http://localhost:5173`

## 📊 API Endpoints

### Delegates
- `GET /api/delegates` - Fetch all delegates
- `GET /api/delegates/:id` - Fetch single delegate
- `POST /api/delegates` - Create new delegate
- `PUT /api/delegates/:id` - Update delegate
- `DELETE /api/delegates/:id` - Delete delegate

### Organizations
- `GET /api/organizations` - Fetch all organizations
- `GET /api/organizations/:id` - Fetch organization details

### Statistics
- `GET /api/stats` - Get computed statistics

### Chat
- `POST /api/chat` - AI chatbot queries

## 🎨 UI Features

### Dark Mode
- Toggle between light and dark themes
- Persistent theme preference
- Smooth transitions

### Responsive Design
- Mobile-first approach
- Adaptive layouts
- Touch-friendly interactions

### Animations
- Page transitions with Framer Motion
- Animated counters for KPIs
- Hover effects and micro-interactions
- Chart animations

## 📈 Data Sources

### Real Data (from official website)
✅ Summit dates and venue
✅ Theme and tagline
✅ Three Sutras descriptions
✅ Seven Chakras details
✅ Global Impact Challenges
✅ 5-day agenda
✅ Prize amounts
✅ Key speakers

### Placeholder Data (for demonstration)
⚠️ Exact attendance numbers
⚠️ Delegate profiles (beyond key leaders)
⚠️ Country-wise distribution

## 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3001
NODE_ENV=development
DATABASE_PATH=./server/summit.db
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage
```

## 📦 Build for Production

```bash
# Build frontend
npm run build

# Preview production build
npm run preview
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Ministry of Electronics & IT, Government of India** - Summit organizers
- **IndiaAI Mission** - Official AI initiative
- **Official Summit Website**: https://impact.indiaai.gov.in/
- All open-source libraries and contributors

## 📞 Contact

For questions or support, please contact:
- **Email**: impact-summit@indiaai.gov.in
- **Website**: https://impact.indiaai.gov.in/

## 🌐 Official Links

- [Summit Website](https://impact.indiaai.gov.in/)
- [About Summit](https://impact.indiaai.gov.in/about-summit)
- [Agenda](https://impact.indiaai.gov.in/agenda)
- [Registration](https://impact.indiaai.gov.in/registration)
- [AI for ALL Challenge](https://impact.indiaai.gov.in/events/ai-for-all)
- [AI by HER Challenge](https://impact.indiaai.gov.in/events/ai-by-her)
- [YUVAi Challenge](https://impact.indiaai.gov.in/events/yuvai)

---

**Made with ❤️ for India AI Impact Summit 2026**

*Sarvajana Hitaya, Sarvajana Sukhaya* (Welfare for all, Happiness for all)
