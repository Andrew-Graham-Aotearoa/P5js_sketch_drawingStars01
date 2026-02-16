function setup() {
  createCanvas(windowWidth, windowHeight);
  pixelDensity(1);
}

//   clear();

function draw() {
  //clear();
  //when mouse button is pressed
  if (mouseIsPressed === true) {
    stroke("purple");
  } else {
    stroke("pink");
  }
  noFill();
  strokeWeight(5);
  ellipse(mouseX, mouseY, 20, 10);

  //sun, top rhs
  fill(202, 190, 229);
  stroke(244, 212, 216);
  strokeWeight(20);
  circle(width - 200, height - (height - 65), 100);

  //Ground
  fill(255, 192, 203, 100);
  stroke(48, 45, 133, 100);
  strokeWeight(10);
  rect(145, 710, 550, 50, 5, 5, 5);

  fill(255);
  textSize(55);
  text("🔥", width - 300, 700);
  text("✨", width - 250, 250);

  noLoop();
}
