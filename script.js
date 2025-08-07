/* VARIABLES */
let enterButton;
let a1Button;
let a2Button;
let b1Button;
let b2Button;
let screen = 0;

/* PRELOAD LOADS FILES */
function preload(){
  backgroundImg = loadImage('assets/cave.jpg');

}

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(600,400);
  textAlign(CENTER);
  textSize(20);
  noStroke();

  // Set up the home screen
  image(backgroundImg, 0, 0, width, height);
  fill('#f1c232');
  textFont('Lobster');
  textStyle(BOLD);
  textSize(30);
  text(
    "Welcome to \nTreasure Hunting!",
    width / 2,
    height / 2 - 100
    
  );
  text(
    "Start your journey by adventuring your journey \nthrough the tunnels of the cave. You’re the captain of your pirate ship along with five of your comrades. Together you have entered to a mysterious cave shown on your map hoping to find the treasure.",
    width / 2 
    height / 2 - 200
  );
}

/* DRAW LOOP REPEATS */
function draw() {

}

/* FUNCTIONS */