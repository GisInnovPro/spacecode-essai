let count = 0;
const button = document.querySelector('#go');

button.addEventListener('click', () => {
  count++;
  button.textContent = `Clicked ${count} times`;
  console.log('click', count);
});
confetti({particleCount:200});
console.log(42);