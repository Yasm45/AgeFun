// main.js

const submitBtn = document.getElementById('submitQuiz');
const resultDiv = document.getElementById('quizResult');

submitBtn.onclick = function() {
    let score = 0;
    
    if (document.querySelector('input[name="q1"]:checked')?.value === 'correct') score++;
    if (document.querySelector('input[name="q2"]:checked')?.value === 'correct') score++;
    if (document.querySelector('input[name="q3"]:checked')?.value === 'correct') score++;
    if (document.querySelector('input[name="q4"]:checked')?.value === 'correct') score++;
    if (document.querySelector('input[name="q5"]:checked')?.value === 'correct') score++;

    if (score === 5) {
        resultDiv.innerHTML = '🎉 Поздравляем! Вы набрали 5/5 - отличные знания о праздниках! 🎉';
        resultDiv.className = 'quiz-result success';
    } else if (score >= 3) {
        resultDiv.innerHTML = `👍 Хороший результат! Вы набрали ${score}/5. Ещё немного и будет отлично! 👍`;
        resultDiv.className = 'quiz-result good';
    } else {
        resultDiv.innerHTML = `📚 Вы набрали ${score}/5. Не расстраивайтесь, узнайте больше о праздниках на нашем сайте! 📚`;
        resultDiv.className = 'quiz-result bad';
    }
    
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
};