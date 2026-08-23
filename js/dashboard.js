import { COURSES } from './constants.js';
import { loadAppData, addHistoryRecord, calculateStreak, getLocalDateString } from './storage.js';
import { initPlayer, resetPlayer } from './player.js';
import { initCalendar } from './calendar.js';

let appData = loadAppData();
let currentCourse = COURSES.exercise;
let updateCalendarGrid;

// --- DOM Elements ---
const appScreen = document.getElementById('app-screen');
const courseBtns = document.querySelectorAll('#course-selector button');
const statusText = document.getElementById('status');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const streakText = document.getElementById('streak-text');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    courseBtns.forEach(btn => {
        btn.addEventListener('click', () => switchCourse(btn.dataset.course));
    });

    startApp();
});

function startApp() {
    refreshUI();
    updateCalendarGrid = initCalendar(appData.history);
    loadCourse(currentCourse);
}

function switchCourse(courseId) {
    if (currentCourse.id === courseId) return;
    
    currentCourse = COURSES[courseId];
    
    // UI Update for buttons
    courseBtns.forEach(btn => {
        if (btn.dataset.course === courseId) {
            btn.classList.add('bg-white', 'shadow-sm', 'text-emerald-500');
            btn.classList.remove('text-gray-500');
        } else {
            btn.classList.remove('bg-white', 'shadow-sm', 'text-emerald-500');
            btn.classList.add('text-gray-500');
        }
    });

    statusText.innerText = `${currentCourse.name} を開始します ✨`;
    resetPlayer();
    loadCourse(currentCourse);
}

function loadCourse(course) {
    initPlayer(course.videoIds, {
        onStateChange: (event) => {
            // Can add more feedback here based on YT state
        },
        onProgress: (current, total) => {
            const percent = (current / total) * 100;
            progressBar.style.width = `${percent}%`;
            progressText.innerText = `${current}/${total} 完了`;
        },
        onComplete: () => {
            handleCourseComplete();
        }
    });
}

function handleCourseComplete() {
    const today = getLocalDateString(new Date());
    const isNewRecord = addHistoryRecord(today);
    
    statusText.innerText = "すべて完了！お疲れ様でした 🌸";
    
    if (isNewRecord) {
        appData = loadAppData(); // reload data
        refreshUI();
        if (updateCalendarGrid) updateCalendarGrid();
        celebrate();
    }
}

function refreshUI() {
    const streak = calculateStreak(appData.history);
    streakText.innerText = `${streak}日連続達成中！`;
}

function celebrate() {
    // Basic celebration - could be enhanced with confetti
    document.body.style.transition = "background-color 0.5s ease";
    document.body.style.backgroundColor = "#e2f3f0";
    setTimeout(() => {
        document.body.style.backgroundColor = "#fcf8f7";
    }, 2000);
}
