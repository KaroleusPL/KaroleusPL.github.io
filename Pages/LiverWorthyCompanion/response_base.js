let responds_count = 0
let no_addons_responds_count = 0
let loaded_addons = 0
let loaded_addons_array = []

let less_value_key_words = [
    "i", "he", "she", "it", "we", "you", "they", 
    "a", "and", "or", "do", "does",
    "!", "?",
]

function IsLessValueWord(word){
    for (let i=0; i<less_value_key_words.length; i++){
        if (word == less_value_key_words[i]){
            return true
        }
    }

    return false
}

let RespondBase = {
}

function GetAddons_text(){
    let return_addons = ``
    console.log("loaded_addons_array_aaa: ", loaded_addons_array)
    for (let i=0; i<loaded_addons_array.length; i++){
        return_addons += `- ${loaded_addons_array[i]}, <br>`
    }

    return return_addons
}

function LoadAddon(dict, name, author="KaroleusPL"){
    console.log(`Loading addon ${name}, by ${author}...`)
    loaded_addons += 1

    let keys = Object.keys(dict)

    for (let i=0; i<keys.length; i++){
        // console.log(keys)

        let key = keys[i]

        if (!RespondBase[key]){
            RespondBase[key] = dict[key]
            RespondBase[key]["Addon"] = name
            RespondBase[key]["Author"] = author
        }
        else{
            console.log("ERROR: LoadAddon: key already in RespondBase, some in addon respond name repeated and it can't. ")
        }
    }

    responds_count = Object.keys(RespondBase).length
    console.log("Addon loaded! new length: ", Object.keys(RespondBase).length)

    loaded_addons_array.push(name)
}

console.log(Object.keys(RespondBase))
console.log(Object.keys(RespondBase).length)
no_addons_responds_count = Object.keys(RespondBase).length
responds_count = Object.keys(RespondBase).length

