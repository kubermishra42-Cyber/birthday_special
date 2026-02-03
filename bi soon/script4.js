// Configuration
const bdayDate = new Date("February 3, 2026 00:00:00").getTime();
const letterMessage = "My Dearest Wifu, you are the most beautiful part of my life. Every second with you is a blessing. I promise to love you more with every passing heartbeat. Happy Birthday, my Queen! ,i pray aaj aapka day sabse best day ho aapko sari khusiya mile aapki sari wishes puri ho hamesha aap hamesha smile karte rahe hamesha haste rahe aap apni and guruji and mummy ke sare sapne pure kare aapke sare sapne pure ,Happiest Birthday My Dear wifu Aap Hamesha smile karte  ❤️";

let typingStarted = false;

// 1. Countdown Logic
function updateTimer() {
    const now = new Date();
    
    // Testing: Change '4' to current date to see result
    if (now.getMonth() === 1 && now.getDate() === 3) { 
        showCelebration();
        return;
    }

    const diff = bdayDate - now.getTime();
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    const timerDisp = document.getElementById("timer");
    if(timerDisp) {
        timerDisp.innerText = `${d}d : ${h}h : ${m}m : ${s}s`;
    }
}
setInterval(updateTimer, 1000);

// 2. Show Celebration
function showCelebration() {
    document.getElementById("main-site").style.display = "none";
    const celebScreen = document.getElementById("celebration-screen");
    celebScreen.style.display = "flex";

    if (!typingStarted) {
        typingStarted = true;
        setTimeout(typeEffect, 1500);
        initFireworks();
        setInterval(createBalloon, 2000);
    }
}

// 3. Typing Effect (Fixed: No Loop)
function typeEffect() {
    let i = 0;
    const target = document.getElementById("typing-letter");
    target.innerHTML = "";
    function type() {
        if (i < letterMessage.length) {
            target.innerHTML += letterMessage.charAt(i);
            i++;
            setTimeout(type, 60);
        }
    }
    type();
}

// 4. Colorful Firecrackers
function initFireworks() {
    const canvas = document.getElementById('fireworksCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    function explode(x, y) {
        const color = `hsl(${Math.random() * 360}, 100%, 60%)`;
        for (let i = 0; i < 40; i++) {
            particles.push({
                x, y,
                dx: (Math.random() - 0.5) * 10,
                dy: (Math.random() - 0.5) * 10,
                alpha: 1,
                color
            });
        }
    }

    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        if (Math.random() < 0.08) {
            explode(Math.random() * canvas.width, Math.random() * canvas.height * 0.6);
        }

        particles.forEach((p, index) => {
            p.x += p.dx;
            p.y += p.dy;
            p.alpha -= 0.015;
            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
            ctx.fill();
            if (p.alpha <= 0) particles.splice(index, 1);
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// 5. Floating Balloons
function createBalloon() {
    const container = document.getElementById('balloon-container');
    const b = document.createElement('div');
    b.className = 'balloon';
    // Inline style for dynamic colors
    const colors = ['#ff4d6d', '#ff8fa3', '#ffd700', '#ffffff'];
    b.style.cssText = `
        position: absolute; bottom: -100px;
        left: ${Math.random() * 100}vw;
        width: 30px; height: 40px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: 50%; opacity: 0.7;
        animation: flyUp 10s linear forwards;
        z-index: 1;
    `;
    container.appendChild(b);
    setTimeout(() => b.remove(), 10000);
}

// 6. Interaction Sparkle
function createSparkle(e) {
    for(let i=0; i<6; i++) {
        const s = document.createElement('div');
        s.style.cssText = `
            position: absolute; width: 6px; height: 6px;
            background: gold; border-radius: 50%;
            left: ${e.pageX}px; top: ${e.pageY}px;
            pointer-events: none; animation: pop 0.8s forwards;
            z-index: 10001;
        `;
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 800);
    }
}

// function toggleMusic() {
//     const m = document.getElementById("bday-music");
//     m.paused ? m.play() : m.pause();
// }

// // Is function ko apne JS mein update karein
// function showCelebration() {
//     document.getElementById("main-site").style.display = "none";
//     const celebScreen = document.getElementById("celebration-screen");
//     celebScreen.style.display = "flex";

//     // Video Autoplay Logic
//     const vdo = document.getElementById("myVideo");
//     if(vdo) {
//         vdo.play().catch(error => {
//             console.log("Autoplay blocked by browser, user needs to interact.");
//         });
//     }

//     if (!typingStarted) {
//         typingStarted = true;
//         setTimeout(typeEffect, 1500);
//         initFireworks();
//         setInterval(createBalloon, 2000);
//     }
// }
// function toggleMusic() {
//     const m = document.getElementById("bday-music");
//     const vdo = document.getElementById("myVideo");

//     if (m.paused) {
//         m.play();
//         // Music start hote hi video ki awaaz on hogi aur video chalne lagega
//         if(vdo) {
//             vdo.muted = false; 
//             vdo.play();
//         }
//         document.getElementById("music-btn").innerText = "⏸️ Pause Magic";
//     } else {
//         m.pause();
//         if(vdo) vdo.pause();
//         document.getElementById("music-btn").innerText = "🎵 Play Music";
//     }
// }

// // showCelebration mein bas video load karo, play user click par hoga
// function showCelebration() {
//     document.getElementById("main-site").style.display = "none";
//     document.getElementById("celebration-screen").style.display = "flex";

//     const vdo = document.getElementById("myVideo");
//     if(vdo) vdo.load(); // Video ko taiyar rakho

//     if (!typingStarted) {
//         typingStarted = true;
//         setTimeout(typeEffect, 1500);
//         initFireworks();
//         setInterval(createBalloon, 2000);
//     }
// }
function toggleMusic() {
    const m = document.getElementById("bday-music");
    const vdo = document.getElementById("myVideo");
    const btn = document.getElementById("music-btn");

    if (m.paused) {
        // Music start karo
        m.play().catch(e => console.log("Music play error"));
        
        // Video start karo aur mute hatao
        if(vdo) {
            vdo.muted = false; // Awaaz on
            vdo.play().catch(e => console.log("Video play error"));
        }
        
        btn.innerText = "⏸️ Pause Magic";
    } else {
        m.pause();
        if(vdo) vdo.pause();
        btn.innerText = "🎵 Play Music";
    }

}
