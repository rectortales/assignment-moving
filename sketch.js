let posx, posy, mySize;
function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
background('cyan');

posx = width/2;
posY = height/2;
mySize = 100;

}

function draw() {
background('cyan');
stroke('orange')
  strokeWeight(0.5);
  Fill(200,80,15,130);
  circle(posx,posy,mySize);
  noFill();
  circle(posx,posy,mySize/2);
  posx = posx+1;
  posy = posx-1;
}
