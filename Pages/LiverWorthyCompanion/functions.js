function HaveIndex(array, index){
    if (array.length >= index){
        return true
    }
    
    return false
}

function ChooseLonger(array_1, array_2){
    if (array_1.length >= array_2.length){
        return array_1
    }

    return array_2
}

function RoundTo_2(number){
    return Math.round(number * 100) / 100
}