let tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
let firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

let player;

function onYouTubeIframeAPIReady() {
    player = new YT.Player('ytplayer', {
        height: '720',
        width: '1280',
        playerVars: {
            'autoplay': 1,
            'controls': 1,
            'disablekb': 0,
            'enablejsapi': 1,
            'rel': 0,
            'loop': 1,
            'origin': 'https://www.gr8stalin.site/',
            'cc_load_policy': 0,
            'listType': 'playlist',
            'list': 'PLCDVmNZldQMQ'
        },
        events: {
            'onReady': onPlayerReady,
            'onError': onPlayerError
        }
    });

    player.setShuffle(true);
}

function onPlayerReady(event) {
    event.target.setVolume(25);
    event.target.playVideo();
}

function onPlayerError(event) {
    console.log(JSON.stringify(event, null, 4));
}
