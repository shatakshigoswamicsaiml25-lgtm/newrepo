function explodeGift() {
            const gift = document.getElementById('gift-container');
            const menu = document.getElementById('menu');
            const deepBtn = document.getElementById('deep-dive-btn'); // Add this

            gift.style.transition = "all 0.8s cubic-bezier(0.6, -0.28, 0.735, 0.045)";
            gift.style.transform = "translateX(-50%) scale(50)";
            gift.style.opacity = "0";

            setTimeout(() => {
                gift.style.display = 'none';
                menu.style.transform = "translate(-50%, -50%) scale(1)";
                deepBtn.style.transform = "translateX(-50%) scale(1)"; // Add this
                document.body.style.background = "#0d2b10"; 
            }, 500);
        }
        function explodeGift() {
    const gift = document.getElementById('gift-container');
    const menu = document.getElementById('menu');
    const deepBtn = document.getElementById('deep-dive-btn');

    // Explosion effect
    gift.style.transition = "all 0.8s cubic-bezier(0.6, -0.28, 0.735, 0.045)";
    gift.style.transform = "translateX(-50%) scale(50)";
    gift.style.opacity = "0";

    setTimeout(() => {
        gift.style.display = 'none';
        menu.style.transform = "translate(-50%, -50%) scale(1)";
        document.body.style.background = "#0d2b10"; 
        
        // Make the Deep Dive button appear under the cards
        if(deepBtn) deepBtn.style.bottom = "10%"; 
    }, 500);
}