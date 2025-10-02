let movies = [], filtered = [];

fetch('movies.json').then(r => r.json()).then(data => {
    movies = filtered = data;
    render();
    updateGenres();
});

document.getElementById('form').onsubmit = e => {
    e.preventDefault();
    movies.push({
        title: document.getElementById('title').value,
        director: document.getElementById('director').value,
        genre: document.getElementById('genre').value,
        year: +document.getElementById('year').value
    });
    document.getElementById('form').reset();
    filter();
    updateGenres();
};

document.getElementById('genreFilter').onchange = filter;
document.getElementById('sortFilter').onchange = () => {
    const sort = document.getElementById('sortFilter').value;
    if (sort === 'asc') filtered.sort((a,b) => a.year - b.year);
    if (sort === 'desc') filtered.sort((a,b) => b.year - a.year);
    render();
};

function filter() {
    const genre = document.getElementById('genreFilter').value;
    filtered = genre ? movies.filter(m => m.genre === genre) : [...movies];
    document.getElementById('sortFilter').onchange();
}

function clearFilters() {
    document.getElementById('genreFilter').value = '';
    document.getElementById('sortFilter').value = '';
    filtered = [...movies];
    render();
}

function updateGenres() {
    const select = document.getElementById('genreFilter');
    const genres = [...new Set(movies.map(m => m.genre))];
    select.innerHTML = '<option value="">Всі жанри</option>';
    genres.forEach(g => select.innerHTML += `<option value="${g}">${g}</option>`);
}

function render() {
    document.getElementById('movies').innerHTML = filtered.map(m =>
        `<div class="movie">
            <h3>${m.title}</h3>
            <p>Режисер: ${m.director}</p>
            <p>Жанр: ${m.genre} | Рік: ${m.year}</p>
        </div>`
    ).join('');
}