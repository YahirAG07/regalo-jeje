const container = document.getElementById('cardContainer');
const totalCards = 25;

const messages = [
    "TE AMO MUCHOOOOOOO💖💖💖", "Eres mi persona favorita🔥❣️", "Eres mi prioridad🗣️💥💞💞💞",
    "Eres el amor de mi vida💞💗❤️‍🔥", "ME GUSTAS MUCHOOOOO✅💖", "YYY Y ME ENCANTAAAAAAAAS✅✅💖",
    "Eres mi niña💖", "Eres mi reina💗", "Eres mi princesita💞",
    "Eres MI NOVIAAAA JEJEJEJ🗣️🗣️🔥❤️‍🔥", "Quiero darte muchos besitos❣️❣️❣️", "Y darte muchos abrazos😿💗",
    "Mi sonido favorito era la lluvia, hasta que te escuche miar 💗", "La única voz que me gusta escuchar es la tuya 🐓💖", "Me tienes muy enamorado😿❤️‍🔥",
    "Me gustan tus ojitos hermosos💓", "Me gusta tu carita preciosa💘", "Me gusta cada pequeña parte de ti💟💟💟",
    "ERES PERFECTA MIAMOR💗💗💗💗", "Te mereces lo mejor del mundo y yo solo tengo 5 peso😿😿", "Podria ver tu carita hermosa durante horas y nunca cansarme de verte🔥💖", "Quiero que seas tú y solo tú😿💗",
    "Quiero hacerte feliz así como tú me haces feliz a mí❣️", "Te amo demasiado y no me cansaré de decirlo💓", "Eres la persona con la que siempre soñe💘"
];

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-bg');
    heart.innerHTML = ['❤️', '❣️', '💖', '💗', '💓', '💘', '💟'][Math.floor(Math.random() * 7)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    heart.style.opacity = Math.random() * 0.5 + 0.5;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 400);

for (let i = 0; i < totalCards; i++) {
    const wrapper = document.createElement('div');
    wrapper.className = 'envelope-wrapper';
    
    const rotation = Math.random() * 40 - 20;
    const scale = 0.7 + Math.random() * 0.5;
    
    wrapper.style.transform = `rotate(${rotation}deg) scale(${scale})`;

    wrapper.innerHTML = `
        <div class="envelope">
            <div class="flap"></div>
            <div class="letter">${messages[i % messages.length]}</div>
            <div class="seal">❤</div>
        </div>
    `;

    wrapper.onclick = function() {
        this.classList.toggle('open');
    };

    container.appendChild(wrapper);
}