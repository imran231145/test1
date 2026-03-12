// 1 задачи 

const regExp = /^\d+$/;

const containsOnlyDigits = (str) => {
    return regExp.test(str);
}

console.log(containsOnlyDigits("12345")); 
console.log(containsOnlyDigits("12a45")); 

// 2 задача 

const showMessage = () => {
    setInterval(() => {
        console.log("Прошла секунда");
    }, 1000);
}

showMessage();

// 3 задача 

const count = () => {
    let i = 1;

    const interval = setInterval(() => {
        console.log(i);
        i++;

        if (i > 10) {
            clearInterval(interval);
        }
    }, 1000);
}

count();

// 4 задача 

const box = document.querySelector("#box");

box.addEventListener("click", () => {
    box.classList.toggle("active");
});

// 5 задача 

const request = new XMLHttpRequest();

request.open("GET", "data.json");

request.setRequestHeader("Content-type", "application/json");

request.send();

request.onload = () => {
    const data = JSON.parse(request.response);
    console.log(data);
}