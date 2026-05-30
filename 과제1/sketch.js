function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(240);
  
  fill(220,240,255);
  rect(150,200,300,400);
  fill(255,230,200);
  rect(450,200,300,400);
  rect(0,200,150,400);
  fill(0);
  rect(0,0,600,200);
  fill(255,200,0);
  circle(80,60,20);
  circle(140,100,30);
  circle(200,60,20);
  circle(500,80,20);
  circle(540,120,20);
  stroke(50);
  
  noStroke();
  fill(255,170,200);
  ellipse(300,200,200,180); //얼굴
  ellipse(230,120,60,60);
  ellipse(370,120,60,60);
  fill(255);
  ellipse(230,120,30,30);
  ellipse(370,120,30,30);//귀
  fill(0);
  ellipse(270,190,15,20);
  ellipse(330,190,15,20); //눈
  fill(120,60,80);
  ellipse(300,215,35,25);//코
  noFill();
  stroke(0);
  arc(300,235,40,10,0,PI); //입
  noStroke();
  fill(255,170,200);
  ellipse(300,330,160,120); //몸
  ellipse(390,290,100,40);
  ellipse(210,290,100,40); //팔
  ellipse(260,380,60,30);
  ellipse(340,380,60,30); //발
}