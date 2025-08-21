const colors = ["Blue", "Green", "Red", "Orange", "Violet", "Indigo", "Yellow"];
const o = ["th", "st", "nd", "rd"];

for (let i = 0; i < colors.length; i++) {
  let suffix;

  if (i === 0) {
    suffix = o[1];
  } else if (i === 1) {
    suffix = o[2]; 
  } else if (i === 2) {
    suffix = o[3]; 
  } else {
    suffix = o[0]; 
  }

  console.log((i + 1) + suffix + " choice is " + colors[i]);
}
