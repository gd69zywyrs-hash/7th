// Function to handle game checking logic
function checkAnswer() {
    const input = document.getElementById('dateInput').value.trim();
    const overlay = document.getElementById('quizOverlay');
    const card = document.getElementById('card');
    const errorMsg = document.getElementById('errorMsg');
    const hint = document.getElementById('hint');
    const quizBox = document.querySelector('.quiz-box');

    // Expected target date condition 
    if (input === "06.01.26") {
        // Success: Remove quiz, unlock layout wrapper
        overlay.style.opacity = '0';
        overlay.style.visibility = 'hidden';
        card.classList.remove('disabled');
        hint.style.opacity = '1';
    } else {
        // Fail: Trigger error message and shake visual effect
        errorMsg.style.display = 'block';
        quizBox.classList.add('shake');
        
        // Remove shake class after animation runs so it can reload if typed wrong again
        setTimeout(() => {
            quizBox.classList.remove('shake');
        }, 400);
    }
}

// Function to control card folding
function toggleCard() {
    const card = document.getElementById('card');
    const hint = document.getElementById('hint');
    
    // Ignore trigger calls if quiz hasn't been completed yet
    if (card.classList.contains('disabled')) return;

    card.classList.toggle('open');
    
    if (card.classList.contains('open')) {
        hint.style.opacity = '0';
    } else {
        hint.style.opacity = '1';
    }
}
