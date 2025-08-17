

function kamenFunction() {


    let hello = alert(`Добро пожаловать на наш сайт! Сейчас будет игра в камень , ножницы и бумага`)

    let select = prompt(`Введите камень , ножницы или бумага`).toLowerCase()

    const options = ["камень", "ножницы", "бумага"]

    let random = Math.floor(Math.random() * options.length)

    let randomComputer = options[random]

    if (select === randomComputer) {

        alert(`Ничья компьтер и вы выбрали одно и то же (${randomComputer})`)
        alert(`Что-бы играть еще раз выберите игру ниже :)`)


    } else if ((select === "камень" && randomComputer === "ножницы") ||
        (select === "ножницы" && randomComputer === "бумага") ||
        (select === "бумага" && randomComputer === "камень")) {

        alert(`Вы выиграли компьтер выбрал ${randomComputer}`)
        alert(`Что-бы играть еще раз выберите игру ниже :)`)

    } else if ((select === `бумага` && randomComputer === `ножницы`) ||
        (select === `камень` && randomComputer === `бумага`) ||
        (select === `ножницы` && randomComputer === `камень`)) {

        alert(`Вы проиграли компьтер выбрал ${randomComputer}`)
        alert(`Что-бы играть еще раз выберите игру ниже :)`)

    } else {

        alert(`Походу вы что-то ввели неправильно вводите камень , ножницы или бумага!`)
        alert(` Чтобы заново играть нажмите на кнопку "Камень , ножницы бумага"`)

    }
}

function randomFunction() {
    let hello = alert(`Привет! Сейчас будет игра отгадай число от 0 до 10`)

    let randomGameSelect = +prompt(`Угадайте число от 0 до 10 `)

    let randomNumber = Math.round(Math.random() * 10)

    if (randomGameSelect === randomNumber) {
        alert(`Поздравляем вы угадали число! Загадонное число было: ${randomNumber}`)
        alert(`Попробовать еще раз можете выбрав игру ниже :)`)
    } else if (randomGameSelect >= 11) {
        alert(`Походу вы что то неправильно ввели вводите число от 0 до 10`)
        alert(`Попробовать еще раз можете выбрав игру ниже :)`)
    } else if (randomGameSelect != randomNumber) {
        alert(`К соажлению вы не угадали число :( . Загадонное число было: ${randomNumber}`)
        alert(`Попробовать еще раз можете выбрав игру ниже :)`)


    }
}


function orelFunction() {

    let orelReshkaHello = alert(`Привет! Сейчас будет игра орел и решка угадайте какое выпадет`)

    let orelReshkaSelect = prompt(`Выберите орел/решка`).toLowerCase()

    let orelReshkaOptions = ["орел", "решка"]


    let orelReshkaRandom = Math.floor(Math.random() * 2)


    let orelReshkaIndex = orelReshkaOptions[orelReshkaRandom]

    if (orelReshkaSelect === orelReshkaIndex) {
        alert(`Поздравляем вы угадали выпал: ${orelReshkaIndex}`)
    } else if (orelReshkaSelect != orelReshkaIndex) {
        alert(`Вы не угадали выпало: ${orelReshkaIndex}`)
    } else {
        alert(`Похоже вы что то неправильно ввели введите орел/решка`)
    }

}