document.getElementById('exam-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const examDate = document.getElementById('exam-date').value;
    const examTime = document.getElementById('exam-time').value;
    
    if (!examDate || !examTime) {
        alert('Please enter both date and time.');
        return;
    }
    
    const examDateTime = new Date(`${examDate}T${examTime}`);
    const now = new Date();
    
    if (examDateTime <= now) {
        alert('Exam time must be in the future.');
        return;
    }
    
    document.getElementById('countdown').classList.remove('hidden');
    startCountdown(examDateTime);
});

function startCountdown(examDateTime) {
    const countdownInterval = setInterval(() => {
        const now = new Date();
        const timeRemaining = examDateTime - now;
        
        if (timeRemaining <= 0) {
            clearInterval(countdownInterval);
            document.getElementById('message').textContent = 'Exam time has arrived!';
            document.getElementById('timer').style.display = 'none';
            return;
        }
        
        const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days;
        document.getElementById('hours').textContent = hours;
        document.getElementById('minutes').textContent = minutes;
        document.getElementById('seconds').textContent = seconds;
        
        document.getElementById('message').textContent = '';
    }, 1000);
}