import { STORAGE_KEY } from './constants.js';

export function getLocalDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

export function loadAppData() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
        return {
            history: [],
            lastCompleted: null
        };
    }
    return JSON.parse(raw);
}

export function saveAppData(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function addHistoryRecord(dateStr) {
    const data = loadAppData();
    if (!data.history.includes(dateStr)) {
        data.history.push(dateStr);
        data.lastCompleted = dateStr;
        saveAppData(data);
        return true;
    }
    return false;
}

export function calculateStreak(history) {
    if (!history || history.length === 0) return 0;

    const sorted = [...history].sort((a, b) => new Date(b) - new Date(a));
    let streak = 0;
    
    let currentCheck = new Date();
    currentCheck.setHours(0, 0, 0, 0);
    
    const todayStr = getLocalDateString(currentCheck);
    const yesterday = new Date(currentCheck);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = getLocalDateString(yesterday);

    // If latest record is neither today nor yesterday, streak is broken
    if (sorted[0] !== todayStr && sorted[0] !== yesterdayStr) {
        return 0;
    }

    // Start checking from the most recent record found
    if (sorted[0] === yesterdayStr && !history.includes(todayStr)) {
        currentCheck.setDate(currentCheck.getDate() - 1);
    }

    for (const dateStr of history.sort().reverse()) {
        const checkStr = getLocalDateString(currentCheck);
        if (dateStr === checkStr) {
            streak++;
            currentCheck.setDate(currentCheck.getDate() - 1);
        } else if (dateStr < checkStr) {
            break;
        }
    }

    return streak;
}
