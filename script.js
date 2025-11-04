const month = document.querySelector('#month');
const week = document.querySelector('#week');
const day = document.querySelector('#day');
const year = document.querySelector('#year');

window.addEventListener('DOMContentLoaded', () => {
    const date = new Date();
    console.log(date);
    
    year.textContent = date.getFullYear();
    day.textContent = date.getDate();
    month.textContent = date.toLocaleString('en-US', {month: 'long'});
    week.textContent = date.toLocaleString('en-US', {weekday: 'long'})
})