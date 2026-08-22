import {isValidDate} from "./validat/validat.js";
import {calcYear} from "./service/calculator.js";

const inputs = [...document.querySelectorAll(".card__input")];
const btnSubmit = document.querySelector(".card__button");



const clickHandler = ()=>{
    const inputDay = document.querySelector('#day');
    const inputMonth = document.querySelector('#month');
    const inputYear = document.querySelector('#year');
    const spanResult = document.querySelector('#result');
    if(!isValidDate(inputYear ,inputMonth,inputDay)){
        spanResult.textContent = "--";
        return ;
    }
spanResult.textContent = calcYear(
    Number(inputYear.value),
    Number(inputMonth.value),
    Number(inputDay.value)
  );
}

btnSubmit.addEventListener("click" , ()=>{
    clickHandler();
})

inputs.forEach((input) => {
  input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') clickHandler();
  });
});

