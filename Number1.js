var number = 789;

if (number < 1 || number > 999){
  console.log("Out of range");
} else {
  var ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"];
  var teens = ["Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  var tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

  var result = "";

  //Hundreds
  if (number >= 100){
    var hundreds = Math.floor(number/100);
    result += ones[hundreds] + " Hundred"
    number = number % 100;
    if (number > 0) result += " ";
  }

  //Tens and Teens
  if (number >= 20){
    var tensDigit = Math.floor(number/10);
    result += tens[tensDigit];
    number = number % 10;
    if (number > 0) result += " ";
  } else if (number >= 10){
      result += teens[number - 10];
      number = 0;
  }
  
  //Ones
  if (number > 0){
    result += ones[number]
  }
    
  console.log(result)

}