let generatedData = "";

function generateLink() {

    const fileInput = document.getElementById("imageInput");
    const nameInput = document.getElementById("nameInput");

    if (!fileInput.files.length || nameInput.value.trim() === "") {
        alert("اكمل البيانات");
        return;
    }

    const file = fileInput.files[0];
    const name = nameInput.value.trim();

    const reader = new FileReader();

    reader.onload = function (e) {

        const imageBase64 = e.target.result;

        generatedData = btoa(JSON.stringify({
            name: name,
            image: imageBase64
        }));

        startPreview(JSON.parse(atob(generatedData)));
    };

    reader.readAsDataURL(file);
}

function startPreview(data) {

    const formSection = document.getElementById("formSection");

    formSection.innerHTML = `
        <h2>👀 معاينة المفاجأة</h2>
        <h1 id="countdown">3</h1>
    `;

    let count = 3;

    const interval = setInterval(() => {

        count--;
        document.getElementById("countdown").innerText = count;

        if (count === 0) {
            clearInterval(interval);
            reveal(data);
        }

    }, 1000);
}

function reveal(data) {

    const formSection = document.getElementById("formSection");

    const link = window.location.origin + window.location.pathname + "?data=" + generatedData;

    formSection.innerHTML = `
    <div id="greetingCard">
        <h1>🌙 رمضان كريم</h1>

        <div class="moon">
            <span>${data.name}</span>
        </div>

        <img src="${data.image}">
        <p style="margin-top:15px;font-size:20px;">
        حد بيحبك وبيفكرك في رمضان ❤️✨
        </p>
    </div>

    <br>
    <button onclick="downloadCard()">📸 تحميل صورة</button>
    <button onclick="copyLink('${link}')">📋 نسخ الرابط</button>
    <button onclick="shareWhatsApp('${link}')">📲 واتساب</button>
    <button onclick="window.location.reload()">✏ تعديل</button>
    `;

    launchConfetti();
    playSound();
    createLanterns();
    screenShake();
    updateCounter();
}

function copyLink(link) {
    navigator.clipboard.writeText(link).then(() => {
        alert("تم نسخ الرابط ✅");
    });
}

function shareWhatsApp(link){
    const whatsappUrl = "https://wa.me/?text=" + encodeURIComponent("🔥 عندك مفاجأة رمضان! افتح بسرعة 👀🌙 " + link);
    window.open(whatsappUrl, "_blank");
}

function launchConfetti(){
    confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 }
    });
}

function playSound(){
    const audio = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3");
    audio.play();
    const takbeer = document.getElementById("takbeerAudio");
    takbeer.play();
}

function downloadCard(){
    html2canvas(document.getElementById("greetingCard")).then(canvas => {
        const link = document.createElement("a");
        link.download = "ramadan-greeting.png";
        link.href = canvas.toDataURL();
        link.click();
    });
}

function createLanterns(){
    const container = document.getElementById("lanternsContainer");
    container.innerHTML = '';
    for(let i=0;i<15;i++){
        const lantern = document.createElement("div");
        lantern.classList.add("lantern");
        lantern.style.left = Math.random()*100+"vw";
        lantern.style.width = 20 + Math.random()*15 + "px";
        lantern.style.height = 40 + Math.random()*20 + "px";
        lantern.style.background = `radial-gradient(circle at 30% 30%, gold, orange, #ffdc73)`;
        lantern.style.animationDuration = (5 + Math.random()*5) + "s";
        lantern.style.animationDelay = Math.random()*5+"s";
        container.appendChild(lantern);
    }
}

function screenShake(){
    const container = document.querySelector(".container");
    let i=0;
    const interval = setInterval(()=>{
        const x = (Math.random()*10-5)+"px";
        const y = (Math.random()*10-5)+"px";
        container.style.transform = `translate(${x},${y})`;
        i++;
        if(i>10){
            clearInterval(interval);
            container.style.transform = "translate(0,0)";
        }
    },50);
}

function updateCounter(){
    let count = localStorage.getItem("ramadanCounter") || 0;
    count++;
    localStorage.setItem("ramadanCounter", count);
    const counterDisplay = document.createElement("p");
    counterDisplay.innerText = `🔥 عدد الناس اللي استلموا التهنئة: ${count}`;
    counterDisplay.style.color = "gold";
    counterDisplay.style.fontWeight = "bold";
    document.getElementById("formSection").appendChild(counterDisplay);
}

function showGreeting() {

    const params = new URLSearchParams(window.location.search);
    const data = params.get("data");

    if (data) {
        const decoded = JSON.parse(atob(data));
        generatedData = data;
        reveal(decoded);
    }
}

showGreeting();
