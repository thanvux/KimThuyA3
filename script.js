document.getElementById('messageBox').addEventListener('click', function(event) {
    const messageList = document.getElementById('messageList');
    // Hiệu ứng làm mờ/hiện lại
    messageList.style.opacity = '0.5';
    setTimeout(() => {
        messageList.style.transition = 'opacity 0.5s';
        messageList.style.opacity = '1';
    }, 100);

    // Tạo hiệu ứng hoa và trái tim khi click
    const symbols = ['🌸', '💖'];
    const box = document.getElementById('messageBox');
    const boxRect = box.getBoundingClientRect();

    const effectCount = Math.floor(Math.random() * 3) + 4;
    for (let i = 0; i < effectCount; i++) {
        const effect = document.createElement('div');
        effect.className = 'effect';
        effect.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        
        const offsetX = Math.random() * boxRect.width - boxRect.width / 2;
        const offsetY = Math.random() * boxRect.height - boxRect.height / 2;
        effect.style.left = `calc(50% + ${offsetX}px)`;
        effect.style.top = `calc(50% + ${offsetY}px)`;
        effect.style.setProperty('--random-x', `${(Math.random() - 0.5) * 80}px`);

        box.appendChild(effect);
        setTimeout(() => {
            effect.remove();
        }, 1200);
    }
});

// Tạo hiệu ứng nền (trái tim, hoa, lấp lánh)
function createBackgroundEffect() {
    const symbols = ['💖', '🌸', '✨'];
    const classes = ['background-heart', 'background-flower', 'background-sparkle'];
    const symbolIndex = Math.floor(Math.random() * symbols.length);
    
    const effect = document.createElement('div');
    effect.className = classes[symbolIndex];
    effect.textContent = symbols[symbolIndex];
    
    // Vị trí ngẫu nhiên trên màn hình
    effect.style.left = `${Math.random() * 100}vw`;
    effect.style.top = `${Math.random() * 100}vh`;
    effect.style.setProperty('--random-x', `${(Math.random() - 0.5) * 50}px`);

    document.body.appendChild(effect);
    setTimeout(() => {
        effect.remove();
    }, symbolIndex === 2 ? 2000 : 4000); // 2s cho lấp lánh, 4s cho trái tim/hoa
}

// Tạo hiệu ứng nền mỗi 0.8-1.6 giây
setInterval(createBackgroundEffect, Math.random() * 800 + 600);
setInterval(createBackgroundEffect, Math.random() * 800 + 600);
setInterval(createBackgroundEffect, Math.random() * 800 + 600);
setInterval(createBackgroundEffect, Math.random() * 800 + 600);