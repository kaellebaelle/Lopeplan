let currentDate = new Date();

const daysContainer = document.getElementById("days");
const weekTitle = document.getElementById("weekTitle");
const weekTotal = document.getElementById("weekTotal");

document.getElementById("prevWeek").onclick = () => changeWeek(-1);
document.getElementById("nextWeek").onclick = () => changeWeek(1);

function getMonday(date) {
    const d = new Date(date);
    const day = d.getDay() || 7;
    if (day !== 1) d.setDate(d.getDate() - day + 1);
    return d;
}

function getWeekNumber(date) {
    const temp = new Date(date);
    temp.setHours(0, 0, 0, 0);
    temp.setDate(temp.getDate() + 3 - (temp.getDay() + 6) % 7);
    const week1 = new Date(temp.getFullYear(), 0, 4);
    return 1 + Math.round(((temp - week1) / 86400000
        - 3 + (week1.getDay() + 6) % 7) / 7);
}

function changeWeek(offset) {
    currentDate.setDate(currentDate.getDate() + offset * 7);
    renderWeek();
}

function renderWeek() {
    daysContainer.innerHTML = "";
    const monday = getMonday(currentDate);
    const weekNum = getWeekNumber(currentDate);

    weekTitle.textContent = `Uke ${weekNum}`;
    let total = 0;

    for (let i = 0; i < 7; i++) {
        const date = new Date(monday);
        date.setDate(monday.getDate() + i);

        const key = date.toISOString().split("T")[0];
        const data = JSON.parse(localStorage.getItem(key)) || { km: "", type: "" };

        total += Number(data.km) || 0;

        const div = document.createElement("div");
        div.className = "day";

        div.innerHTML = `
            <h3>${date.toLocaleDateString("no-NO", { weekday: "long" })}</h3>
            <div class="inputs">
                <input type="number" placeholder="Km" value="${data.km}">
                <input type="text" placeholder="Økt" value="${data.type}">
            </div>
        `;

        const [kmInput, typeInput] = div.querySelectorAll("input");

        kmInput.oninput = () => {
            data.km = kmInput.value;
            localStorage.setItem(key, JSON.stringify(data));
            renderWeek();
        };

        typeInput.oninput = () => {
            data.type = typeInput.value;
            localStorage.setItem(key, JSON.stringify(data));
        };

        daysContainer.appendChild(div);
    }

    weekTotal.textContent = `Totalt: ${total.toFixed(1)} km`;
}

renderWeek();
