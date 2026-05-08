// 1. Digital Clock
function showTime() {
    const clock = document.getElementById('digitalClock');
    if (clock) {
        clock.innerText = new Date().toLocaleTimeString();
    }
}
setInterval(showTime, 1000);

// 2. Welcome Prompts & Status (BOM)
window.onload = function() {
    if (window.location.pathname.includes("home.html")) {
        const userName = prompt("Welcome Earth Guardian! Please enter your name:");
        if (userName) {
            alert("Hello " + userName + "! Ready to save the planet?");
            const welcome = document.getElementById('welcomeText');
            if (welcome) welcome.innerText = "Welcome, " + userName + "!";
        }
    }
    if (!navigator.onLine) { alert("Alert: You are working in offline mode."); }
};

// 3. Login Logic
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const pass = document.getElementById('password').value;
        if (email.includes('@') && pass.length >= 6) {
            localStorage.setItem("userEmail", email);
            window.location.href = "home.html";
        } else {
            const error = document.getElementById('errorMsg');
            if (error) { error.innerText = "Invalid Email or Password"; error.style.color = "#e63946"; }
        }
    });
}

// 4. Enhanced Calculator with Gauge (The New Part)
const calcBtn = document.getElementById('calcBtn');
if (calcBtn) {
    calcBtn.addEventListener('click', () => {
        const val = document.getElementById('bill').value;
        const res = document.getElementById('result');
        const gaugeContainer = document.querySelector('.gauge-container');
        const gaugeBar = document.getElementById('gaugeBar');

        if (val) {
            const impact = (val * 1.5).toFixed(2);
            res.style.display = "block";
            gaugeContainer.style.display = "block";

            let status = "";
            let colorClass = "";
            let barWidth = "";

            if (impact < 50) {
                status = "Excellent! Low Impact 🍃";
                colorClass = "bg-safe";
                barWidth = "30%";
            } else if (impact >= 50 && impact <= 150) {
                status = "Moderate Impact! Be careful ⚠️";
                colorClass = "bg-warning";
                barWidth = "60%";
            } else {
                status = "High Impact! Reduce consumption 🛑";
                colorClass = "bg-danger";
                barWidth = "100%";
            }

            res.innerHTML = `Carbon Footprint: <strong>${impact} kg CO2</strong><br>
                             <div style="margin-top:10px; font-size:1rem;">${status}</div>`;
            
            gaugeBar.className = ""; 
            gaugeBar.classList.add(colorClass);
            gaugeBar.style.width = barWidth;
        }
    });
}

// 5. Tasks Management
const addBtn = document.getElementById('addBtn');
if (addBtn) {
    addBtn.addEventListener('click', () => {
        const input = document.getElementById('taskInput');
        const list = document.getElementById('taskList');
        if (input && input.value.trim() !== "") {
            const li = document.createElement('li');
            li.innerText = "⭐ " + input.value;
            list.appendChild(li);
            input.value = "";
        }
    });
}

// 6. Image Attributes (Tips Page)
const ecoImg = document.querySelector('#ecoImage');
const btnPolluted = document.querySelector('#btnPolluted');
const btnGreen = document.querySelector('#btnGreen');

if (ecoImg && btnPolluted && btnGreen) {
    btnPolluted.addEventListener('click', () => {
        ecoImg.setAttribute('src', 'polluted.jpg'); 
        ecoImg.className = "warning-border";
    });
    btnGreen.addEventListener('click', () => {
        ecoImg.setAttribute('src', 'green-.jpg');
        ecoImg.className = "active-green";
    });
}

// 7. BOM History
function goBack() { window.history.back(); }