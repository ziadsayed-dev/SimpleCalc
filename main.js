let nums = document.querySelectorAll('.typing')
let operators =  document.querySelectorAll('.operator')
let result = document.querySelector('.result')
let total = document.querySelector('.total')
let del = document.querySelector('.delete')
let num1 = ""
let num2 = ""
let operator = ""
nums.forEach((num) => {
    num.addEventListener("click", () => {
                if (operator === "") {
                    num1 += num.innerHTML
                    result.innerHTML = num1
        }else {
            num2 += num.innerHTML
            result.innerHTML = num2
        }

    })
});
operators.forEach((op) => {
op.addEventListener("click", ()=> {
        operator = op.innerHTML
    })
})


total.addEventListener("click", ()=> {
    if (operator === "/") {
        opResult = Number(num1) / Number(num2)
        result.innerHTML = opResult
    }
    if (operator === "X") {
        opResult = Number(num1) * Number(num2)
        result.innerHTML = opResult
    }
    if (operator === "+") {
        opResult = Number(num1) + Number(num2)
        result.innerHTML = opResult
    }
    if (operator === "-") {
        opResult = Number(num1) - Number(num2)
        result.innerHTML = opResult
    }
    if( result.innerHTML.length > 5) {
        result.style.fontSize = "2em" 
    }else {
        result.style.fontSize = "5em"
    }
})

del.addEventListener('click', ()=> {
    result.innerHTML = ""
    num1 = ""
    num2 = ""
    operator = ""
    total = ""
})


// let button = document.querySelector(".button")
// let text = document.querySelector(".taskText")
// let tasks = document.querySelector(".tasks")

// button.addEventListener("click", () => {
//     let taskText = text.value
//     console.log(taskText)
//     let li = document.createElement('li')
//     li.innerHTML = taskText;
//     tasks.appendChild(li)
    
//     text.value = ""
// })

