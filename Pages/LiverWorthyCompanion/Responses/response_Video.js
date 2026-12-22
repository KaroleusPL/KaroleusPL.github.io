// Change "Addon" to name of your addon
let Video_RespondBase = {
    // add addon name before every

    "video_help" : {
        "key_words" : ["help-video", "help", "video",],
        "responds" : [
            `
            <h3> Help - Video </h3>

            <h2> commands </h2>

            stop-video - Stop all videos currently playing in the chat.<br>
            bad apple -> Do I need to explain? <br>
            <br> [I'll add more later] <br>
            `
        ],
    },

    "video_stop_videos" : {
        "key_words" : ["stop", "videos", "stop-video"],
        "responds" : [
            "Paused all videos in the chat"
        ],

        "Function" : {"timeout":0, "function": () => document.querySelectorAll('video').forEach(vid => vid.pause())}
    },

    "video_bad_apple" : {
        "key_words" : ["bad", "apple", "badapple"],
        "responds" : [
            `
            <video autoplay>
                <source src="Assets/bad_apple.mp4">
                No bad apple for you. Your browser does not support HTML video.
            </video>
            `
        ],
    },
}

LoadAddon(Video_RespondBase, "Video")

