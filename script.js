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
  secgroundImg = loadImage('assets/exb.png');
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
    height / 2 - 120
  );

  // Additional text after welcome message
  fill('#FFFFFF');
  textSize(20);
  text(
    "Start your journey by adventuring through the \ntunnels of the cave. You're the captain of your \npirate ship along with five of your comrades. \nTogether you have entered a mysterious cave shown on \nyour map hoping to find the treasure.",
      width / 2,
      height / 2 - 40
  );

  // Create buttons for all screens
  enterButton = new Sprite(width/2, height/2+100);
  a1Button = new Sprite(-200, -200);
  a2Button = new Sprite(-50, -50);
  b1Button = new Sprite(-100, -100);
  b2Button = new Sprite(-150,-150);
}

/* DRAW LOOP REPEATS */
function draw() {
  // Display enter button
  enterButton.w = 100;
  enterButton.h = 50;
  enterButton.collider = 'k';
  enterButton.color = '#FFFFFF';
  enterButton.text = 'Start Your \nAdventure';
  enterButton.textSize = '14';


  // Check enter button
  if (enterButton.mouse.presses()) {
    print('pressed');
    showScreen1();
    screen = 1;
  }

  if (screen == 1) {
    if (a1Button.mouse.presses()) {
      print('Display screen 2');
      showScreen2();
      screen = 2;

    } else if (a2Button.mouse.presses()) {
      print('Display Screen 5');
      showScreen5();
      screen = 5;
    }

  } else if (screen == 2) {
    if (b1Button.mouse.presses()) {
      showScreen3();
      screen = 3;
    } else if (b2Button.mouse.presses()) {
      showScreen4();
      screen = 4;
    }
  }
    print(screen);

}
 
  
/* FUNCTIONS */
function showScreen1(){
  image(secgroundImg, 0, 0, width, height);
  
  text('You and Your Comrades have entered the entrance \nof the cave. There are two tunnels shown \nbefore you. Both seems to be the same. \nWhat will you choose?',
      width/2,
      height/2 - 100);
  enterButton.pos = {x: -100, y: -100};

  // Add A1 button
  a1Button.pos = {x: width/2 - 50, y: height/2 + 100};
  a1Button.w = 50;
  a1Button.h = 50;
  a1Button.collider = 'k';
  a1Button.color = 'plum';
  a1Button.text = 'A1';

  // Add A2 button
  a2Button.pos = {x: width/2 + 50, y: height/2 + 100};
  a2Button.w = 50;
  a2Button.h = 50;
  a2Button.collider = 'k';
  a2Button.color = 'plum';
  a2Button.text = 'A2';
}

function showScreen2() {
  background("palegreen");
  text('Welcome to screen 2. Make your second choice.',
       width / 2,
       height / 2 - 100);
  // Move extra buttons off screen
  a1Button.pos = { x: -200, y: -200 };
  a2Button.pos = { x: -50, y: -50 };

  // Add b1 Button
  b1Button.pos = { x: width / 2 - 50, y: height / 2 + 100 };
  b1Button.w = 50;
  b1Button.h = 50;
  b1Button.collider = "k";
  b1Button.color = "plum";
  b1Button.text = "B1";

  // Add b2 Button
  b2Button.pos = { x: width / 2 + 50, y: height / 2 + 100 };
  b2Button.w = 50;
  b2Button.h = 50;
  b2Button.collider = "k";
  b2Button.color = "plum";
  b2Button.text = "B2";
}

function showScreen3() {
  background("lavender");
  text("You hit an end point at Screen 3.", width / 2, height / 2 - 100);
   // Move extra buttons off screen
   b1Button.pos = { x: -100, y: -100 };
   b2Button.pos = { x: -150, y: -150 };
}

function showScreen4() {
  background("plum");
   text("You hit an end point at Screen 4.", width / 2, height / 2 - 100);
   // Move extra buttons off screen
   b1Button.pos = { x: -100, y: -100 };
   b2Button.pos = { x: -150, y: -150 };
}

function showScreen5() {
  background('lightgreen');
  text('You hit an end point at Screen 5.',
        width/2,
        height/2 - 100);
  // Move extra buttons off screen
  a1Button.pos = { x: -200, y: -200 };
  a2Button.pos = { x: -50, y: -50 };
}