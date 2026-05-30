function setup() {
  createCanvas(600, 400);
  noStroke();
  colorMode(RGB);
}

function draw() {
  // 배경 색이 시간에 따라 변함
  let bgR = 220 + sin(frameCount * 0.02) * 20;
  let bgG = 230 + sin(frameCount * 0.03) * 15;
  let bgB = 240 + cos(frameCount * 0.02) * 20;
  background(bgR, bgG, bgB);

  // 배경 사각형
  fill(220, 240, 255);
  rect(150, 200, 300, 400);

  fill(255, 230, 200);
  rect(450, 200, 300, 400);
  rect(0, 200, 150, 400);

  // 밤하늘
  fill(0);
  rect(0, 0, 600, 200);

  // 별 반짝임
  let starSize = 20 + sin(frameCount * 0.1) * 5;

  fill(255, 200, 0);
  circle(80, 60, starSize);
  circle(140, 100, starSize + 10);
  circle(200, 60, starSize);
  circle(500, 80, starSize);
  circle(540, 120, starSize);

  // 얼굴 좌우 움직임
  let moveX = sin(frameCount * 0.03) * 20;

  // 얼굴 색 변화
  let faceColor = color(
    255,
    170 + sin(frameCount * 0.05) * 20,
    200 + cos(frameCount * 0.05) * 20
  );

  // 몸 크기 변화
  let bodySize = 160 + sin(frameCount * 0.04) * 10;

  // 얼굴
  fill(faceColor);
  ellipse(300 + moveX, 200, 200, 180);

  // 귀
  ellipse(230 + moveX, 120, 60, 60);
  ellipse(370 + moveX, 120, 60, 60);

  fill(255);
  ellipse(230 + moveX, 120, 30, 30);
  ellipse(370 + moveX, 120, 30, 30);

  // 눈 깜빡임
  let eyeHeight = 20 + sin(frameCount * 0.2) * 10;

  fill(0);
  ellipse(270 + moveX, 190, 15, eyeHeight);
  ellipse(330 + moveX, 190, 15, eyeHeight);

  // 코
  fill(120, 60, 80);
  ellipse(300 + moveX, 215, 35, 25);

  // 입
  noFill();
  stroke(0);
  arc(300 + moveX, 235, 40, 10, 0, PI);

  noStroke();

  // 몸
  fill(faceColor);
  ellipse(300 + moveX, 330, bodySize, 120);

  // 팔 흔들림
  let armMove = sin(frameCount * 0.08) * 15;

  ellipse(390 + armMove + moveX, 290, 100, 40);
  ellipse(210 - armMove + moveX, 290, 100, 40);

  // 발
  ellipse(260 + moveX, 380, 60, 30);
  ellipse(340 + moveX, 380, 60, 30);
  
  //GIF 저장용
    if (frameCount == 1) {
    saveGif('character', 5);
  }
  
}

