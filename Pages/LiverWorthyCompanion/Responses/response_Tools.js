// Change "Addon" to name of your addon
let Tools_RespondBase = {
    // add addon name before every

    "javascript_help" : {
        "key_words" : ["help-js", "help-javascript","js", "javascript", "java", "script", "help", "h",],
        "responds" : [
            `
            <h3> Help - JavaScript </h3>
            javascript variables,<br>
            javascript array,<br>
            <br> [I'll add more later] <br>
            `
        ],
    },
}

LoadAddon(Tools_RespondBase, "Tools")

