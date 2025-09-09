function quadraticFormula(a, b, c) {
  if (a === 0) "not a quadratic equation";
  let d = b ** 2 - 4 * a * c;
  let x;

  if (d > 0) {
    x = `${(-b - d ** 0.5) / 2 * a} or ${(-b + d ** 0.5) / 2 * a} `
    
  }else if (d < 0) {
   let i = -b / 2 * a
   let r = (-d)**0.5 / 2 * a
   x = `${i - r} or ${i + r}`
 
  }else{
    x = `${-b / 2 * a}`
     
  }

  
  return x;
}
console.log(quadraticFormula(1, 4, 5));
