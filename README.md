# 📊 Habit Tracker with Calendar Heatmap

A modern web-based habit tracking application with GitHub-style calendar heatmap visualization to help users build and maintain consistent daily habits.

## 📋 Project Description

The Habit Tracker with Calendar Heatmap is a web-based productivity application developed using HTML, CSS, and JavaScript. It allows users to track daily habits and visualize their consistency using a heatmap calendar. The system calculates streaks, tracks progress, and stores data locally using browser storage to ensure persistence.

## ✨ Features

### Core Features

#### 1️⃣ Habit Management
- ✅ Add new habits with custom names
- ✅ Delete existing habits
- ✅ Switch between multiple habits
- ✅ Visual active habit indicator

#### 2️⃣ Calendar Heatmap
- ✅ Full year view (365/366 days)
- ✅ GitHub-style contribution graph
- ✅ Color intensity based on streak length:
  - ⚪ Level 0: No activity
  - 🟢 Level 1: 1-6 days streak (light green)
  - 🟢 Level 2: 7-13 days streak (medium green)
  - 🟢 Level 3: 14-29 days streak (dark green)
  - 🟢 Level 4: 30+ days streak (darkest green)

#### 3️⃣ Daily Tracking
- ✅ Click any date to mark as completed
- ✅ Toggle completion on/off
- ✅ Today's date highlighted
- ✅ Hover tooltips with date info

#### 4️⃣ Statistics Dashboard
- ✅ Current streak counter
- ✅ Longest streak record
- ✅ Total completed days
- ✅ Progress bar with percentage
- ✅ Real-time updates

#### 5️⃣ Data Persistence
- ✅ LocalStorage integration
- ✅ Auto-save on every change
- ✅ Data persists across sessions

### Advanced Features

- 🌓 **Dark/Light Theme Toggle**
- 📅 **Year Navigation** (Previous/Next)
- 💬 **Motivational Messages**
- 📊 **Progress Percentage Bar**
- 📱 **Fully Responsive Design**
- 🎨 **Smooth Animations & Transitions**

## 🛠️ Technologies Used

- **HTML5** - Structure and semantic markup
- **CSS3** - Styling, Grid Layout, Animations
- **JavaScript (ES6)** - Logic, DOM manipulation, LocalStorage
- **Google Fonts** - Inter font family

## 📁 Project Structure

```
habit-tracker/
│
├── index.html      # Main HTML structure
├── style.css       # Styling and heatmap colors
├── script.js       # Calendar logic and data management
└── README.md       # Project documentation
```

## 🚀 How to Use

### Getting Started
1. Open `index.html` in your web browser
2. Add your first habit using the input field
3. Click on calendar dates to mark them as completed
4. Watch your streak grow!

### Adding Habits
1. Type habit name in the input field (e.g., "Exercise", "Read", "Meditate")
2. Click the **+** button or press **Enter**
3. Your habit appears in the sidebar

### Tracking Progress
1. Select a habit from the sidebar
2. Click on any date in the calendar to mark it complete
3. Click again to unmark
4. Watch the heatmap colors change based on your streak

### Viewing Statistics
- **Current Streak**: Consecutive days from today backwards
- **Longest Streak**: Your best streak ever
- **Total Days**: Total number of completed days
- **Progress Bar**: Percentage of year completed

### Year Navigation
- Use **◀** and **▶** buttons to view previous/next years
- Track your long-term progress

### Theme Toggle
- Click the 🌙/☀️ button to switch between dark and light themes
- Theme preference is saved automatically

## 🎨 Heatmap Color Levels

```css
Level 0: #ebedf0 (Light) / #161b22 (Dark) - No activity
Level 1: #9be9a8 (Light) / #0e4429 (Dark) - 1-6 days
Level 2: #40c463 (Light) / #006d32 (Dark) - 7-13 days
Level 3: #30a14e (Light) / #26a641 (Dark) - 14-29 days
Level 4: #216e39 (Light) / #39d353 (Dark) - 30+ days
```

## 🔄 Application Flow

1. User adds a habit → Saved to localStorage
2. User selects habit → Calendar displays for current year
3. User clicks a date → Marks as completed
4. Heatmap updates → Color changes based on streak
5. Statistics update → Streaks and totals recalculated
6. Data persists → Available on next visit

## 💡 Key Features Explained

### Streak Calculation
- **Current Streak**: Counts consecutive completed days from today backwards
- **Longest Streak**: Finds the longest consecutive sequence in all history
- Automatically updates when you mark/unmark dates

### Heatmap Intelligence
- Color intensity increases with longer streaks
- Visual feedback encourages consistency
- Similar to GitHub contribution graph

### Data Persistence
- All habits and completion data stored in browser's localStorage
- Survives page refreshes and browser restarts
- No server or database required

### Responsive Design
- Adapts to desktop, tablet, and mobile screens
- Calendar grid adjusts cell size automatically
- Sidebar stacks on smaller screens

## 📱 Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 🎓 Learning Outcomes

This project demonstrates:
- **DOM Manipulation** - Dynamic calendar generation
- **Date Handling** - Working with JavaScript Date objects
- **LocalStorage API** - Client-side data persistence
- **CSS Grid** - Complex layout management
- **State Management** - Tracking multiple habits and dates
- **Algorithm Design** - Streak calculation logic
- **Responsive Design** - Mobile-first approach
- **Theme Implementation** - CSS variables and dark mode

## 🚀 Future Enhancements

- [ ] Export data as JSON/CSV
- [ ] Import habits from file
- [ ] Monthly view option
- [ ] Habit categories/tags
- [ ] Reminder notifications
- [ ] Multiple completions per day
- [ ] Habit notes/journal
- [ ] Social sharing
- [ ] Analytics dashboard
- [ ] Goal setting

## 💻 Code Highlights

### Calendar Generation
```javascript
// Generates 365/366 day grid dynamically
// Aligns with correct day of week
// Handles leap years automatically
```

### Streak Algorithm
```javascript
// Calculates consecutive completed days
// Finds longest streak in history
// Updates in real-time
```

### Heatmap Coloring
```javascript
// Dynamic color levels based on streak length
// Visual feedback for consistency
// Smooth transitions
```

## 📝 Mini Project Description (For Viva)

The Habit Tracker with Calendar Heatmap is a web-based productivity application developed using HTML, CSS, and JavaScript. It allows users to track daily habits and visualize their consistency using a heatmap calendar similar to GitHub's contribution graph. The system calculates current and longest streaks, tracks total progress, and stores all data locally using browser storage to ensure persistence across sessions. The application features a responsive design, dark/light theme toggle, and motivational messages to encourage consistent habit building.

## 👨💻 Author

Created as part of 25 Mini Projects series

## 📄 License

Free to use for educational purposes

---

**Start building better habits today! 📊🔥**
