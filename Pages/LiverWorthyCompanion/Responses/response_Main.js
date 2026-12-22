let Main_RespondBase = {
    // functionalities

    "version" : {
        "key_words" : ["version", "your",],
        "responds" : [
            () => `my current version is ${version} and I have ${responds_count} responses!`
        ],
    },

    "responses" : {
        "key_words" : ["list", "of", "responses"],
        "responds" : [
            () => `
            <table>
            ${Display_Responses()}
            </table>
            `
        ],
    },

    "help" : {
        "key_words" : ["help"],
        "responds" : [
            `
            <h2> Help </h2>

            <b>version</b> -> check version and info about it.<br>
            <b>help-[addon name]</b> -> help for addon. <br>
            <b>addons</b> -> list of addons. <br>
            <b>the rock</b> -> just write it.<br>
            <b>try some amogus</b> -> not literally. <br><br>

            <b>list of responses</b> -> list of all responses and key words<br>
            `
        ],
    },

    "addons" : {
        "key_words" : ["addons",],
        "responds" : [
            () => `Loaded addons: <br> ${GetAddons_text()}`
        ],
    },

    // other

    "hello" : {
        "key_words" : ["hello", "hi", "hola", "witaj", "welcome"],
        "responds" : [
            "Hello! I'm Liver-Worthy Companion!"
        ],
    },

    "how do you work" : {
        "key_words" : ["how", "do", "you", "work"],
        "responds" : [
            "How do I work? \n I just analise your words and tries to get you best respond from my base!"
        ],
    },

    "who are you" : {
        "key_words" : ["who", "are", "you"],
        "responds" : [
            "I'm Liver-Worthy Companion!"
        ],
    },

    "loving amogus" : {
        "key_words" : ["love", "amogus"],
        "responds" : [
            "I love amogus too!"
        ],
    },


    "hating amogus" : {
        "key_words" : ["hate", "amogus"],
        "responds" : [
            "How dare you hate amogus!?"
        ],
    },

    "the rock" : {
        "key_words" : ["rock", "sex"],
        "responds" : [
            `
            <pre>

            ⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣦⣄⠻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣬⠻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⡈⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⣿⣿⣿⣿⣿⣿⠋⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠿⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⠘⣛⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⣿⣿⣿⣿⡿⠁⢲⣿⣿⣿⣿⣿⣿⣿⣿⡟⠁⠔⠒⠈⣉⡉⠛⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣇⠹⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⣿⣿⣿⣿⠆⣰⣿⣿⣿⣿⣿⣿⣿⣿⣋⣤⣤⣶⢾⣿⣿⣦⣄⠀⠈⠻⢿⣿⣿⣿⣿⣿⣿⣿⣿⡆⢻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⣿⣿⣿⡟⢰⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠋⠀⠀⢈⣈⡀⠙⠛⠷⢦⡀⠀⡹⠋⠛⢻⣿⣿⣿⣿⡇⢸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⠟⠛⢿⠇⢻⣿⣿⣿⣿⣿⣿⣿⡿⠛⠀⠀⠠⠖⠛⠋⠛⠳⠀⠀⠀⠙⠆⠀⡾⠀⠀⠻⠿⢿⣿⡇⢸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⡟⠀⣴⣄⡀⢾⣿⣿⣿⣿⣿⣿⣿⣿⡇⢀⣀⣤⡙⠂⠀⠀⡄⠀⠀⠀⠀⣴⣾⣧⠀⠀⠀⠀⠀⠀⠃⠘⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⡇⠀⣾⣿⣿⣦⣹⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣭⣀⠀⠐⠃⠀⢀⣠⣼⣿⣿⣿⠀⠀⠀⠀⠀⢤⠀⢠⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⡇⠘⠋⠀⢠⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠅⣠⣼⣿⣿⣿⣿⣿⣿⣦⠀⠀⠀⠀⠀⠀⡾⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⡀⣀⠀⢻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⢹⣦⣤⣤⣦⡄⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣧⢸⣿⣧⣼⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⢡⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡇⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⠀⠹⣿⠇⣸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡻⢃⣾⡿⠿⢿⣿⣿⣿⠙⠻⣿⠟⢻⠇⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⡄⠀⢀⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣧⠘⠏⠀⢀⣀⣙⡛⠋⠀⠀⠈⠀⠀⠀⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⣿⠀⢸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣤⣤⣤⣭⠀⠀⠀⢀⣠⣆⠃⠀⣰⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⣿⠀⢸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠀⠀⠀⢩⣿⡟⠀⠀⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⡟⠇⢸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠋⠹⠿⠿⠛⠋⠉⠉⠁⠀⠈⠙⠋⠃⠀⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⠇⢤⢸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠟⡁⢠⣤⣤⣄⣤⣤⣤⣀⣀⣀⣀⠀⠀⠀⠀⣠⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⠓⠀⣸⣿⣿⣿⣿⣿⡟⢿⣿⣿⣿⣿⣿⡏⢀⠄⣸⣿⣿⣿⣿⣿⠟⠉⠉⠉⠉⠀⠀⢀⠀⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⠐⣡⣾⣿⣿⣿⣿⣿⣿⠻⣎⠻⣿⣿⣿⣿⣇⢘⣠⣹⣿⣿⣿⣿⣧⣀⡀⣀⣀⠀⢀⠀⣼⠀⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⢁⣼⣿⣿⣿⣿⣿⣿⣿⣿⣧⡙⢷⣽⣿⣮⡻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⡟⠀⣿⠀⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣭⢻⣿⣿⣮⣻⣿⣿⣿⣿⣿⣿⣿⡿⠟⠛⠙⠙⠃⢰⣌⠣⡀⣄⡀⠻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣾⣿⣿⣿⡟⠈⠙⠛⠿⠿⠿⠋⠀⠀⠀⠀⠀⢀⣄⣹⣇⠱⠘⣿⣷⣦⣀⠘⠻⣿⣿⣿⣿⣿⣿⣿
            ⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠻⣿⣿⣿⠇⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣾⠟⢻⣿⠀⡆⢸⡇⢿⣿⣷⣄⡀⢤⣿⣿⣿⣿⣿

            </pre>

            `
        ],
    },

    "Glitcher" : {
        "key_words" : ["glitcher"],
        "responds" : [
            `r̴̨̢̨̘̮͓̗̼̝̪͇̗̜̟̘͖̫͔̎̑͛̐̏̉͗̒͋͘͘͠͝ę̴̛̤͔̭̱͙̱̗̹͇͔̺͉̞̤̞͔̈́̈̔͐̒̈́̔͂̉̈́̔̀͌̐́͊̃̽͂̿̈́̉̃́͆͂̂̈͗̋̽͆͆͑͑͘̚͜͠ą̴̢̨̛͓̟̙̭͙͖̞͍͎͓̘̠̘̩̱͎̹̭̯͎̞͇̠̦͉̺͔̳̯̦͔̼̤̖̘̍̀̓̐͆͋̈́̓̓̾̂̈̔̄́̑̑͌̿̊̕̕͜͜l̴̢̨̡̧̢̨̛̦̱̞̰̰̬̞̺̮̹̳̮͈̲̣̭̠̘̺̻͕̳̩̤̤̘̹̦̜͙̫̞̙͙̬͆̆̊̊̊̈́̋̂͜͜͝͝͠ ̷̡̡̛̖͓̳͇͈͖̺̼͍̗͈̣̰̙̜̟̰̩̜̗͍͚̥̫̙̻̮̹̻̫̲̺͙̹̜̫̘̋͋̅̈́͋͊̂̍̃̐͗̅͌͒͌̇́͗̽̔͛̄͑̚̚̕͜͜͜͜n̸̢̦͕̹͙͇̖̥̙͍͇̱̗̺͚̹̱̩̖̲̞̯̟̼̖̤̹͈̔́ä̷̡̪̺̮͉̳͚̗̖͖̂͐̋͌̉̍̔̌̿̆̂̃̓͛̌̓̌̾́͂̒̽̕̚͜͝͝m̶̬͖͎͍̫̤̯̄̾̍̆̊̌̾̆̈́̾͌̓͛̋͛̈́̓̎̏̉̿̊͘̚͠ͅe̷̮̗̦̪̟̼̬̯͈̜̓̆̉̄͋̈́̏̋̄͋̋̂̌̈́͊͑͊͂͑͆͋͗͆̅̏̀͒̈̀́͛̚̕͝
            `
        ],

        "Function" : {"timeout":100, "function": () => ReloadPage()}
    },

    "Banned words" : {
        "DONTSHOW" : true,

        "key_words" : ["67", "israel"],
        "responds" : [
            "Banned word"
        ],

        "Function" : {"timeout":10, "function": () => ReloadPage()}
    },

    "fuckyou" : {
        "key_words" : ["fuck", "you"],
        "responds" : [  
            "That's really rude to say that :c"
        ],
    },

    "whyareyou" : {
        "key_words" : ["why", "are", "you"],
        "responds" : [
            `I exist because my father made me. \n
            He is really proud of me :>`
        ],
    },

    "" : {
        "MustBePerfect" : true,
        "HiddenShow" : true,
        "key_words" : ["01011001 01101111 01110101"],
        "responds" : [  
            "<small><small><small style='color:var(--bg_2); pointer:none;'> what? </small></small></small>"
        ],

        "Function" : {"timeout":0, "function": () => {code_breaker = " "; MakeZeroOnes()}}
    },

    "howtomakeaddon" : {
        "key_words" : ["how", "can", "i", "to", "do", "make", "my", "addon", "respond", "base"],
        "responds" : [
            `
            If you want to make your own respond base and add it to me you need to ask KaroleusPL!<br>
            Best way to do that is by discord!<br>
            Use my father's tag or ask for him at <a href="https://discord.com/invite/RztUGCK" target="_blank">Wolfyxon's Terminal</a>.
            `
        ],
    },
}

LoadAddon(Main_RespondBase, "Main")