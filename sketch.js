//sounds
let orbDance;
let beat;
let melOne;
let circleColor;


//webcam function
let video;
let handPose;
let hands = [];
let sound2;
async function setup() {
  createCanvas(windowWidth, windowHeight);
  colorMode(HSB, 360, 100, 100, 100); // alpha is 0-100 now
  orbDance = new MusicOrb(width / 2, height / 2);
  beat = await loadSound("basicBeat.wav");
  melOne = await loadSound("melody1.wav");
  sound2 = await loadSound ("yes.wav");

  video = createCapture(VIDEO);
  video.size(640, 480);
  video.hide();
  handPose = await ml5.handPose();
  handPose.detectStart(video, gotHands);
}

function draw() {
  background(0, 0, 5, 10); // once, at the top, with alpha for trails
  fill (10,90);
  push ();
  translate (300, 0)
  for (let i = 0; i < 200; i += 20) {
      stroke(i + 10, 50, 60);
      fill (247, 77, 134,30);
      bezier(mouseX-i/0.26, i, 40, 410, 70, 30, 70 - i /.4, mouseX-i/ 0.09);
  }
  pop();

    if (hands.length > 0) {
      let fingerX = hands[0].index_finger_tip.x;
      let fingerY = hands[0].index_finger_tip.y;
      let thumbX = hands[0].thumb_tip.x;
      let thumbY = hands[0].thumb_tip.y;
      if (dist(fingerX,fingerY,thumbX,thumbY) <30 && !sound2.isPlaying()){
        sound2.play();       
      }
      // let circleColor = color (random(200,400)), you only gave it one parameter, so it just flickers between black and white 
      let circleColor = color (random(0,360), 245, 238)
      noStroke();
      if (dist(fingerX,fingerY,thumbX,thumbY)<30){
        fill (circleColor);
      }
      // fill(90, 247, 243);
      circle(fingerX, fingerY, 20);
      // fill(220);
      circle(thumbX, thumbY, 20);
    } 
  orbDance.update();
  orbDance.display();  
}

function gotHands(results) {
  hands = results;
}

function keyPressed() {
  if (key === " ") {
    if (beat.isPlaying()) {
      beat.stop();
    } else {
      beat.play();
    }
    return false; // stops the page from scrolling
  }
}

class MusicOrb {
  constructor(startX, startY) {
    this.x = startX;
    this.y = startY;
  }

  update() {
    // noise() is called every frame so the orb actually drifts
    this.x = width / 2 + (noise(frameCount * 0.01) - 0.5) * 300;
    this.y = height / 2 + (noise(frameCount * 0.01 + 100) - 0.5) * 200;
  }

  display() {
    let discColor = map(mouseX, 0, width, 0, 360);

    push();
    noFill();
    strokeWeight(0.5);
    stroke(discColor, 80, 100);

    for (let radius = 200; radius < 700; radius += 4) {
      circle(this.x, this.y, radius);
    }

    // far right of the canvas triggers the melody
    if (discColor > 300 && !melOne.isPlaying()) {
      melOne.play();
    }
    pop();
  }

class MusicOrb {
  constructor(startX, startY) {
    this.x = startX;
    this.y = startY;
  }

  update() {
    // noise() is called every frame so the orb actually drifts
    this.x = width / 2 + (noise(frameCount * 0.01) - 0.5) * 300;
    this.y = height / 2 + (noise(frameCount * 0.01 + 100) - 0.5) * 200;
  }

  display() {
    let discColor = map(mouseX, 0, width, 0, 360);

    push();
    noFill();
    strokeWeight(0.5);
    stroke(discColor, 80, 100);

    for (let radius = 200; radius < 700; radius += 4) {
      circle(this.x, this.y, radius);
    }

    // far right of the canvas triggers the melody
    if (discColor > 300 && !melOne.isPlaying()) {
      melOne.play();
    }
    pop();
  }
}