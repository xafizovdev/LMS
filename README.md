# 🚀 Najot LMS — Zero to Hired

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.0-ff69b4?style=for-the-badge)

**Zamonaviy LMS platformasi: O'rganing, rivojlaning va ishga tayyor bo'ling — avtomatik ravishda.**

[Live Demo](#) • [Demo Video](#) • [Documentation](#features)

</div>

---

## 📖 Muammo

Talabalar IT kurslarini tugatganlarida ikkita katta muammoga duch kelishadi:
1. **Motivatsiya yo'qoladi** — Progress aniq ko'rinmaydi
2. **Ishga kirish qiyin** — CV tayyorlash va portfolio ko'rsatish murakkab

## 💡 Yechim: Najot LMS

**Hybrid Strategy:** Option 1 (LMS) + Option 2 (Career Path) = Winning Solution

Najot LMS — bu shunchaki o'quv platformasi emas, balki **karera platformasi**. Har bir darsni tugatganingizda, sizning professional CV'ingiz avtomatik ravishda yangilanadi va ishga murojaat qilish uchun tayyor bo'ladi.

---

## ✨ Features

### ✅ Core LMS Features
- 🏠 **Premium Landing Page** — Glassmorphism dizayn va animatsiyalar
- 📊 **Interactive Dashboard** — Real-time progress tracking va statistika
- 🔐 **Authentication** — Glassmorphism login form va Google OAuth
- 📚 **Lesson Viewer** — Video player, course sidebar, navigation
- ✅ **Progress Tracking** — Har bir dars va kurs uchun progress

### ✅ Gamification
- 🔥 **Streak Counter** — Kunlik o'rganish seriyasi (localStorage)
- 🏆 **Achievements System** — Badge'lar va yutuqlar
- 🎯 **Daily Goals** — Kunlik maqsadlar tracker
- 🎉 **Confetti Celebrations** — Dars tugatganda 500 ta confetti!

### ✅ Dark Mode & Design
- 🌙 **Full Dark Mode Support** — next-themes bilan
- ✨ **Glassmorphism UI** — Backdrop blur va neon effects
- 🎨 **Najot Ta'lim Branding** — Brand colors: #22C55E (Green), #F59E0B (Yellow)
- 🎬 **Smooth Animations** — Framer Motion bilan premium UX

### 🏆 THE KILLER FEATURE: Auto-Resume Generator

**Nima uchun "Killer"?**

Najot Ta'limga kelganlarning asosiy maqsadi — **ISH TOPISH**. Bu feature shunchaki dars emas, balki tayyor **kelajak** beradi.

**Qanday ishlaydi:**
1. ✅ Siz **TypeScript kursini** tugatdingiz
2. 🤖 Tizim avtomatik ravishda sizning CV'ingizga qo'shadi:
   - Skills: `TypeScript`, `Type Safety`, `Generics`, `Advanced Types`
   - Completed Courses: `TypeScript Mastery — Najot Ta'lim • December 2024`
3. 📄 Bir klik bilan professional PDF yuklab oling
4. 💼 Ishga murojaat qilishga tayyor!

**Technical Magic:**
```typescript
// Auto-extract skills from completed courses
export function getCompletedSkills(): string[] {
  const completedCourseIds = mockUser.enrolledCourses.filter(
    (courseId) => getCourseProgress(courseId) === 100
  );
  
  const skills: string[] = [];
  completedCourseIds.forEach((courseId) => {
    const course = getCourseById(courseId);
    if (course) skills.push(...course.skills);
  });
  
  return [...new Set(skills)]; // Remove duplicates
}

// Generate PDF with jsPDF
downloadResumePDF(resumeData); // → abbos-rahimov-resume.pdf
```

### 🗺️ Career Journey (Hybrid Option 2)

**"My Journey" — Beginner to Senior Developer Roadmap**

- 📈 **Timeline Visualization** — 4 career levels with progress tracking
- 🎯 **Level Requirements** — Clear checklist for each level
- 📊 **Job Market Insights** — Salary data, open positions
- 🔒 **Locked/Unlocked States** — Motivates to complete more courses

**Levels:**
- 🌟 Beginner (0% required)
- 🎯 Junior Developer (40% required) ← Current
- 🚀 Middle Developer (70% required)
- 🏆 Senior Developer (90% required)

---

## 🛠️ Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript 5.0
- **Styling:** Tailwind CSS 3.4
- **Components:** shadcn/ui approach
- **Animations:** Framer Motion 11.0
- **Icons:** Lucide React
- **Dark Mode:** next-themes

### Backend (MVP)
- **Data Layer:** Mock data (TypeScript interfaces)
- **State:** localStorage (Streak counter)
- **Future:** Supabase/Firebase ready

### PDF Generation
- **Library:** jsPDF 2.5.1
- **Features:** Auto-layout, branding, multi-page support

### Other
- **Class Utils:** clsx + tailwind-merge
- **Confetti:** react-confetti
- **Fonts:** Inter (Google Fonts)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/najot-lms.git
cd najot-lms

# Install dependencies
npm install

# Run development server
npm run dev

# Open browser
http://localhost:3000
```

### Build for Production

```bash
npm run build
npm run start
```

---

## 📸 Screenshots

### Landing Page
![Landing Page](./screenshots/landing.png)
*Premium landing page with animated background and feature cards*

### Dashboard
![Dashboard](./screenshots/dashboard.png)
*Interactive dashboard with progress tracking, streak counter, and daily goals*

### Auto-Resume Generator
![Resume Generator](./screenshots/resume.png)
*Live preview and one-click PDF download with auto-extracted skills*

### Career Journey
![Career Journey](./screenshots/journey.png)
*Visual roadmap from Beginner to Senior Developer*

### Lesson Viewer
![Lesson Viewer](./screenshots/lesson.png)
*Focused learning environment with video player and course sidebar*

---

## 🎯 Key Features Demo

### 1. Complete a Lesson
```
Visit: /lesson/lesson-1-17
Click: "Darsni Tugatdim"
Result: 🎊 500 confetti pieces + Progress updated
```

### 2. Generate Resume
```
Visit: /resume
View: Live HTML preview with auto-extracted skills
Click: "PDF formatda yuklash"
Result: 📄 Professional resume downloads (abbos-rahimov-resume.pdf)
```

### 3. Track Career Progress
```
Visit: /journey
See: Current level (Junior Developer - 60.5%)
View: Roadmap to Senior with requirements
```

---

## 📁 Project Structure

```
najot-lms/
├── app/
│   ├── page.tsx              # Landing page
│   ├── layout.tsx            # Root layout with theme
│   ├── globals.css           # Global styles + utilities
│   ├── dashboard/
│   │   └── page.tsx          # Main dashboard
│   ├── login/
│   │   └── page.tsx          # Authentication
│   ├── lesson/[id]/
│   │   └── page.tsx          # Lesson viewer
│   ├── resume/
│   │   └── page.tsx          # Resume generator ⭐
│   └── journey/
│       └── page.tsx          # Career roadmap ⭐
├── components/
│   ├── Navbar.tsx            # Navigation with dark mode
│   ├── CourseCard.tsx        # Course display
│   ├── StreakCounter.tsx     # Gamification
│   ├── DailyGoal.tsx         # Daily tracker
│   └── ThemeProvider.tsx     # Dark mode provider
├── lib/
│   ├── mockData.ts           # 40+ lessons, 6 courses
│   ├── resumeGenerator.ts    # PDF logic ⭐
│   └── utils.ts              # Helper functions
└── tailwind.config.ts        # Custom theme
```

---

## 🎨 Design System

### Colors (Najot Ta'lim Brand)
```css
--najot-green: #22C55E    /* Primary */
--najot-yellow: #F59E0B   /* Accent */
--dark-bg: #0F172A        /* Deep Gunmetal */
--dark-surface: #1E293B   /* Slate 800 */
```

### Custom Utilities
- `.glass` — Glassmorphism effect
- `.btn-primary` — Green button with neon glow
- `.shadow-neon-green` — Green glow effect
- `.text-gradient` — Gradient text

---

## 🏆 Why This Wins the Hackathon

### 1. Solves Real Problem
Graduates need jobs. We give them **ready-to-use CVs** that update automatically.

### 2. Hybrid Innovation
Combined **Option 1 (LMS)** + **Option 2 (Career Path)** = Superior solution

### 3. Technical Excellence
- ✅ Type-safe TypeScript
- ✅ Modern architecture (Next.js 14 App Router)
- ✅ Reusable components
- ✅ Clean code (3000+ lines)

### 4. Premium Design
Not a basic MVP — looks like a **real SaaS product**

### 5. User Engagement
Gamification + Career Path = Motivated users returning daily

---

## 📊 Metrics

- **Total Code:** 3000+ lines of TypeScript/TSX
- **Components:** 15+ reusable components
- **Pages:** 6 major pages
- **Lessons:** 40+ mock lessons with progress tracking
- **Courses:** 6 courses with real structure
- **Animations:** 20+ Framer Motion animations

---

## 🚧 Future Enhancements

- [ ] Supabase integration (real backend)
- [ ] AI Study Buddy (ChatGPT integration)
- [ ] Video conferencing (mentor sessions)
- [ ] Mobile app (React Native)
- [ ] Certificate generation
- [ ] Social features (forums, peer review)

---

## 👥 Team

**Hackathon Team Name:** [Your Team Name]

Built with ❤️ for Najot Ta'lim Case Competition — EdTech & IT Edition

---

## 📄 License

MIT License - feel free to use for Najot Ta'lim

---

## 🙏 Acknowledgments

- Najot Ta'lim for organizing the Hackathon
- Next.js team for the amazing framework
- Tailwind CSS for rapid styling
- Framer Motion for smooth animations

---

<div align="center">

**⭐ Star this repo if you believe in the future of EdTech! ⭐**

Made with 💚 by [Your Team]

</div>
