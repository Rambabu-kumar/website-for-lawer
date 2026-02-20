document.addEventListener('DOMContentLoaded', () => {
    
    // Only fetch jobs if on the index page
    if (document.getElementById('job-list')) {
        fetch('/api/jobs')
            .then(res => res.json())
            .then(data => {
                const jobList = document.getElementById('job-list');
                const resultList = document.getElementById('result-list');
                const admitList = document.getElementById('admit-list');

                // Clear Loading text
                jobList.innerHTML = '';
                resultList.innerHTML = '';
                admitList.innerHTML = '';

                data.forEach(item => {
                    const li = document.createElement('li');
                    li.innerHTML = `<a href="${item.link}">${item.title} ${item.is_new ? '<span style="color:red; font-size:0.8em; font-weight:bold;">(New)</span>' : ''}</a>`;

                    if (item.type === 'job') jobList.appendChild(li);
                    else if (item.type === 'result') resultList.appendChild(li);
                    else if (item.type === 'admit_card') admitList.appendChild(li);
                });
            })
            .catch(err => console.error('Error loading jobs:', err));
    }
});

// Function to check result (for result.html)
function checkResult() {
    const examName = document.getElementById('exam_name').value;
    const rollNumber = document.getElementById('roll_number').value;
    const displayBox = document.getElementById('result-display');

    fetch('/api/result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ exam_name: examName, roll_number: rollNumber })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            displayBox.style.display = 'block';
            document.getElementById('res-name').textContent = data.data.candidate_name;
            document.getElementById('res-marks').textContent = data.data.marks;
            document.getElementById('res-status').textContent = data.data.status;
            
            // Color coding status
            const statusElem = document.getElementById('res-status');
            statusElem.style.color = data.data.status === 'Pass' ? 'green' : 'red';
        } else {
            alert(data.message);
            displayBox.style.display = 'none';
        }
    })
    .catch(err => alert('System Error'));
}