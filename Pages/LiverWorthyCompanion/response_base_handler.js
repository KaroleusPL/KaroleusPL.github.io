function GetRespond(responds){
    let res = responds[Math.floor(Math.random() * responds.length)];
    
    return typeof res === "function" ? res() : res; // if function then run it but if its text then just return it
}

function GetCompatibility(words_array, key_words){
    let score = 0

    for (let i=0; i<words_array.length; i++){
        let word = words_array[i]

        for (let j=0; j<key_words.length; j++){
            let key_word = key_words[j]
            
            let points = Get_Compatibility_OfWords(word,key_word)
            
            if (IsLessValueWord(word)){
                points /= 2
            }

            score += points
        }

    }

    let score_words = score / words_array.length 
    let score_keys = score / key_words.length  

    return ((score_words + score_keys) / 2) * 100
}

function Get_Compatibility_OfWords(word_1,word_2){
    var valid = 0
    var invalid = 0

    var longer_word = ChooseLonger(word_1, word_2)

    // console.log("AAAA: ", longer_word.length)
    // console.log("AAAA: ", longer_word)

    for (let i=0; i<longer_word.length; i++){

        if (HaveIndex(word_1, i) && HaveIndex(word_2, i)){
            if (word_1[i] == word_2[i]){
                valid += 1
            }
            else{
                invalid += 1
            }
        }
        else{
            invalid += 1
        }
    }

    // console.log("VALID: ", valid)
    // console.log("INVALID: ", invalid)

    if (invalid == 0){
        return 2
    }
    else{
        return RoundTo_2(valid / (valid + invalid))
    }

}

Get_Compatibility_OfWords("Sex", "sex")

function GetResponse(entered_sentence){
    let words = entered_sentence.toLowerCase().replace(/[^a-ząćęłńóśźżA-ZĄĆĘŁŃÓŚŹŻ0-9\s-]/g, "").split(/\s+/)
    let to_return = "Sorry, I didn't find respond for words you gave to me :c"

    console.log("words: ", words)

    let the_keys = Object.keys(RespondBase)
    //console.log("the_keys: ", the_keys)

    let most_compatibility_key = -1
    let most_compatibility_level = 0

    for (let i=0; i<the_keys.length; i++){
        let key = the_keys[i]
        //console.log("key: ", key)
        //console.log("key_words: ", RespondBase[key]["key_words"])

        let cur_comp = GetCompatibility(words, RespondBase[key]["key_words"])
        //console.log("cur_key: ", key)
        //console.log("cur_comp: ", cur_comp)
        if (cur_comp >= 10 && cur_comp > most_compatibility_level){
            most_compatibility_key = key
            most_compatibility_level = cur_comp
        }
    }

    if (most_compatibility_key != -1){
        to_return = `
            ${GetRespond(RespondBase[most_compatibility_key]["responds"])}
        `

        let execute_function = RespondBase[most_compatibility_key]["Function"]
        if (execute_function){
            setTimeout(function(){
                execute_function["function"]()
            }, execute_function["timeout"])
        }
    }

    
    return [to_return, parseInt(most_compatibility_level)]
}

function Display_Responses(){

    let return_html = ``

    let keys = Object.keys(RespondBase)

    return_html += `
            <tr>
            <td> <b>NAME</b> </rd>
            <td> <b>KEY WORDS</b> </rd>
            </tr>
        `

    for (let i=0; i<keys.length; i++){

        let key = keys[i]
        let respond = RespondBase[key]
        if (respond["DONTSHOW"]){continue}
        
        return_html += `
            <tr>
            <td>${key}</rd>
            <td>
        `

        for (let i_key=0; i_key<respond["key_words"].length; i_key++){
            return_html += `${respond["key_words"][i_key]}, `

        }
        
        
        return_html += `</td></tr>`
    }

    return return_html  

}