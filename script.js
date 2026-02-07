// --- DATABASE HERO ---
const heroes = [
    { name: 'Aamon', img: 'Assets/HeroPick/aamon.png' },
    { name: 'Akai', img: 'Assets/HeroPick/akai.png' },
    { name: 'Aldous', img: 'Assets/HeroPick/aldous.png' },
    { name: 'Alice', img: 'Assets/HeroPick/alice.png' },
    { name: 'Alpha', img: 'Assets/HeroPick/alpha.png' },
    { name: 'Alucard', img: 'Assets/HeroPick/alucard.png' },
    { name: 'Angela', img: 'Assets/HeroPick/angela.png' },
    { name: 'Argus', img: 'Assets/HeroPick/argus.png' },
    { name: 'Arlot', img: 'Assets/HeroPick/arlot.png' },
    { name: 'Atlas', img: 'Assets/HeroPick/atlas.png' },
    { name: 'Aulus', img: 'Assets/HeroPick/aulus.png' },
    { name: 'Aurora', img: 'Assets/HeroPick/aurora.png' },
    { name: 'Badang', img: 'Assets/HeroPick/badang.png' },
    { name: 'Balmond', img: 'Assets/HeroPick/balmond.png' },
    { name: 'Bane', img: 'Assets/HeroPick/bane.png' },
    { name: 'Barats', img: 'Assets/HeroPick/barats.png' },
    { name: 'Baxia', img: 'Assets/HeroPick/baxia.png' },
    { name: 'Beatrix', img: 'Assets/HeroPick/beatrix.png' },
    { name: 'Belerick', img: 'Assets/HeroPick/belerick.png' }, 
    { name: 'Benedetta', img: 'Assets/HeroPick/benedetta.png' },
    { name: 'Brody', img: 'Assets/HeroPick/brody.png' },
    { name: 'Bruno', img: 'Assets/HeroPick/bruno.png' },
    { name: 'Carmilla', img: 'Assets/HeroPick/carmilla.png' },
    { name: 'Cecilion', img: 'Assets/HeroPick/cecilion.png' },
    { name: 'Chang\'e', img: 'Assets/HeroPick/chang_e.png' },
    { name: 'Chou', img: 'Assets/HeroPick/chou.png' },
    { name: 'Claude', img: 'Assets/HeroPick/claude.png' },
    { name: 'Clint', img: 'Assets/HeroPick/clint.png' },
    { name: 'Cyclops', img: 'Assets/HeroPick/cyclops.png' },
    { name: 'Diggie', img: 'Assets/HeroPick/diggie.png' },
    { name: 'Dyroth', img: 'Assets/HeroPick/dyroth.png' },
    { name: 'Edith', img: 'Assets/HeroPick/edith.png' },
    { name: 'Esmeralda', img: 'Assets/HeroPick/esmeralda.png' },
    { name: 'Estes', img: 'Assets/HeroPick/estes.png' },
    { name: 'Eudora', img: 'Assets/HeroPick/eudora.png' },
    { name: 'Fanny', img: 'Assets/HeroPick/fanny.png' },
    { name: 'Faramis', img: 'Assets/HeroPick/faramis.png' },
    { name: 'Floryn', img: 'Assets/HeroPick/floryn.png' },
    { name: 'Franco', img: 'Assets/HeroPick/franco.png' },
    { name: 'Fredrinn', img: 'Assets/HeroPick/fredrinn.png' },
    { name: 'Freya', img: 'Assets/HeroPick/freya.png' },
    { name: 'Gatotkaca', img: 'Assets/HeroPick/gatotkaca.png' },
    { name: 'Gloo', img: 'Assets/HeroPick/gloo.png' },
    { name: 'Gord', img: 'Assets/HeroPick/gord.png' },
    { name: 'Granger', img: 'Assets/HeroPick/granger.png' },
    { name: 'Grock', img: 'Assets/HeroPick/grock.png' },
    { name: 'Guinevere', img: 'Assets/HeroPick/guinevere.png' },
    { name: 'Gusion', img: 'Assets/HeroPick/gusion.png' },
    { name: 'Hanabi', img: 'Assets/HeroPick/hanabi.png' },
    { name: 'Hanzo', img: 'Assets/HeroPick/hanzo.png' },
    { name: 'Harith', img: 'Assets/HeroPick/harith.png' },
    { name: 'Harley', img: 'Assets/HeroPick/harley.png' },
    { name: 'Hayabusa', img: 'Assets/HeroPick/hayabusa.png' },
    { name: 'Helcurt', img: 'Assets/HeroPick/helcurt.png' },
    { name: 'Hilda', img: 'Assets/HeroPick/hilda.png' },
    { name: 'Hylos', img: 'Assets/HeroPick/hylos.png' },
    { name: 'Irithel', img: 'Assets/HeroPick/irithel.png' },
    { name: 'Ixia', img: 'Assets/HeroPick/ixia.png' },
    { name: 'Jawhead', img: 'Assets/HeroPick/jawhead.png' },
    { name: 'Johnson', img: 'Assets/HeroPick/johnson.png' },
    { name: 'Joy', img: 'Assets/HeroPick/joy.png' },
    { name: 'Julian', img: 'Assets/HeroPick/julian.png' },
    { name: 'Kadita', img: 'Assets/HeroPick/kadita.png' },
    { name: 'Kagura', img: 'Assets/HeroPick/kagura.png' },
    { name: 'Kaja', img: 'Assets/HeroPick/kaja.png' },
    { name: 'Karina', img: 'Assets/HeroPick/karina.png' },
    { name: 'Karrie', img: 'Assets/HeroPick/karrie.png' },
    { name: 'Khaleed', img: 'Assets/HeroPick/khaleed.png' },
    { name: 'Khufra', img: 'Assets/HeroPick/khufra.png' },
    { name: 'Kimmy', img: 'Assets/HeroPick/kimmy.png' },
    { name: 'Lancelot', img: 'Assets/HeroPick/lancelot.png' },
    { name: 'Lapu-Lapu', img: 'Assets/HeroPick/lapulapu.png' },
    { name: 'Layla', img: 'Assets/HeroPick/layla.png' },
    { name: 'Leomord', img: 'Assets/HeroPick/leomord.png' },
    { name: 'Lesley', img: 'Assets/HeroPick/lesley.png' },
    { name: 'Ling', img: 'Assets/HeroPick/ling.png' },
    { name: 'Lolita', img: 'Assets/HeroPick/lolita.png' },
    { name: 'Lunox', img: 'Assets/HeroPick/lunox.png' },
    { name: 'Luo Yi', img: 'Assets/HeroPick/luoyi.png' },
    { name: 'Lylia', img: 'Assets/HeroPick/lylia.png' },
    { name: 'Martis', img: 'Assets/HeroPick/martis.png' },
    { name: 'Masha', img: 'Assets/HeroPick/masha.png' },
    { name: 'Mathilda', img: 'Assets/HeroPick/mathilda.png' },
    { name: 'Melissa', img: 'Assets/HeroPick/melissa.png' },
    { name: 'Minotaur', img: 'Assets/HeroPick/minotour.png' },
    { name: 'Minsitthar', img: 'Assets/HeroPick/minsitthar.png' },
    { name: 'Miya', img: 'Assets/HeroPick/miya.png' },
    { name: 'Moskov', img: 'Assets/HeroPick/moskov.png' },
    { name: 'Nana', img: 'Assets/HeroPick/nana.png' },
    { name: 'Natalia', img: 'Assets/HeroPick/natalia.png' },
    { name: 'Natan', img: 'Assets/HeroPick/nathan.png' },
    { name: 'Nolan', img: 'Assets/HeroPick/nolan.png' },
    { name: 'Novaria', img: 'Assets/HeroPick/novaria.png' },
    { name: 'Odette', img: 'Assets/HeroPick/odette.png' },
    { name: 'Paquito', img: 'Assets/HeroPick/paquito.png' },
    { name: 'Pharsa', img: 'Assets/HeroPick/parsha.png' },
    { name: 'Phoveus', img: 'Assets/HeroPick/phoveus.png' },
    { name: 'Popol and Kupa', img: 'Assets/HeroPick/popolandkupa.png' },
    { name: 'Rafaela', img: 'Assets/HeroPick/rafaela.png' },
    { name: 'Roger', img: 'Assets/HeroPick/roger.png' },
    { name: 'Ruby', img: 'Assets/HeroPick/ruby.png' },
    { name: 'Saber', img: 'Assets/HeroPick/saber.png' },
    { name: 'Selena', img: 'Assets/HeroPick/selena.png' },
    { name: 'Silvanna', img: 'Assets/HeroPick/silvanna.png' },
    { name: 'Sun', img: 'Assets/HeroPick/sun.png' },
    { name: 'Suyou', img: 'Assets/HeroPick/suyou.png' },
    { name: 'Terizla', img: 'Assets/HeroPick/terizla.png' },
    { name: 'Thamuz', img: 'Assets/HeroPick/thamuz.png' },
    { name: 'Tigreal', img: 'Assets/HeroPick/tigreal.png' },
    { name: 'Uranus', img: 'Assets/HeroPick/uranus.png' },
    { name: 'Vale', img: 'Assets/HeroPick/vale.png' },
    { name: 'Valentina', img: 'Assets/HeroPick/valentina.png' },
    { name: 'Valir', img: 'Assets/HeroPick/valir.png' },
    { name: 'Vexana', img: 'Assets/HeroPick/vexana.png' },
    { name: 'Wanwan', img: 'Assets/HeroPick/wanwan.png' },
    { name: 'Xavier', img: 'Assets/HeroPick/xavier.png' },
    { name: 'X.Borg', img: 'Assets/HeroPick/xborg.png' },
    { name: 'Yin', img: 'Assets/HeroPick/yin.png' },
    { name: 'Yi Sun-shin', img: 'Assets/HeroPick/yisunshin.png' },
    { name: 'Yu Zhong', img: 'Assets/HeroPick/yuzhong.png' },
    { name: 'Yve', img: 'Assets/HeroPick/yve.png' },
    { name: 'Zhask', img: 'Assets/HeroPick/zhask.png' },
    { name: 'Zhuxin', img: 'Assets/HeroPick/zhuxin.png' },
    { name: 'Zilong', img: 'Assets/HeroPick/zilong.png' }
];

// --- FUNGSI UTAMA ---

function updateTeamName() {
    const t1Input = document.getElementById('team1').value;
    const t2Input = document.getElementById('team2').value;
    const t1Display = document.getElementById('teamNameDisplay1');
    const t2Display = document.getElementById('teamNameDisplay2');

    if(t1Display) t1Display.textContent = (t1Input || "AE").toUpperCase();
    if(t2Display) t2Display.textContent = (t2Input || "EVOS").toUpperCase();
}

function updateOutput() {
    for(let i=1; i<=10; i++) {
        const inp = document.getElementById(`input${i}`);
        const out = document.getElementById(`output${i}`);
        if(inp && out) out.textContent = inp.value || `Player ${i}`;
    }
    const titleInp = document.getElementById('tournamentnamemid');
    const titleOut = document.getElementById('matchTitleDisplay');
    if(titleInp && titleOut) {
        titleOut.textContent = (titleInp.value || "BROKEN WALLS").toUpperCase();
    }
}

function filterDropdown(id) {
    const inputId = `search-${id}`;
    const dropdownId = `dropdown-items-${id}`;
    const searchInput = document.getElementById(inputId).value.toLowerCase();
    const dropdownItems = document.getElementById(dropdownId);
    
    dropdownItems.innerHTML = ''; 
    if(searchInput.length < 1) return;

    heroes.filter(h => h.name.toLowerCase().includes(searchInput)).forEach(hero => {
        const item = document.createElement('div');
        item.className = 'dropdown-item';
        item.textContent = hero.name;
        item.onclick = () => selectHero(hero, id);
        dropdownItems.appendChild(item);
    });
}

function selectHero(hero, id) {
    const displayId = `image-display-${id}`;
    const searchId = `search-${id}`;
    const dropdownId = `dropdown-items-${id}`;
    
    document.getElementById(searchId).value = hero.name;
    document.getElementById(dropdownId).innerHTML = '';

    const container = document.getElementById(displayId);
    container.innerHTML = ''; 
    const img = document.createElement('img');
    img.src = hero.img;
    img.classList.add('slide-up-anim'); // Animasi
    container.appendChild(img);
}

function loadImage(event, imgId) {
    const img = document.getElementById(imgId);
    if(event.target.files && event.target.files[0]) {
        img.src = URL.createObjectURL(event.target.files[0]);
    }
}

let timerInterval;
let timer = 60;
function startTimer() {
    if(timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if(timer > 0) {
            timer--;
            const formatted = timer < 10 ? `0:0${timer}` : `0:${timer}`;
            document.getElementById('timer').textContent = formatted;
        } else {
            clearInterval(timerInterval);
        }
    }, 1000);
}
function stopTimer() { clearInterval(timerInterval); }
function reset() {
    stopTimer();
    timer = 60;
    document.getElementById('timer').textContent = "0:60";
}
function nextPhase() { reset(); startTimer(); }

function resetAllDropdowns() {
    if(!confirm("Clear ALL picks?")) return;
    document.querySelectorAll('.card-img-container, .ban-box div').forEach(el => el.innerHTML = '');
    document.querySelectorAll('input[id^="search-"]').forEach(el => el.value = '');
    for(let i=1; i<=10; i++) {
        document.getElementById(`input${i}`).value = '';
        document.getElementById(`output${i}`).textContent = `Player ${i}`;
    }
}

function switchAll() {
    const img1 = document.getElementById('image1');
    const img2 = document.getElementById('image2');
    const tempSrc = img1.src; img1.src = img2.src; img2.src = tempSrc;
    
    const t1Disp = document.getElementById('teamNameDisplay1');
    const t2Disp = document.getElementById('teamNameDisplay2');
    const tempTxt = t1Disp.textContent; 
    t1Disp.textContent = t2Disp.textContent; 
    t2Disp.textContent = tempTxt;
}

document.getElementById('tournamentnamemid').addEventListener('input', updateOutput);