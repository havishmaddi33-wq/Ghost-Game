var bg,tower_img;
var ghost,ghost_img;
var doors,doors_img;
var climber,climber_img;
var invisible_border;
var gamestate="play";
var score=0;
function preload(){
 tower_img=loadImage("tower.png");
 ghost_img=loadImage("ghost-standing.png");
 doors_img=loadImage("door.png");
 climber_img=loadImage("climber.png");
}

function setup(){
  createCanvas(600,600);
  bg=createSprite(300,600);
  ghost=createSprite(300,300);
  bg.addImage("tower",tower_img);
  bg.scale=1.1;
  ghost.addImage("ghostguy",ghost_img);
  ghost.scale=0.35;
  climbergroup=new Group();
  doorsgroup=new Group();
  invisible_bordergroup =new Group();
}

function draw(){
  background(0);
  
if(gamestate=="play"){
  if(frameCount%3==0){
    score=score+1;
  } 
  drawSprites();
  fill("white");
  textSize(15);
  text("Score:"+score,520,20);
  bg.velocityY=3;
  ghost.velocityY+=1;
  if(bg.y>600){
    bg.y=300;
  }
    spawnDoors()
  if(keyDown("space")){
    ghost.velocityY=-11;
  }
  if(keyDown("left")){
    ghost.x-=5;
  }
  if(keyDown("right")){
    ghost.x+=5;
  }
  if(climbergroup.isTouching(ghost)){
    ghost.velocityY=0;
  }
    if(invisible_bordergroup.isTouching(ghost)||ghost.y>600){
   gamestate="end"
  }
}
     
  
    if(gamestate=="end"){
    background("black")
   textSize(25);
   fill("white");
text("GAMEOVER",250,300); 
    textSize(20);
   fill("white");
text("Press r to restart",250,330);
    if(keyDown("r")){
      gamestate="play";
      score=0;
      ghost.x=300;
      ghost.y=300;
    }
    }
}
function spawnDoors(){
  if(frameCount%100==0){
  invisible_border=createSprite(400,60,100,20);
  invisible_border.visible=false;
  climber=createSprite(400,40);
  climber.addImage("floor",climber_img);
  doors=createSprite(400,-20);
  doors.x=Math.round(random(100,500));
  doors.addImage("door",doors_img);
  doors.velocityY=3;
  climber.velocityY=doors.velocityY;
  invisible_border.velocityY=doors.velocityY; 
  invisible_border.x=doors.x;
  climber.x=doors.x;
  climber.depth=doors.depth+1;
  ghost.depth=doors.depth+1; 
  climbergroup.add(climber);
  doorsgroup.add(doors);
  invisible_bordergroup.add(invisible_border);
  }
  
}