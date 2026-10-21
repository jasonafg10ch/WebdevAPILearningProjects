const currentEl = document.getElementById('current')
const previousEl= document.getElementById('previous')
const keys=document.querySelector('.keys')

let current='0';
let previous='';
let operator=null;
let overwrite=false;

function updateDisplay() {
  currentEl.textContent=current;
  previousEl.textContent=operator ? `${previous} ${operator}` : '';
}

function appendNumber (n){
    if (current==='Error') clearAll();
    if (overwrite){
        current='0';
        overwrite=false;
    }

    if (n==='.' && current.includes('.')) return;
    current = current === '0' && n!=='.'? n:current+n;
}

function chooseOperator(op){
    if (current === 'Error') return;
    if (operator && !overwrite) calculate();
    previous = current;
    operator=op;
    overwrite=true;
}

function calculate(){
    if (!operator) return;
    const a = parseFloat(previous);
    const b = parseFloat(current);
    let result;

    switch (operator){
        case '+': result=a+b; break;
        case '-': result=a-b; break;
        case 'x': result=a*b; break;
        case '/': result= b==0 ? null:a/b ; break;
    }

    current = result == null ? 'Error' : String(parseFloat(result.toFixed(10)));
    operator=null;
    previous='';
    overwrite=true;
}

function clearAll(){
    current='0';
    previous='';
    operator= null;
    overwrite=false;
}

function deleteLast(){
    if (overwrite || current ==='Error') return;
    current = current.slice(0,-1) || '0';
}

keys.addEventListener('click',(e)=> {
    const btn = e.target.closest('button');
    if (!btn) return;

    const { number, operator: op, action } = btn.dataset;

    if (number !== undefined) appendNumber(number);
    else if (op) chooseOperator(op);
    else if (action === 'equals') calculate();
    else if (action === 'clear') clearAll();
    else if (action === 'delete') deleteLast();

  updateDisplay();
});

updateDisplay();

