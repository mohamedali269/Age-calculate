const inputs = [...document.querySelectorAll(".card__input")];
const btnSubmit = document.querySelector(".card__button");

const isValidDay = (day)=>{
    const d = Number(day);
    return (!isNaN(d) && d > 0 && d <= 31);    
}

const isValidMonth = (month)=>{
    const m = Number(month);
    return (!isNaN(m) && m > 0 && m <= 12);    
}

const isValidYear = (year)=>{
    const y = Number(year);
    const currentYear = new Date().getFullYear(); 
    return !isNaN(y) && y > 0 && y <= currentYear;
}
const isValidDate = ( yearEle,monthEle,dayEle)=>{
    let isValid = true ;
    const day = Number(dayEle.value);
    const month = Number(monthEle.value);
    const year = Number(yearEle.value);
    const birthDate = new Date(year , month-1 , day);
    if(isValidDay(day)){
       
         dayEle.classList.remove('card__input--error');
    } else {
        isValid = false;
         dayEle.classList.add('card__input--error');
    } 
     if(isValidMonth(month)){
         monthEle.classList.remove('card__input--error');
    } else {
        isValid = false;
         monthEle.classList.add('card__input--error');
    } 
    if(isValidYear(year)){
         yearEle.classList.remove('card__input--error');
    } else {
        isValid = false;
         yearEle.classList.add('card__input--error');
    } 

    if(day != birthDate.getDate()
         || month-1 != birthDate.getMonth() ||
         year != birthDate.getFullYear() )
    {
        isValid = false;
        dayEle.classList.add('card__input--error');
    }

    return isValid;
}

const  calcYear= (year , month , day )=>{
  
    const currentDate = new Date();
    const birthDate = new Date(year , month - 1 , day);
    const countDay = currentDate.getDate() - birthDate.getDate();
    const countMonth = currentDate.getMonth() - birthDate.getMonth();
    let totalYears = currentDate.getFullYear() - birthDate.getFullYear(); 
    
  if(countMonth < 0 || (countMonth === 0 && countDay < 0)){
    totalYears -= 1;
  }

    return totalYears;

}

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

