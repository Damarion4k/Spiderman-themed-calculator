alert("With great power there must also come great responsibiliy!!!");

let current = '0';
  let previous = null;
  let operator = null;
  let justEvaluated = false;

  const displayEl = document.getElementById('display');
  const historyEl = document.getElementById('history');

  function render(){
    displayEl.textContent = current;
    historyEl.textContent = previous !== null && operator
      ? `${previous} ${operator}`
      : '\u00A0';
  }

  function inputDigit(d){
    if(justEvaluated){
      current = '0';
      justEvaluated = false;
    }
    if(d === '.' && current.includes('.')) return;
    current = (current === '0' && d !== '.') ? d : current + d;
    render();
  }

  function clearAll(){
    current = '0';
    previous = null;
    operator = null;
    justEvaluated = false;
    render();
  }

  function backspace(){
    current = current.length > 1 ? current.slice(0, -1) : '0';
    render();
  }

  function toggleSign(){
    if(current === '0') return;
    current = current.startsWith('-') ? current.slice(1) : '-' + current;
    render();
  }

  function compute(a, op, b){
    switch(op){
      case '+': return a + b;
      case '-': return a - b;
      case 'x': return a * b;
      case '/': return b === 0 ? NaN : a / b;
      default: return b;
    }
  }

  function chooseOp(op){
    if(op && !justEvaluated){
      previous = compute(parseFloat(previous), operator, parseFloat(current));
      current = String(roundClean(previous));
    } else {
      previous = current;
    }
    operator = op;
    current = '0';
    justEvaluated = false;
    render();
  }

  function equals(){
    if(operator === null) return;
    const result = compute(parseFloat(previous), operator, parseFloat(current));
    current = Number.isNaN(result) ? 'ERR' : String(roundClean(result));
    previous = null;
    op = null;
    justEvaluated = true;
    render();
  }

  function roundClean(n){
    return Math.round(n * 1e10) / 1e10;
  }

  // keyboard support
  window.addEventListener('keydown', (e) => {
    if(/[0-9.]/.test(e.key)) inputDigit(e.key);
    else if(['+','-','*','/'].includes(e.key)){
      const map = {'+':'+','-':'-','*':'x','/':'÷'};
      chooseOp(map[e.key]);
    }
    else if(e.key === 'Enter' || e.key === '=') equals();
    else if(e.key === 'Backspace') backspace();
    else if(e.key === 'Escape') clearAll();
  });

  render();