let player;
let currentVideoIndex = 0;

export function initPlayer(videoIds, { onStateChange, onComplete, onProgress }) {
    currentVideoIndex = 0;
    
    function loadAPI(callback) {
        if (window.YT && window.YT.Player) {
            callback();
            return;
        }
        const tag = document.createElement('script');
        tag.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(tag);
        window.onYouTubeIframeAPIReady = callback;
    }

    loadAPI(() => {
        if (player) player.destroy();

        player = new YT.Player('player', {
            videoId: videoIds[currentVideoIndex],
            playerVars: {
                'autoplay': 0,
                'modestbranding': 1,
                'rel': 0
            },
            events: {
                'onStateChange': (event) => {
                    if (event.data === YT.PlayerState.ENDED) {
                        handleVideoEnd(videoIds, onComplete, onProgress);
                    }
                    onStateChange(event);
                }
            }
        });
        onProgress(currentVideoIndex, videoIds.length);
    });
}

function handleVideoEnd(videoIds, onComplete, onProgress) {
    currentVideoIndex++;
    
    if (currentVideoIndex < videoIds.length) {
        let countdown = 5;
        const statusEl = document.getElementById('status');
        
        const interval = setInterval(() => {
            statusEl.innerText = `次へ進みます！ ${countdown}秒前... ✨`;
            countdown--;
            
            if (countdown < 0) {
                clearInterval(interval);
                player.loadVideoById(videoIds[currentVideoIndex]);
                onProgress(currentVideoIndex, videoIds.length);
                statusEl.innerText = "再生中 🎀";
            }
        }, 1000);
    } else {
        onProgress(currentVideoIndex, videoIds.length);
        onComplete();
    }
}

export function resetPlayer() {
    currentVideoIndex = 0;
}
