/*

1-10번 실습 과제
Discord DM으로 제출



1번.
function makeStars(n) {
  let stars="";
  for (let i=1; i<=n; i++) {
    stars = stars + "*";
  }
  return stars;
}
console.log(makeStars(5));



2번.
function makeNumberLine(n) {
  let Numbers="";

  for (let i=1; i<=n; i++) {
    if (i === 1) {
      Numbers = Numbers + i;
    } else {
      Numbers = Numbers + " " + i;
    }
  }
    return Numbers;
}   

console.log(makeNumberLine(5));



3번.
function makeVerticalStars(n) {
  let stars="";
  for (let i=1; i<=n; i++) {
    stars = stars + "*";
    console.log(stars);
  }
}
makeVerticalStars(5);



4번.
function makeSquare(n) {
  let squares = "";

  for (let i=1; i<=n; i++) {
    
    let horizontal = "";
    for (let j=1; j<=n; j++) {
      horizontal = horizontal +"*";
    }

    squares = squares + horizontal + "\n";
  }

  return squares;
}

console.log(makeSquare(5));



5번.
function makeRectangle(width, height) {
  let rectangle = "";
  
  for (let i=1; i<=height; i++) {
    
    let widthstars = "";
    
    for (let j=1; j<=width; j++) { 
      widthstars = widthstars + "*";
    }

    rectangle = rectangle + widthstars + "\n";
  }

  return rectangle;
};

console.log(makeRectangle(5, 3));



6번.
function makeTriangle(n) {

  let stars = "";
  
  for (i=1; i<=n; i++) {
    stars = stars + "*";
    console.log(stars)
  }
}

makeTriangle(5);



7번.
function makeReverseTriangle(n) {

  let triangle = "";

  for (let i=1; i<=n; i++) {
    let stars = "";
    
    for (let j=1; j<=(n-i+1); j++) {
      stars = stars + "*";
    }

  triangle = triangle + stars + "\n";
}

return triangle;
};

console.log(makeReverseTriangle(5));



8번.
function makeRightTriangle(n) {
  let triangle = "";

  for (let i=1; i<=n; i++) {
    triangle = triangle + " ".repeat(n-i) + "*".repeat(i) + "\n";
  }

  return triangle;
}

console.log(makeRightTriangle(5));



9번.
function makeNumberTriangle(n) {

  let triangle = "";

  for (let i=1; i<=n; i++){
    
    for (let j=1; j<=i; j++) {
      triangle = triangle + j;
    }
    triangle = triangle + "\n";
  }

  return triangle;
}

console.log(makeNumberTriangle(5));



10번.
function makeBorderSquare(n) {

  let line = "";

  for (let i=1; i<=n; i++) {

    if (i === 1 || i === n) {
      line = line + "*".repeat(n) + "\n";
    } else {
      line = line + "*" + " ".repeat(n-2) + "*" + "\n";
    }
  }

  return line;
}

console.log(makeBorderSquare(10));

*/