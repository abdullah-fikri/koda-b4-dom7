const button = document.getElementById("btn")
const tea = document.getElementById("tea")
const coffe = document.getElementById("coffe")
const empty = document.getElementById("empty")

let klik = 0
button.addEventListener("click", ()=>{
    klik++

    if(klik === 1){
        empty.style.backgroundColor = "brown"
        empty.textContent = "coffe"
    }else if(klik === 2){
        coffe.style.backgroundColor = "white"
        coffe.textContent = ""
    }else if(klik === 3){
        coffe.style.backgroundColor = "green"
        coffe.textContent = "tea"
    }else if(klik === 4){
        tea.style.backgroundColor = "white"
         tea.textContent = ""
    }else if(klik === 5){
        tea.style.backgroundColor = "brown"
        tea.textContent = "coffe"
    }else if(klik === 6){
        empty.style.backgroundColor = "white"
        empty.textContent = ""
    }
    else {
        klik = 0
    }


    
    // if(empty.textContent === ""){
    //     empty.textContent = "tea"
    // }else if(empty.textContent === "tea"){
    //     tea.textContent = ""
    //     tea.textContent = "coffe"
    //     coffe.textContent = ""
    //     empty.textContent = ""
    //     coffe.textContent = "tea"
    // }

   
})

