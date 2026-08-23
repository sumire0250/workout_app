export function initCalendar(history, onMonthChange) {
    let currentMonth = new Date();
    
    function render() {
        const grid = document.getElementById('calendar-grid');
        const title = document.getElementById('calendar-title');
        grid.innerHTML = '';
        
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();
        title.innerText = `${year}年 ${month + 1}月`;
        
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        
        const now = new Date();
        const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
        
        // Fill empty blocks before the first day
        for (let i = 0; i < firstDay; i++) {
            grid.appendChild(document.createElement('div'));
        }
        
        for (let day = 1; day <= daysInMonth; day++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const cell = document.createElement('div');
            
            cell.className = "aspect-square flex items-center justify-center rounded-2xl text-sm font-bold transition-all duration-300";
            cell.innerText = day;
            
            if (history.includes(dateStr)) {
                cell.classList.add("bg-emerald-100", "text-emerald-600", "ring-2", "ring-emerald-200");
                cell.innerHTML = `${day}<span class="absolute text-[10px] mt-6">🐾</span>`;
                cell.style.position = 'relative';
            } else {
                cell.classList.add("bg-gray-50", "text-gray-400");
            }
            
            if (dateStr === todayStr) {
                cell.classList.add("ring-4", "ring-emerald-400", "ring-offset-2");
            }
            
            grid.appendChild(cell);
        }
    }

    document.getElementById('prev-month').onclick = () => {
        currentMonth.setMonth(currentMonth.getMonth() - 1);
        render();
    };
    
    document.getElementById('next-month').onclick = () => {
        currentMonth.setMonth(currentMonth.getMonth() + 1);
        render();
    };

    render();
    return render; // Return render function to allow external updates
}
