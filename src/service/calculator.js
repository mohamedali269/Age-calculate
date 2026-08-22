export  const  calcYear = (year , month , day )=>{
  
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