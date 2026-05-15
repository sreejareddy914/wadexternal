const apiKey = "cd97362de67945d356b328c142626d8f";
let chartInstance;

// Mode toggle
function setMode(mode, btn) {
    document.querySelectorAll('.mode-toggle button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('singleSearch').classList.toggle('hidden', mode !== 'single');
    document.getElementById('compareSearch').classList.toggle('hidden', mode !== 'compare');
    document.getElementById('cardB').classList.add('hidden');
    if (chartInstance) { chartInstance.destroy(); chartInstance = null; }
}

// Single city
document.getElementById('searchBtn').addEventListener('click', getSingle);
document.getElementById('cityInput').addEventListener('keypress', e => { if (e.key === 'Enter') getSingle(); });

async function getSingle() {
    const city = document.getElementById('cityInput').value.trim();
    if (!city) return alert('Enter city name');
    try {
        const [cur, fore] = await fetchCity(city);
        fillCard(cur, 'A');
        document.getElementById('cardA').classList.remove('hidden');
        document.getElementById('cardB').classList.add('hidden');
        buildChart(fore.list.slice(0, 8), cur.name, null, null);
        document.getElementById('cityInput').value = '';
    } catch (e) { alert('Error: ' + e.message); }
}

// Compare cities
document.getElementById('compareBtn').addEventListener('click', getCompare);

async function getCompare() {
    const a = document.getElementById('cityA').value.trim();
    const b = document.getElementById('cityB').value.trim();
    if (!a || !b) return alert('Enter both city names');
    try {
        const [[curA, foreA], [curB, foreB]] = await Promise.all([fetchCity(a), fetchCity(b)]);
        fillCard(curA, 'A'); fillCard(curB, 'B');
        document.getElementById('cardA').classList.remove('hidden');
        document.getElementById('cardB').classList.remove('hidden');
        buildChart(foreA.list.slice(0, 8), curA.name, foreB.list.slice(0, 8), curB.name);
        document.getElementById('cityA').value = '';
        document.getElementById('cityB').value = '';
    } catch (e) { alert('Error: ' + e.message); }
}

// Fetch helper
async function fetchCity(city) {
    const [cr, fr] = await Promise.all([
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`),
        fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`)
    ]);
    const cur = await cr.json();
    if (!cr.ok) throw new Error(cur.message);
    return [cur, await fr.json()];
}

// Fill card
function fillCard(d, s) {
    document.getElementById('cityName'  + s).textContent = `${d.name}, ${d.sys.country}`;
    document.getElementById('temperature' + s).textContent = `${d.main.temp} °C`;
    document.getElementById('description' + s).textContent = d.weather[0].description;
    document.getElementById('humidity'  + s).textContent = `Humidity: ${d.main.humidity}%`;
    document.getElementById('pressure'  + s).textContent = `Pressure: ${d.main.pressure} hPa`;
    document.getElementById('sunrise'   + s).textContent = 'Sunrise: ' + new Date(d.sys.sunrise * 1000).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
    document.getElementById('sunset'    + s).textContent = 'Sunset: '  + new Date(d.sys.sunset  * 1000).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
    document.getElementById('weatherIcon' + s).src = `https://openweathermap.org/img/wn/${d.weather[0].icon}@2x.png`;
}

// Chart
function buildChart(dataA, labelA, dataB, labelB) {
    if (chartInstance) chartInstance.destroy();
    const labels = dataA.map(i => new Date(i.dt * 1000).toLocaleTimeString([], {hour:'2-digit'}));
    const datasets = [{
        label: labelA + ' (°C)', data: dataA.map(i => i.main.temp),
        borderColor: '#4a90e2', backgroundColor: 'rgba(74,144,226,0.2)',
        fill: true, tension: 0.4, borderWidth: 3
    }];
    if (dataB) datasets.push({
        label: labelB + ' (°C)', data: dataB.map(i => i.main.temp),
        borderColor: '#e2844a', backgroundColor: 'rgba(226,132,74,0.2)',
        fill: true, tension: 0.4, borderWidth: 3
    });
    chartInstance = new Chart(document.getElementById('chartCanvas').getContext('2d'), {
        type: 'line',
        data: { labels, datasets },
        options: { responsive: true, plugins: { legend: { display: true } } }
    });
}