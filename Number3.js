var height = 5;
var pattern = "";

for (var i = 0; i <= height; i++){
  for (var n = 1; n <= height; n++){
    if (n == i || n == (height + 1 - i)){
      pattern += "*";
    }
    else{
      pattern += " ";
    }
  }
  pattern += "\n";
}

console.log(pattern);
