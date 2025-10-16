nome = document.getElementById('nome');
type1 = document.getElementById('type1');
btn = document.getElementById('submitBtn');
ab1 = document.getElementById('aboutme');
result = document.getElementById('result');

function displayText() {
    result.innerHTML = `Hello ${nome.value}, you are a ${type1.value}. Welcome to our site!`;
}




