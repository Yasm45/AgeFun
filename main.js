
const btn = document.getElementById('favoriteBtn');
let fav = localStorage.getItem('mafia') === '1';

if (fav) {
    btn.classList.add('active');
}

btn.onclick = () => {
    fav = !fav;
    localStorage.setItem('mafia', fav ? '1' : '0');
    btn.classList.toggle('active', fav);
    
    if (fav) {
        alert('Игра добавлена в избранное');
    } else {
        alert('Игра удалена из избранного');
    }
};

