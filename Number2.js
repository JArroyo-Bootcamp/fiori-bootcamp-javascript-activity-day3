var height = 5;
var pattern = "";
var i = 0;

while (i < height){
  var n = 0;
  while (n <= 1) {
    pattern += " ";
    n++;
  }
  n = height;
  while (n > i){
    pattern += "*";
    n--;
  }
  i++;
  pattern += "\n";
}

console.log(pattern);
