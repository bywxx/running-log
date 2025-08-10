document.addEventListener('DOMContentLoaded', () => {
    const runForm = document.getElementById('run-form');
    const runList = document.getElementById('run-list');
    const deleteAllBtn = document.getElementById('delete-all-btn');

    // 페이지 로드 시 저장된 기록 불러오기
    loadRuns();

    runForm.addEventListener('submit', (e) => {
        e.preventDefault(); // 폼 제출 시 페이지 새로고침 방지

        // 입력 값 가져오기
        const date = document.getElementById('date').value;
        const distance = parseFloat(document.getElementById('distance').value);
        const time = parseInt(document.getElementById('time').value);
        const notes = document.getElementById('notes').value;

        if (isNaN(distance) || isNaN(time) || distance <= 0 || time <= 0) {
            alert('유효한 거리와 시간을 입력해주세요.');
            return;
        }

        const run = {
            id: Date.now(), // 고유 ID 생성
            date,
            distance,
            time,
            notes
        };

        addRunToDOM(run);
        saveRun(run);

        runForm.reset(); // 폼 초기화
    });

    deleteAllBtn.addEventListener('click', () => {
        if (confirm('정말로 모든 기록을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
            localStorage.removeItem('runs');
            runList.innerHTML = ''; // 화면에서도 모든 기록 삭제
        }
    });

    function loadRuns() {
        const runs = getRunsFromStorage();
        runs.forEach(run => addRunToDOM(run));
    }

    function addRunToDOM(run) {
        const li = document.createElement('li');
        const pace = (run.time / run.distance).toFixed(2); // 페이스 계산 (분/km)

        li.setAttribute('data-id', run.id);
        li.innerHTML = `
            <div class="details">
                <strong>${run.date}</strong> - 
                거리: ${run.distance} km, 
                시간: ${run.time} 분, 
                페이스: ${pace} 분/km
                ${run.notes ? `<p class="notes">메모: ${run.notes}</p>` : ''}
            </div>
            <button class="delete-btn">삭제</button>
        `;

        // 삭제 버튼 이벤트 리스너 추가
        li.querySelector('.delete-btn').addEventListener('click', (e) => {
            const liToDelete = e.target.parentElement;
            const runId = liToDelete.getAttribute('data-id');
            removeRun(runId);
            liToDelete.remove();
        });

        runList.insertBefore(li, runList.firstChild); // 최신 기록을 맨 위에 추가
    }

    function saveRun(run) {
        const runs = getRunsFromStorage();
        runs.push(run);
        localStorage.setItem('runs', JSON.stringify(runs));
    }
    
    function removeRun(runId) {
        let runs = getRunsFromStorage();
        runs = runs.filter(run => run.id != runId);
        localStorage.setItem('runs', JSON.stringify(runs));
    }

    function getRunsFromStorage() {
        return localStorage.getItem('runs') ? JSON.parse(localStorage.getItem('runs')) : [];
    }
});