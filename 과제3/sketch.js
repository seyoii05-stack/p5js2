let eyeOffset = 0;
let cheekAlpha = 120;
let phoneY = 0;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(245, 240, 230);

  // 머리 (뒤)
  fill(20);
  ellipse(300, 180, 240, 300);

  // 얼굴 
  fill(255, 230, 210);
  noStroke();
  ellipse(300, 170, 180, 180);

  // 앞머리 
  fill(20);
  beginShape();
  vertex(210, 160);
  vertex(230, 100);
  vertex(260, 80);
  vertex(300, 80);
  vertex(340, 80);
  vertex(370, 100);
  vertex(390, 160);
  vertex(360, 150);
  vertex(330, 165);
  vertex(300, 160);
  vertex(270, 165);
  vertex(240, 150);
  endShape(CLOSE);

  // 머리 길게
  fill(20);
  rect(205, 250, 40, 140, 20);
  rect(355, 250, 40, 140, 20);

  // 눈 (마우스 따라 이동)
  fill(0);
  ellipse(260 + (mouseX-300)/50, 180 + eyeOffset, 20, 25 - eyeOffset);
  ellipse(340 + (mouseX-300)/50, 180 + eyeOffset, 20, 25 - eyeOffset);

  // 눈 하이라이트
  fill(255);
  ellipse(255 + (mouseX-300)/50, 175, 5, 5);
  ellipse(335 + (mouseX-300)/50, 175, 5, 5);

  // 코
  stroke(150);
  line(300, 190, 300, 210);

  // 입 (키보드 입력 시 변화)
  noFill();
  stroke(200, 80, 100);
  if (keyIsPressed) {
    arc(300, 230, 50, 30, 0, PI);
  } else {
    arc(300, 225, 40, 20, 0, PI);
  }

  // 볼 (마우스 클릭 시 변화)
  if (mouseIsPressed) {
    cheekAlpha = 200;
  } else {
    cheekAlpha = 120;
  }

  noStroke();
  fill(255, 180, 180, cheekAlpha);
  ellipse(240, 210, 35, 25);
  ellipse(360, 210, 35, 25);

  // 목
  fill(255, 230, 210);
  rect(285, 250, 30, 50);

  // 옷
  fill(255);
  rect(240, 290, 120, 100);

  // 소매
  fill(255);
  rect(360, 300, 50, 20);

  // 팔
  fill(255, 230, 210);
  rect(400, 305, 25, 15);

  // 손
  ellipse(420, 312, 20, 20);

  // 핸드폰 (흔들림)
  phoneY = sin(frameCount * 0.1) * 5;
  fill(200);
  rect(430, 280 + phoneY, 35, 60, 8);
  fill(150);
  ellipse(447, 320 + phoneY, 12, 12);

  // 커피컵
  fill(180, 140, 100);
  ellipse(300, 360, 50, 30);
  fill(120, 80, 50);
  rect(275, 360, 50, 40);

  // 빨대
  stroke(0);
  line(300, 350, 300, 320);

  // 목걸이
  noFill();
  stroke(0);
  arc(300, 270, 50, 30, 0, PI);

  // GIF 저장 (처음 실행 시)
  if (frameCount == 1) {
    saveGif('character', 5);
  }
}