// State Management
let habits = [];
let currentHabitId = null;
let currentYear = new Date().getFullYear();

// DOM Elements
const habitInput = document.getElementById('habitInput');
const addHabitBtn = document.getElementById('addHabitBtn');
const habitsList = document.getElementById('habitsList');
const calendarContainer = document.getElementById('calendarContainer');
const currentHabitName = document.getElementById('currentHabitName');
const currentStreak = document.getElementById('currentStreak');
const longestStreak = document.getElementById('longestStreak');
const totalDays = document.getElementById('totalDays');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const currentYearDisplay = document.getElementById('currentYear');
const prevYearBtn = document.getElementById('prevYear');
const nextYearBtn = document.getElementById('nextYear');
const themeToggle = document.getElementById('themeToggle');
const motivationalMessage = document.getElementById('motivationalMessage');

// Motivational Messages
const messages = [
    "🎯 Keep going! You're building great habits!",
    "🔥 Amazing streak! Don't break the chain!",
    "💪 Consistency is key to success!",
    "⭐ You're doing fantastic!",
    "🚀 Every day counts! Keep it up!",
    "🌟 Small steps lead to big changes!",
    "✨ You're on fire! Keep the momentum!"
];

// Initialize
init();

function init() {
    loadData();
    renderHabits();
    renderCalendar();
    setupEventListeners();
    currentYearDisplay.textContent = currentYear;
}

// Event Listeners
function setupEventListeners() {
    addHabitBtn.addEventListener('click', addHabit);
    habitInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addHabit();
    });
    prevYearBtn.addEventListener('click', () => changeYear(-1));
    nextYearBtn.addEventListener('click', () => changeYear(1));
    themeToggle.addEventListener('click', toggleTheme);
}

// Habit Management
function addHabit() {
    const habitName = habitInput.value.trim();
    if (!habitName) return;

    const habit = {
        id: Date.now(),
        name: habitName,
        completedDates: {}
    };

    habits.push(habit);
    habitInput.value = '';
    saveData();
    renderHabits();

    if (!currentHabitId) {
        selectHabit(habit.id);
    }
}

function deleteHabit(id) {
    habits = habits.filter(h => h.id !== id);
    if (currentHabitId === id) {
        currentHabitId = habits.length > 0 ? habits[0].id : null;
    }
    saveData();
    renderHabits();
    renderCalendar();
    updateStats();
}

function selectHabit(id) {
    currentHabitId = id;
    const habit = habits.find(h => h.id === id);
    currentHabitName.textContent = habit ? habit.name : 'Select a habit';
    renderHabits();
    renderCalendar();
    updateStats();
}

function renderHabits() {
    habitsList.innerHTML = '';
    habits.forEach(habit => {
        const habitItem = document.createElement('div');
        habitItem.className = `habit-item ${habit.id === currentHabitId ? 'active' : ''}`;
        habitItem.innerHTML = `
            <span class="habit-name">${habit.name}</span>
            <button class="delete-btn" onclick="deleteHabit(${habit.id})">×</button>
        `;
        habitItem.addEventListener('click', (e) => {
            if (!e.target.classList.contains('delete-btn')) {
                selectHabit(habit.id);
            }
        });
        habitsList.appendChild(habitItem);
    });
}

// Calendar Generation
function renderCalendar() {
    calendarContainer.innerHTML = '';
    
    if (!currentHabitId) {
        calendarContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">Add a habit to start tracking</p>';
        return;
    }

    const habit = habits.find(h => h.id === currentHabitId);
    const startDate = new Date(currentYear, 0, 1);
    const endDate = new Date(currentYear, 11, 31);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let currentDate = new Date(startDate);
    
    // Add empty cells for alignment
    const startDay = startDate.getDay();
    for (let i = 0; i < startDay; i++) {
        const emptyCell = document.createElement('div');
        calendarContainer.appendChild(emptyCell);
    }

    while (currentDate <= endDate) {
        const dateStr = formatDate(currentDate);
        const dayCell = document.createElement('div');
        dayCell.className = 'day-cell';
        
        const level = getCompletionLevel(habit, dateStr);
        dayCell.classList.add(`level-${level}`);
        
        if (isSameDay(currentDate, today)) {
            dayCell.classList.add('today');
        }

        dayCell.title = `${dateStr} - ${level > 0 ? 'Completed' : 'Not completed'}`;
        dayCell.addEventListener('click', () => toggleCompletion(dateStr));
        
        calendarContainer.appendChild(dayCell);
        currentDate.setDate(currentDate.getDate() + 1);
    }
}

function toggleCompletion(dateStr) {
    if (!currentHabitId) return;

    const habit = habits.find(h => h.id === currentHabitId);
    if (habit.completedDates[dateStr]) {
        delete habit.completedDates[dateStr];
    } else {
        habit.completedDates[dateStr] = true;
    }

    saveData();
    renderCalendar();
    updateStats();
    showMotivationalMessage();
}

function getCompletionLevel(habit, dateStr) {
    if (!habit.completedDates[dateStr]) return 0;
    
    // Calculate level based on streak
    const streak = calculateStreakForDate(habit, dateStr);
    if (streak >= 30) return 4;
    if (streak >= 14) return 3;
    if (streak >= 7) return 2;
    return 1;
}

// Statistics
function updateStats() {
    if (!currentHabitId) {
        currentStreak.textContent = '0 days';
        longestStreak.textContent = '0 days';
        totalDays.textContent = '0 days';
        progressFill.style.width = '0%';
        progressText.textContent = '0% Complete';
        return;
    }

    const habit = habits.find(h => h.id === currentHabitId);
    const dates = Object.keys(habit.completedDates).sort();
    
    const current = calculateCurrentStreak(habit);
    const longest = calculateLongestStreak(habit);
    const total = dates.length;
    
    currentStreak.textContent = `${current} days`;
    longestStreak.textContent = `${longest} days`;
    totalDays.textContent = `${total} days`;
    
    const daysInYear = isLeapYear(currentYear) ? 366 : 365;
    const percentage = Math.round((total / daysInYear) * 100);
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${percentage}% Complete`;
}

function calculateCurrentStreak(habit) {
    const today = new Date();
    let streak = 0;
    let currentDate = new Date(today);

    while (true) {
        const dateStr = formatDate(currentDate);
        if (habit.completedDates[dateStr]) {
            streak++;
            currentDate.setDate(currentDate.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
}

function calculateLongestStreak(habit) {
    const dates = Object.keys(habit.completedDates).sort();
    if (dates.length === 0) return 0;

    let longest = 1;
    let current = 1;

    for (let i = 1; i < dates.length; i++) {
        const prevDate = new Date(dates[i - 1]);
        const currDate = new Date(dates[i]);
        const diffDays = Math.floor((currDate - prevDate) / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            current++;
            longest = Math.max(longest, current);
        } else {
            current = 1;
        }
    }

    return longest;
}

function calculateStreakForDate(habit, targetDate) {
    let streak = 0;
    let currentDate = new Date(targetDate);

    while (true) {
        const dateStr = formatDate(currentDate);
        if (habit.completedDates[dateStr]) {
            streak++;
            currentDate.setDate(currentDate.getDate() - 1);
        } else {
            break;
        }
    }

    return streak;
}

// Year Navigation
function changeYear(delta) {
    currentYear += delta;
    currentYearDisplay.textContent = currentYear;
    renderCalendar();
    updateStats();
}

// Theme Toggle
function toggleTheme() {
    document.body.classList.toggle('dark-theme');
    themeToggle.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
    localStorage.setItem('theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
}

// Motivational Messages
function showMotivationalMessage() {
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    motivationalMessage.textContent = randomMessage;
}

// Local Storage
function saveData() {
    localStorage.setItem('habits', JSON.stringify(habits));
    localStorage.setItem('currentHabitId', currentHabitId);
}

function loadData() {
    const savedHabits = localStorage.getItem('habits');
    const savedHabitId = localStorage.getItem('currentHabitId');
    const savedTheme = localStorage.getItem('theme');

    if (savedHabits) {
        habits = JSON.parse(savedHabits);
    }

    if (savedHabitId) {
        currentHabitId = parseInt(savedHabitId);
    }

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
        themeToggle.textContent = '☀️';
    }
}

// Utility Functions
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function isSameDay(date1, date2) {
    return date1.getFullYear() === date2.getFullYear() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getDate() === date2.getDate();
}

function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}
