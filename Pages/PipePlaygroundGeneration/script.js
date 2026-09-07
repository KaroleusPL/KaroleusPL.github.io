const map_container = document.getElementById("map_container")

let x_size
let y_size
let z_size

let plr_x = 0
let plr_y = 0
let plr_z = 0

let level = 0
let map_size = 5

let tile_size = 100

let current_z = 0

let exit_name = ""

function ReloadLabels(){
    document.getElementById("current_z_label").innerHTML = `floor: ${current_z}`
    document.getElementById("level_label").innerHTML = `Level: ${level}`
}

function ChangeZ(by){
    if (by == 1){
        if (Map_Info[GetName_FromPosition(plr_x,plr_y,plr_z)]["dirrection_info"]["up"]){
            plr_z += 1
            current_z += 1
        }
    }
    else if (by == -1){
        if (Map_Info[GetName_FromPosition(plr_x,plr_y,plr_z)]["dirrection_info"]["down"]){
            plr_z += -1
            current_z += -1
        }
    }
    DrawMap()
}

function ChangeX(by){
    if (by == 1){
        if (Map_Info[GetName_FromPosition(plr_x,plr_y,plr_z)]["dirrection_info"]["right"]){
            plr_x += 1
        }
    }
    else if (by == -1){
        if (Map_Info[GetName_FromPosition(plr_x,plr_y,plr_z)]["dirrection_info"]["left"]){
            plr_x += -1
        }
    }
    DrawMap()
}

function ChangeY(by){
    if (by == 1){
        if (Map_Info[GetName_FromPosition(plr_x,plr_y,plr_z)]["dirrection_info"]["back"]){
            plr_y += 1
        }
    }
    else if (by == -1){
        if (Map_Info[GetName_FromPosition(plr_x,plr_y,plr_z)]["dirrection_info"]["forward"]){
            plr_y += -1
        }
    }
    DrawMap()
}

function ExitPress(){
    if (GetName_FromPosition(plr_x,plr_y,plr_z) == exit_name){
        console.log("EXIT FOUND!")
        StartUp()
    }
}

function GetRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

let Map_Info = {}

function GetName_FromPosition(x,y,z){
    return `${x}_${y}_${z}`
}

function Add_block(x,y,z, 
        dirrection_info={
            "forward":false,
            "back":false,
            "left":false,
            "right":false,
            "up":false,
            "down":false,
        })
    {
        if (Object.keys(Map_Info).includes(GetName_FromPosition(x,y,z))){

            let dirrection_keys = Object.keys(dirrection_info)

            for (let i=0; i<dirrection_keys.length; i++){

                let key = dirrection_keys[i]
                let key_info = dirrection_info[key]
                
                if (key_info == true){
                    Map_Info[GetName_FromPosition(x,y,z)]["dirrection_info"][key] = true
                    console.log("KEY: ", key)
                    console.log("Map_Info[GetName_FromPosition(x,y,z)][dirrection_info][key]: ", Map_Info[GetName_FromPosition(x,y,z)]["dirrection_info"][key])   
                }
            }

            console.log("UPDATED ", GetName_FromPosition(x,y,z), ": ", Map_Info[GetName_FromPosition(x,y,z)])

        }
        else{
            Map_Info[GetName_FromPosition(x,y,z)] = {
                "x" : x,
                "y" : y,
                "z" : z,
                "dirrection_info" : dirrection_info,
            }

            console.log("CREATED ", GetName_FromPosition(x,y,z), ": ", Map_Info[GetName_FromPosition(x,y,z)])
        }

    }

function MakeMapInfo_Debug(){
    Map_Info = {}
    // 0
    Add_block(0,0,0, dirrection_info={"back":true,})
    Add_block(1,0,0, dirrection_info={"right":true})
    Add_block(2,0,0, dirrection_info={"forward":true})
    Add_block(3,0,0, dirrection_info={"left":true})

    // 2
    Add_block(0,1,0, dirrection_info={"back":true, "forward":true,})
    Add_block(1,1,0, dirrection_info={"right":true, "left":true,})
    Add_block(2,1,0, dirrection_info={"forward":true, "back":true,})
    Add_block(3,1,0, dirrection_info={"left":true, "right":true,})

    // 3
    Add_block(0,2,0, dirrection_info={"back":true, "right":true, "forward":true,})
    Add_block(1,2,0, dirrection_info={"right":true, "forward":true, "left":true,})
    Add_block(2,2,0, dirrection_info={"forward":true, "left":true, "back":true,})
    Add_block(3,2,0, dirrection_info={"left":true, "back":true, "right":true,})

    // 4
    Add_block(0,3,0, dirrection_info={"back":true, "right":true, "forward":true, "left":true,})

    // turn
    Add_block(0,15,0, dirrection_info={"back":true, "right":true})
    Add_block(1,15,0, dirrection_info={"right":true, "forward":true})
    Add_block(2,15,0, dirrection_info={"forward":true, "left":true})
    Add_block(3,15,0, dirrection_info={"back":true, "left":true})

    // ladder ====

    // 0 - up
    Add_block(0,4,0, dirrection_info={"up":true, "back":true,})
    Add_block(1,4,0, dirrection_info={"up":true, "right":true})
    Add_block(2,4,0, dirrection_info={"up":true, "forward":true})
    Add_block(3,4,0, dirrection_info={"up":true, "left":true})

    // 0 - down
    Add_block(0,5,0, dirrection_info={"down":true, "back":true,})
    Add_block(1,5,0, dirrection_info={"down":true, "right":true})
    Add_block(2,5,0, dirrection_info={"down":true, "forward":true})
    Add_block(3,5,0, dirrection_info={"down":true, "left":true})

    // 0 - both
    Add_block(0,6,0, dirrection_info={"up":true, "down":true, "back":true,})
    Add_block(1,6,0, dirrection_info={"up":true, "down":true, "right":true})
    Add_block(2,6,0, dirrection_info={"up":true, "down":true, "forward":true})
    Add_block(3,6,0, dirrection_info={"up":true, "down":true, "left":true})


    // 2 - up
    Add_block(0,7,0, dirrection_info={"up":true, "back":true, "forward":true,})
    Add_block(1,7,0, dirrection_info={"up":true, "right":true, "left":true,})
    Add_block(2,7,0, dirrection_info={"up":true, "forward":true, "back":true,})
    Add_block(3,7,0, dirrection_info={"up":true, "left":true, "right":true,})

    // 2 - down
    Add_block(0,8,0, dirrection_info={"down":true, "back":true, "forward":true,})
    Add_block(1,8,0, dirrection_info={"down":true, "right":true, "left":true,})
    Add_block(2,8,0, dirrection_info={"down":true, "forward":true, "back":true,})
    Add_block(3,8,0, dirrection_info={"down":true, "left":true, "right":true,})

    // 2 - both
    Add_block(0,9,0, dirrection_info={"up":true, "down":true, "back":true, "forward":true,})
    Add_block(1,9,0, dirrection_info={"up":true, "down":true, "right":true, "left":true,})
    Add_block(2,9,0, dirrection_info={"up":true, "down":true, "forward":true, "back":true,})
    Add_block(3,9,0, dirrection_info={"up":true, "down":true, "left":true, "right":true,})

    // 3 - up
    Add_block(0,10,0, dirrection_info={"up":true, "back":true, "right":true, "forward":true,})
    Add_block(1,10,0, dirrection_info={"up":true, "right":true, "forward":true, "left":true,})
    Add_block(2,10,0, dirrection_info={"up":true, "forward":true, "left":true, "back":true,})
    Add_block(3,10,0, dirrection_info={"up":true, "left":true, "back":true, "right":true,})

    // 3 - down
    Add_block(0,11,0, dirrection_info={"down":true, "back":true, "right":true, "forward":true,})
    Add_block(1,11,0, dirrection_info={"down":true, "right":true, "forward":true, "left":true,})
    Add_block(2,11,0, dirrection_info={"down":true, "forward":true, "left":true, "back":true,})
    Add_block(3,11,0, dirrection_info={"down":true, "left":true, "back":true, "right":true,})

    // 3 - both
    Add_block(0,12,0, dirrection_info={"up":true, "down":true, "back":true, "right":true, "forward":true,})
    Add_block(1,12,0, dirrection_info={"up":true, "down":true, "right":true, "forward":true, "left":true,})
    Add_block(2,12,0, dirrection_info={"up":true, "down":true, "forward":true, "left":true, "back":true,})
    Add_block(3,12,0, dirrection_info={"up":true, "down":true, "left":true, "back":true, "right":true,})

    // 4
    Add_block(0,13,0, dirrection_info={"up":true, "back":true, "right":true, "forward":true, "left":true,})
    Add_block(1,13,0, dirrection_info={"down":true, "back":true, "right":true, "forward":true, "left":true,})
    Add_block(2,13,0, dirrection_info={"up":true, "down":true, "back":true, "right":true, "forward":true, "left":true,})

    // turn - up
    Add_block(0,16,0, dirrection_info={"up":true, "back":true, "right":true})
    Add_block(1,16,0, dirrection_info={"up":true, "right":true, "forward":true})
    Add_block(2,16,0, dirrection_info={"up":true, "forward":true, "left":true})
    Add_block(3,16,0, dirrection_info={"up":true, "left":true, "back":true})

    // turn - down
    Add_block(0,17,0, dirrection_info={"down":true, "back":true, "right":true})
    Add_block(1,17,0, dirrection_info={"down":true, "right":true, "forward":true})
    Add_block(2,17,0, dirrection_info={"down":true, "forward":true, "left":true})
    Add_block(3,17,0, dirrection_info={"down":true, "left":true, "back":true})

    // turn - both
    Add_block(0,18,0, dirrection_info={"up":true, "down":true, "back":true, "right":true})
    Add_block(1,18,0, dirrection_info={"up":true, "down":true, "right":true, "forward":true})
    Add_block(2,18,0, dirrection_info={"up":true, "down":true, "forward":true, "left":true})
    Add_block(3,18,0, dirrection_info={"up":true, "down":true, "left":true, "back":true})

    console.log("Map_Info: ", Map_Info)
}

function MakeMapInfo_Random(steps=10){
    Map_Info = {}

    let last_x = 0
    let last_y = 0
    let last_z = 0

    let cur_x = 0
    let cur_y = 0
    let cur_z = 0

    for (let i=0; i<steps; i++){
        console.log("MakeMapInfo_Random(), current i: ", i, " =================")

        let moved_any = false

        let moved_back = false
        let moved_right = false
        let moved_forward = false
        let moved_left = false
        let moved_up = false
        let moved_down = false

        if (i != 0){
            let rand_move

            if (i > 1){
                rand_move = GetRandomInt(0, 2)
            }
            else{
                rand_move = GetRandomInt(0, 1)
            }

            if (rand_move == 0){
                if (GetRandomInt(0, 1) == 0){
                    cur_x += 1
                    moved_right = true
                    moved_any = true
                }
                else {
                    cur_x -= 1
                    moved_left = true
                    moved_any = true
                }
            }
            else if (rand_move == 1){
                if (GetRandomInt(0, 1) == 0){
                    cur_y += 1
                    moved_back = true
                    moved_any = true
                }
                else {
                    cur_y -= 1
                    moved_forward = true
                    moved_any = true
                }
            }
            else{
                if (GetRandomInt(0, 1) == 0){
                    cur_z += 1
                    moved_up = true
                    moved_any = true
                }
                else {
                    cur_z -= 1
                    moved_down = true
                    moved_any = true
                }
            }

            // if x or y under 0

            if (cur_x < 0){
                cur_x = 0
                moved_left = false
                console.log("x under 0, going back")
            }

            if (cur_y < 0){
                cur_y = 0
                moved_forward = false
                console.log("y under 0, going back")
            }
        }

        if (last_x == cur_x && last_y == cur_y && last_z == cur_z){continue}

        //  Adding

        Add_block(cur_x,cur_y,cur_z, 
        dirrection_info={
            "back":moved_forward,
            "right":moved_left,
            "forward":moved_back,
            "left":moved_right,
            "up":moved_down,
            "down":moved_up,
        })

        if (i > 0 && (last_x != cur_x || last_y != cur_y || last_z != cur_z)){
            console.log("-> UPDATING LAST", GetName_FromPosition(last_x,last_y,last_z))
            console.log("moved: ","back: ", moved_back, "right: ", moved_right,"forward: ", moved_forward,"left: ", moved_left,"up: ", moved_up,"down: ", moved_down,)
            
            Add_block(last_x,last_y,last_z, 
            dirrection_info={
                "back":moved_back,
                "right":moved_right,
                "forward":moved_forward,
                "left":moved_left,
                "up":moved_up,
                "down":moved_down,
            })
        }


        last_x = cur_x
        last_y = cur_y
        last_z = cur_z
    }

    console.log("FINAL LENGTH: ", Object.keys(Map_Info).length)

    if (Object.keys(Map_Info).length < steps / 2){
        console.log("MakeMapInfo_Random, NOT ENOUGH LENGTH, MAKING ANOTHER ONE")
        MakeMapInfo_Random(steps)
    }
    else {
        console.log("MakeMapInfo_Random, FINISHED ", steps)
    }
}

function MakeExit(){
    keys = Object.keys(Map_Info)

    exit_name = keys[Math.floor(Math.random() * keys.length)];

    if (exit_name == "0_0_0"){
        MakeExit()
        return
    }

    console.log("exit: ", exit_name)
}

function Get_SpaceImage(dirrection_info){

    let image = ""
    let rotation_z = 0

    let dirrection_keys = Object.keys(dirrection_info)

    let opened_sides = []
    let ladder = "none"

    for (let i=0; i<dirrection_keys.length; i++){
        let key = dirrection_keys[i]
        let key_info = dirrection_info[key]
        if (key != "up" && key != "down" && key_info == true){
            // console.log("found opening")

            opened_sides.push(key)
        }

        if ( (key == "up" && dirrection_info[key]==true && ladder != "none") || (key == "down" && dirrection_info[key]==true && ladder != "none")){
            ladder = "both"
            // console.log("setting ladder to both")
        }
        else if(key == "up" && dirrection_info[key]==true){
            ladder = "up"
            // console.log("setting ladder to up")
        }
        else if(key == "down" && dirrection_info[key]==true){
            ladder = "down"
            // console.log("setting ladder to down")
        }
    }

    let len = opened_sides.length

    if (len == 0){
        image = "pipe_0"
        rotation_z = 0
    }
    //  1
    else if (len == 1 && opened_sides.includes("back")){
        image = "pipe_1"
        rotation_z = 0
    }
    else if (len == 1 && opened_sides.includes("right")){
        image = "pipe_1"
        rotation_z = -90
    }
    else if (len == 1 && opened_sides.includes("forward")){
        image = "pipe_1"
        rotation_z = -180
    }
    else if (len == 1 && opened_sides.includes("left")){
        image = "pipe_1"
        rotation_z = -270
    }
    // 2
    else if (len == 2 && opened_sides.includes("back") && opened_sides.includes("forward")){
        image = "pipe_2"
        rotation_z = 0
    }
    else if (len == 2 && opened_sides.includes("right") && opened_sides.includes("left")){
        image = "pipe_2"
        rotation_z = -90
    }

    // turn

    else if (len == 2 && opened_sides.includes("back") && opened_sides.includes("right")){
        image = "pipe_turn"
        rotation_z = 0
    }
    else if (len == 2 && opened_sides.includes("right") && opened_sides.includes("forward")){
        image = "pipe_turn"
        rotation_z = -90
    }
    else if (len == 2 && opened_sides.includes("forward") && opened_sides.includes("left")){
        image = "pipe_turn"
        rotation_z = -180
    }
    else if (len == 2 && opened_sides.includes("left") && opened_sides.includes("back")){
        image = "pipe_turn"
        rotation_z = -270
    }

    // 3
    else if (len == 3 && opened_sides.includes("back") && opened_sides.includes("right") && opened_sides.includes("forward")){
        image = "pipe_3"
        rotation_z = 0
    }
    else if (len == 3 && opened_sides.includes("right") && opened_sides.includes("forward") && opened_sides.includes("left")){
        image = "pipe_3"
        rotation_z = -90
    }
    else if (len == 3 && opened_sides.includes("forward") && opened_sides.includes("left") && opened_sides.includes("back")){
        image = "pipe_3"
        rotation_z = -180
    }
    else if (len == 3 && opened_sides.includes("left") && opened_sides.includes("back") && opened_sides.includes("right")){
        image = "pipe_3"
        rotation_z = -270
    }
    // 4
    else if (len == 4){
        image = "pipe_4"
    }
    // error
    else{
        console.log("ERROR: opened_sides didnt include any of options, ", opened_sides)
    }


    //ladder adding
    if (ladder == "up"){
        image += "_ladder_up"
    }
    else if (ladder == "down"){
        image += "_ladder_down"
    }
    if (ladder == "both"){
        image += "_ladder_both"
    }

    // console.log("opened_sides: ", opened_sides)

    return {
        "image" : image,
        "rotation_z" : rotation_z,
    }
}

function DrawMap(){

    console.log("Drawing...")

    map_container.innerHTML = ""

    let keys = Object.keys(Map_Info)

    for (let i=0; i<keys.length; i++){
        space = Map_Info[keys[i]]

        // console.log("space: ", space)

        if (space["z"] != current_z){
            // console.log("space not in z: ", space["z"]); 
            continue}
        
        // console.log("drawing ", keys[i])

        space_imageinfo = Get_SpaceImage(space["dirrection_info"])
        
        if (keys[i] == exit_name){
            map_container.innerHTML += `

                <div id="${keys[i]}" class="map_block exit_block" style="top:${tile_size * space["y"]}px; left:${tile_size * space["x"]}px;">
                    <img src="images/${space_imageinfo["image"]}.png" style="transform: rotate(${space_imageinfo["rotation_z"]}deg);">
                </div>

            `
        }

        else {
            map_container.innerHTML += `

                <div id="${keys[i]}" class="map_block" style="top:${tile_size * space["y"]}px; left:${tile_size * space["x"]}px;">
                    <img src="images/${space_imageinfo["image"]}.png" style="transform: rotate(${space_imageinfo["rotation_z"]}deg);">
                </div>

            `
        }
    }

    map_container.innerHTML += `

            <div class="map_plr" style="top:${tile_size * plr_y}px; left:${tile_size * plr_x}px;">
            </div>

        `

    ReloadLabels()
    console.log("Drawing finished")
}


function StartUp(){
    level += 1
    plr_x = 0
    plr_y = 0
    plr_z = 0
    current_z = 0

    MakeMapInfo_Random(Math.floor(map_size * Math.pow(2, level)))
    MakeExit()
    DrawMap()
}


document.addEventListener("keydown", function(event) {
    if (event.code === "KeyW") {
        ChangeY(-1)
    }
    else if (event.code === "KeyS") {
        ChangeY(1)
    }
    else if (event.code === "KeyA") {
        ChangeX(-1)
    }
    else if (event.code === "KeyD") {
        ChangeX(1)
    }
    else if (event.code === "KeyE") {
        ChangeZ(1)
    }
    else if (event.code === "KeyQ") {
        ChangeZ(-1)
    }
    else if (event.code === "Space") {
        ExitPress()
    }
})