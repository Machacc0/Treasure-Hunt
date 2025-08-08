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
  secgroundImg = loadImage('assets/cave2.jpg');
  thirgroundImg = loadImage('assets/cave3.jpg');
  fougroundImg = loadImage('assets/cave4.jpg');
  fifgroundImg = loadImage('assets/cave5.jpg');
  sixgroundImg =loadImage('assets/cave6.jpg');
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
  c1Button = new Sprite(-50, -50);
  c2Button = new Sprite(-250, -250);
  d1Button = new Sprite(-25, -25);
  d2Button = new Sprite(-350, -350);
}

/* DRAW LOOP REPEATS */
function draw() {
  // Display enter button
  enterButton.w = 100;
  enterButton.h = 50;
  enterButton.collider = 'k';
  enterButton.color = '#fce688ff';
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
  } else if (screen == 5) {
    if (d1Button.mouse.presses()) {
      print('Display screen 6 - Left lever ending');
      showScreen6();
      screen = 6;
    } else if (d2Button.mouse.presses()) {
      print('Display screen 7 - Right lever ending');
      showScreen7();
      screen = 7;
    }
  }
    print(screen);

}
 
  
/* FUNCTIONS */
function showScreen1(){
  image(secgroundImg, 0, 0, width, height);
  fill('white');
  textSize(18);
  text('You and Your five comrades have entered the entrance of \nthe cave. Upon entering, there are two tunnels shown \nbefore you. The left tunnel is filled with smooth \nstones but eerily quiet, no light but your own. \nThe right tunnel filled with jagged rocks, glowing \nfaintly from crystals embedded in the walls. \nWhat will you choose?',
      width/2,
      height/2 - 70);
  enterButton.pos = {x: -100, y: -100};

  // Add A1 button
  a1Button.pos = {x: width/2 - 100, y: height/2 + 100};
  a1Button.w = 100;
  a1Button.h = 50;
  a1Button.collider = 'k';
  a1Button.color = '#0da195ff';
  a1Button.text = 'Left \nTunnel';

  // Add A2 button
  a2Button.pos = {x: width/2 + 100, y: height/2 + 100};
  a2Button.w = 100;
  a2Button.h = 50;
  a2Button.collider = 'k';
  a2Button.color = '#0da195ff';
  a2Button.text = 'Right \nTunnel';
}

function showScreen2() {
  image(thirgroundImg, 0, 0, width, height);
  textSize(18);
  text('The deeper you go, the quieter it get. You step into the \nstillness with smooth stones muffles every step you take. \nSuddently, the lanterns dim, strange writing appears on the walls, \nglowing faintly. Quoted, "The one with clean heart shall \nclaim the treasure that will be blessed upon you. Would you ignore \nthe comment and keep going along side your comrades or \ngoes alone, leaving them behind?"',
       width / 2,
       height / 2 - 80);
  // Move extra buttons off screen
  a1Button.pos = { x: -200, y: -200 };
  a2Button.pos = { x: -50, y: -50 };

  // Add b1 Button
  b1Button.pos = { x: width / 2 - 100, y: height / 2 + 100 };
  b1Button.w = 100;
  b1Button.h = 50;
  b1Button.collider = "k";
  b1Button.color = "#8a73cdff";
  b1Button.text = "Keep \nGoing";

  // Add b2 Button
  b2Button.pos = { x: width / 2 + 100, y: height / 2 + 100 };
  b2Button.w = 100;
  b2Button.h = 50;
  b2Button.collider = "k";
  b2Button.color = "#8a73cdff";
  b2Button.text = "Goes \nAlone";
}

function showScreen3() {
  image(fougroundImg, 0, 0, width, height);
  textSize(20);
  text("As you and your comrades kept going. A passages revealed \nitself lined with carvings of ships, storms and faces \nfilled with light. You have found the Heart \nof Elira, not gold, but a crystal pulsing with warmth. \nWhat would you do?", 
       width / 2, 
       height / 2 - 100);
   // Move extra buttons off screen
   b1Button.pos = { x: -100, y: -100 };
   b2Button.pos = { x: -150, y: -150 };

  // Add c1 Button
  c1Button.pos = { x: width / 2 - 100, y: height / 2 + 100 };
  c1Button.w = 100;
  c1Button.h = 50;
  c1Button.collider = "k";
  c1Button.color = "#3978b2ff";
  c1Button.text = "Left \nLever";

  // Add b2 Button
  c2Button.pos = { x: width / 2 + 100, y: height / 2 + 100 };
  c2Button.w = 100;
  c2Button.h = 50;
  c2Button.collider = "k";
  c2Button.color = "#3978b2ff";
  c2Button.text = "Right \nLever";
}

function showScreen4() {
  image(fifgroundImg, 0, 0, width, height);
  textSize(20);
  fill('red');
   text('You goes alone deeper into the cave without your comrades. \nThe ground shakes, and the stones came crumbling down your exit. \nA glowing lines of light shown before you, "Those who does \nnot have the heart shall be swallowed by the darkness."" You have \nbeen fallen into a deep pit with no way of getting out. \n BAD ENDING',
       width/2,
       height/2 - 70);
   // Move extra buttons off screen
   b1Button.pos = { x: -100, y: -100 };
   b2Button.pos = { x: -150, y: -150 };
}

function showScreen5() {
  image(sixgroundImg, 0, 0, width, height);
  textSize(20);
  text("The walls pulse with energy. Crystals flicker as you step \ninside. The path leads to a shimmering archway guarded \nby two stone statues. A riddle glows between them, \n'One path leads to treasure while the other to leads to ruin.' Two \nlever sits beneath the riddle. \nWich lever would you pull?",
        width/2,
        height/2 - 100);
  // Move extra buttons off screen
  a1Button.pos = { x: -200, y: -200 };
  a2Button.pos = { x: -50, y: -50 };

  // Add d1 Button
  d1Button.pos = { x: width / 2 - 100, y: height / 2 + 100 };
  d1Button.w = 100;
  d1Button.h = 50;
  d1Button.collider = "k";
  d1Button.color = "#3978b2ff";
  d1Button.text = "Left \nLever";

  // Add d2 Button
  d2Button.pos = { x: width / 2 + 100, y: height / 2 + 100 };
  d2Button.w = 100;
  d2Button.h = 50;
  d2Button.collider = "k";
  d2Button.color = "#3978b2ff";
  d2Button.text = "Right \nLever";
}

function showScreen6() {
  image(backgroundImg, 0, 0, width, height);
  fill('green');
  textSize(20);
  text('You pulled the left lever! The archway glows brighter, \nand the path ahead opens to reveal a chamber filled with \ngolden treasure and ancient artifacts. You and your comrades \nhave found the legendary treasure! \n GOOD ENDING - TREASURE FOUND!',
       width/2,
       height/2 - 50);
  // Move extra buttons off screen
  d1Button.pos = { x: -25, y: -25 };
  d2Button.pos = { x: -350, y: -350 };
}

function showScreen7() {
  image(backgroundImg, 0, 0, width, height);
  fill('red');
  textSize(20);
  text('You pulled the right lever! The ground begins to rumble \nviolently. The ceiling starts collapsing, and deadly spikes \nshoot out from the walls. You and your comrades are \ntrapped with no escape! \n BAD ENDING - TRAPPED FOREVER!',
       width/2,
       height/2 - 50);
  // Move extra buttons off screen
  d1Button.pos = { x: -25, y: -25 };
  d2Button.pos = { x: -350, y: -350 };
}