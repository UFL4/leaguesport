// Инициализация
let currentUser = 'guest'; // По умолчанию гость

const guestBtn = document.getElementById('guestBtn');
const adminBtn = document.getElementById('adminBtn');

// Вход гостя
guestBtn.addEventListener('click', () => {
    currentUser = 'guest';
    setupTablePermissions();
    alert('Вы вошли как гость');
});

// Вход админа с паролем
adminBtn.addEventListener('click', () => {
    let password = prompt("Введите пароль администратора:");
    if(password === "ufl123") {
        currentUser = 'admin';
        setupTablePermissions();
        alert('Вы вошли как админ');
    } else {
        alert('Неверный пароль! Вы вошли как гость');
        currentUser = 'guest';
        setupTablePermissions();
    }
});

function showSlide(slideId) {
    const slides = document.querySelectorAll('.slide');
    slides.forEach(s => s.classList.remove('active'));
    document.getElementById(slideId).classList.add('active');
}

// Настройка прав на редактирование
function setupTablePermissions() {
    const table = document.getElementById('leagueTable');
    const players = document.getElementById('playersTable');
    const history = document.getElementById('historyContent');

    if(currentUser === 'admin') {
        // Таблица редактируемая
        for(let i=1; i<table.rows.length; i++){
            table.rows[i].cells[1].contentEditable = true; // название команды
            for(let j=2;j<9;j++){
                table.rows[i].cells[j].contentEditable = true; // W,D,L,ЗМ,ПМ,РМ,ОЧ
            }
        }
        for(let i=1; i<players.rows.length; i++){
            for(let j=0;j<5;j++){
                players.rows[i].cells[j].contentEditable = true;
            }
        }
        history.contentEditable = true;
    } else {
        // Гость не может редактировать
        for(let i=1; i<table.rows.length; i++){
            table.rows[i].cells[1].contentEditable = false;
            for(let j=2;j<9;j++){
                table.rows[i].cells[j].contentEditable = false;
            }
        }
        for(let i=1; i<players.rows.length; i++){
            for(let j=0;j<5;j++){
                players.rows[i].cells[j].contentEditable = false;
            }
        }
        history.contentEditable = false;
    }
}

// Подсветка топ-3 команд и игроков с сиянием
function highlightTop5() {
    const table = document.getElementById('leagueTable');
    const players = document.getElementById('playersTable');

    // Таблица команд
    let scores = [];
    for(let i=1;i<table.rows.length;i++){
        let points = parseInt(table.rows[i].cells[8].innerText) || 0;
        scores.push({row:table.rows[i], points});
    }
    scores.sort((a,b)=>b.points - a.points);
    for(let i=0;i<scores.length;i++){
        scores[i].row.cells[0].innerText = i+1; // Место

        // Очистка классов
        scores[i].row.classList.remove('top1','top2','top3','top5');

        // Подсветка топ-3 и топ-5
        if(i===0) scores[i].row.classList.add('top1');
        else if(i===1) scores[i].row.classList.add('top2');
        else if(i===2) scores[i].row.classList.add('top3');
        else if(i<5) scores[i].row.classList.add('top5');
    }

    // Игроки
    let playerStats = [];
    for(let i=1;i<players.rows.length;i++){
        let goals = parseInt(players.rows[i].cells[2].innerText)||0;
        let assists = parseInt(players.rows[i].cells[3].innerText)||0;
        let total = goals+assists;
        playerStats.push({row:players.rows[i], total});
    }
    playerStats.sort((a,b)=>b.total - a.total);
    for(let i=0;i<playerStats.length;i++){
        playerStats[i].row.classList.remove('top1','top2','top3','top5');

        if(i===0) playerStats[i].row.classList.add('top1');
        else if(i===1) playerStats[i].row.classList.add('top2');
        else if(i===2) playerStats[i].row.classList.add('top3');
        else if(i<5) playerStats[i].row.classList.add('top5');
    }
}

// Обновление подсветки каждые 2 секунды
setInterval(highlightTop5,2000);

// список команд (сохраняется)
let teams = JSON.parse(localStorage.getItem('teams')) || [
  { name: "TEAM 1", points: 0 },
  { name: "TEAM 2", points: 0 },
  { name: "TEAM 3", points: 0 }
];

// вход админа
function adminLogin(){
  let password = prompt("Пароль:");
  if(password === "ufl123"){
    document.getElementById("adminPanel").style.display = "block";
  } else {
    alert("Неверный пароль");
  }
}

// добавить команду
function addTeam(){
  let name = document.getElementById("teamName").value.trim();
  if(!name) return;

  teams.push({ name: name, points: 0 });

  localStorage.setItem("teams", JSON.stringify(teams));

  document.getElementById("teamName").value = "";

  renderTable();
}

// отрисовка таблицы
function renderTable(){
  const table = document.getElementById("tableBody");
  table.innerHTML = "";

  // сортировка
  teams.sort((a,b) => b.points - a.points);

  teams.forEach((team, index) => {
    let tr = document.createElement("tr");

    // ТОП-3 подсветка
    if(index === 0) tr.style.background = "gold";
    if(index === 1) tr.style.background = "silver";
    if(index === 2) tr.style.background = "#cd7f32";

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${team.name}</td>
      <td>${team.points}</td>
    `;

    table.appendChild(tr);
  });
}

// запуск
renderTable();