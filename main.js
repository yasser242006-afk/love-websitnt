// ===== Password Check =====
function checkPassword(){
    const pass = document.getElementById("password").value;
    const error = document.getElementById("error");

    if(pass === "1/10/2007"){
        const loginBox = document.getElementById("loginBox");
        loginBox.style.transition = "0.8s";
        loginBox.style.opacity = "0";

        setTimeout(()=>{
            loginBox.style.display = "none";
            const main = document.getElementById("mainSite");
            main.style.display = "flex";
            main.style.flexDirection = "column";
            main.style.animation = "fadeIn 1.2s ease forwards";
            startLoveTimer();
            playMusic();
        },800);

    } else {
        error.innerText = "غلط يــــــــــحمارة😅";
    }
}

// ===== Professional Love Timer =====
function startLoveTimer(){
    const startDate = new Date("2025-07-13T00:00:00"); // بداية الحب
    const timer = document.getElementById("loveTimer");

    setInterval(()=>{
        const now = new Date();
        const diff = now - startDate;

        const days = Math.floor(diff / (1000*60*60*24));
        const hours = Math.floor((diff / (1000*60*60)) % 24);
        const minutes = Math.floor((diff / (1000*60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        timer.innerHTML = `
        <span>
            <h2>${days}</h2>
            <p>Days</p>
        </span>

        <span>
            <h2>${hours}</h2>
            <p>Hours</p>
        </span>

        <span>
            <h2>${minutes}</h2>
            <p>Minutes</p>
        </span>

        <span>
            <h2>${seconds}</h2>
            <p>Seconds</p>
        </span>
        `;
    },1000);
}

// ===== Show Love Message Gradually (Arabic) =====
function showMessage(){
    const messageBox = document.getElementById("loveMessage");
    const textElement = document.getElementById("typedText");
    const musicPlayer = document.getElementById("musicPlayer");

    // عرض الرسالة تدريجيًا
    messageBox.classList.add("show");
    textElement.innerHTML = "";

    const message ="يا [أمــــــــــاني] والله مش عارف أنام وأنا شايفك زعلانة كده قلبي بيتقطع لما أشوف عينيكِ مش بتلمع زي الأول وابتسامتك اللي بتنور الدنيا مختفية أنا خايف عليكِ جدًا خايف أوي إن الزعل ده ياخد منك حاجة حلوة فيكِ أنتِ مش بس بيست فرند، أنتِ اللي بضحك لما أشوفك فرحانة، وبحس إن الدنيا لسه بخير لو قدرت أشيل زعلك ده وأحطه على قلبي أنا كنت عملت كده في ثانية بس عارفة أنا متأكد إنك هترجعي أقوى وأحلى وهتشوفي الفرحة تاني في عيونك ووقتها هبقى أنا اللي أفرح أكتر منك، عشان فرحتك هي اللي بتريحني خليكِ قوية يا أماني ولو عايزة تبكي أو تتكلمي أو حتى تسكتي أنا هنا دايمًا هنا بحبك جدًا وهفضل خايف عليكِ لحد ما أشوف الضحكة دي ترجع تسرق قلبي تاني 🥺💙";

    let index = 0;

    function type(){
        if(index < message.length){
            textElement.innerHTML += message.charAt(index);
            index++;
            setTimeout(type,35);
        } else {
            // بعد انتهاء الرسالة، أظهر مشغل الأغنية تدريجيًا
            musicPlayer.classList.add("show");
        }
    }

    type();
    createHearts();
}

// ===== Floating Hearts Effect =====
function createHearts(){
    for(let i=0; i<18; i++){
        const heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.style.position = "fixed";
        heart.style.left = Math.random()*100 + "vw";
        heart.style.bottom = "0";
        heart.style.fontSize = (Math.random()*20 + 20) + "px";
        heart.style.opacity = Math.random();
        heart.style.animation = "floatUp 4s linear forwards";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },4000);
    }
}

// ===== Romantic Background Music =====
function playMusic(){
    const audio = new Audio("https://www.bensound.com/bensound-music/bensound-romantic.mp3");
    audio.loop = true;
    audio.volume = 0.4;
    audio.play();
}

// ===== Flip Image Function =====
function flipImage(card){
    card.classList.toggle("flipped");
}