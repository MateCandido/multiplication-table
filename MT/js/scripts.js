// seleção de elementos
const multiForm = document.querySelector('#multi-form');
const numInput = document.querySelector('#number');
const multiplicationInput = document.querySelector('#multiplicator');
const multiplicationTable = document.querySelector('#multiplication-operations');
const col = document.querySelector('.col');

// função para gerar a tabuada
const creatTable = (num, mult) => {
    multiplicationTable.innerHTML = '';
    for (let i = 1; i <= mult; i++) {
        const operation = col.cloneNode(true);
        operation.innerText = `${num} x ${i} = ${num * i}`;
        multiplicationTable.appendChild(operation);
    }
}

// eventos
multiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const firstNumber = +numInput.value;
    const multiplicator = +multiplicationInput.value;

    creatTable(firstNumber, multiplicator);
    numInput.value = '';
    multiplicationInput.value = '';
});