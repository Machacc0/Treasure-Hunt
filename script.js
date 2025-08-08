/* VARIABLES */
let enterButton;
let a1Button;
let a2Button;
let b1Button;
let b2Button;
let c1Button;
let c2Button;
let screen = 0;
let backgroundMusic;

/* PRELOAD LOADS FILES */
function preload(){
  backgroundImg = loadImage('assets/cave.jpg');
  secgroundImg = loadImage('assets/cave2.jpg');
  thirgroundImg = loadImage('assets/cave3.jpg');
  fougroundImg = loadImage('assets/cave4.jpg');
  fifgroundImg = loadImage('assets/cave5.jpg');
  sixgroundImg = loadImage('assets/cave6.jpg');
  sevgroundImg = loadImage('assets/cave7.jpg');
  eigroundImg = loadImage('assets/cave8.jpg');
  
  // Load background music (add your music file to the assets folder)
  backgroundMusic = loadSound('assets/background-music.mp3');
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
    
    // Start background music when game begins
    if (!backgroundMusic.isPlaying()) {
      backgroundMusic.loop(); // This will make the music repeat continuously
      backgroundMusic.setVolume(0.3); // Set volume (0.0 to 1.0)
    }
    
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
  } else if (screen == 3) {
    if (c1Button.mouse.presses()) {
      showScreen6();
      screen = 6;
    }else if (c2Button.mouse.presses()) {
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

function showScreen6() {
  image(sevgroundImg, 0, 0, width, height);
  textSize(20);
  fill('#fdd946ff');
   text("As the left star lever clicks, an altar rised from \nbelow the ground in front of them. On it shown a \nhuge gem, the Heart of Elira appears. You have found the \ntreasure! You hold the Heart in the center of the crew. It \nglows brighter with every hand that touches it. The cave opens, \nthe ocean welcomes you back! \n[Hope wasn't found. It was built together.] \nGOOD ENDING ",
       width/2,
       height/2 - 70);
   // Move extra buttons off screen
   c1Button.pos = { x: -100, y: -100 };
   c2Button.pos = { x: -150, y: -150 };

}
function showScreen7() {
  image(eigroundImg, 0, 0, width, height);
  textSize(20);
  fill('red');
   text("You have pulled the coin-marked lever, the crystals dim. \nGold pours from the ceiling of the rocks but melted \nlike was as it touches you. Your crew screams as the \nfloor gives away. \nBAD ENDING: Blinded by Greed",
       width/2,
       height/2 - 70);
   // Move extra buttons off screen
   c1Button.pos = { x: -100, y: -100 };
   c2Button.pos = { x: -150, y: -150 };
}

function showScreen5() {
  image(sixgroundImg, 0, 0, width, height);
  textSize(20);
  text("As you step into the tunnel, there seems \nto be stones blocking your path ahead. You have no \nchioce but to trace back to the begining. \nTRY AGAIN.",
        width/2,
        height/2 - 70);
  // Move extra buttons off screen
  a1Button.pos = { x: -200, y: -200 };
  a2Button.pos = { x: -50, y: -50 };
  
}