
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

export {isValidDay , isValidMonth , isValidYear ,isValidDate};