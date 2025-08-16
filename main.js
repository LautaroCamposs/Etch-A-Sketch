const btnInput = document.getElementById("btnInput");
const container = document.querySelector('.container');
const createCell = (n) => {
    container.innerHTML = ''
    let cellSize = 960/n
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const div = document.createElement("div");
            div.classList.add('cell');
            div.style.width = `${cellSize}px`;
            div.style.height = `${cellSize}px`;
            div.style.border = "1px solid #000";
            div.style.boxSizing = "border-box";
            container.appendChild(div);
            div.addEventListener('click', () => {
            div.style.backgroundColor = "#000"
});

        }



    }
}

btnInput.addEventListener('click',() => {
    let cellInput;
    while (true) {
        cellInput = parseInt(prompt('ingrese la cantidad de celdas que quiere ingresar (max 100 ) '));
        if (cellInput > 0 && cellInput <= 100) {
            break;
        }
    }
    createCell(cellInput);


})
createCell(16);

div.addEventListener('click', () => {
    div.style.backgroundColor = "#000"
});