let trex, trexRunningAnimation, ground, groundImage, obstacle, obs1img, obs2img, obs3img, obs4img, obsGrp, cloud, cldGrp, cloudImage, trexCollided, gameOver, gameOverImage, restart, restartImage, dieSound, jumpSound, sun, sunImg
let score = 0
let gameState = `play`


function preload() {
  sunImg = loadImage("sun.png")

  // trexRunningAnimation = loadAnimation(`trex_1.png`, `trex_2.png`, `trex_3.png`)
  trexRunningAnimation = loadAnimation(`new1.png`, `new3.png`, `new4.png`)
  trexCollided = loadAnimation("trex_collided.png")

  groundImage = loadImage(`ground.png`)

  cloudImage = loadImage(`cloud.png`)

  obs1img = loadImage("obstacle1.png")
  obs2img = loadImage("obstacle2.png")
  obs3img = loadImage("obstacle3.png")
  obs4img = loadImage("obstacle4.png")

  jumpSound = loadSound("jump.mp3")
  dieSound = loadSound("die.mp3")

  gameOverImage = loadImage("gameOver.png")

  restartImage = loadImage("restart.png")
}


function setup() {
  createCanvas(windowWidth, windowHeight)
  console.log(width, height)

  // work with the sun
  sun = createSprite(width - 200, 200)
  sun.addImage(sunImg)
  sun.scale = 0.2
  // work with the trex
  trex = createSprite((width / 2) - 700, height / 2)
  trex.addAnimation(`running`, trexRunningAnimation)
  trex.scale = 2
  // trex.debug = true
  trex.setCollider("circle", 0, 0, 20)

  // groups
  cldGrp = createGroup()
  obsGrp = createGroup()

  // work with the ground
  ground = createSprite(width / 2, height - 100, width, 100)
  ground.velocityX = -40
  ground.addImage(groundImage)

  gameOver = createSprite(width / 2, height / 2)
  gameOver.addImage(gameOverImage)
  gameOver.visible = false

  restart = createSprite(width / 2, (height / 2) + 100)
  restart.addImage(restartImage)
  restart.scale = 0.3
  restart.visible = false
}

function spawnClouds() {
  if (frameCount % 150 == 0) {
    cloud = createSprite(width + 100, Math.round(random(10, 150)), 20, 30)

    cldGrp.add(cloud)

    cloud.lifetime = 650
    cloud.addImage(cloudImage)
    cloud.velocityX = -3
  }
}

function spawnObstacles() {
  if (frameCount % 90 == 0) {
    obstacle = createSprite(width, height - 230)

    obstacle.debug = false

    obstacle.setCollider("circle", 0, 0, 50)


    obstacle.velocityX = -16

    obstacle.scale = 0.7

    obsGrp.add(obstacle)

    trex.depth = obstacle.depth + 1

    obstacle.lifetime = 300
    // console.log(`depth` + trex.depth + `,` + obstacle.depth)

    let randomNum = Math.round(random(1, 4))

    console.log(randomNum)

    // console.log("this is random num" + randomNum)
    if (randomNum == 1) {
      obstacle.addImage(obs1img)
      obstacle.scale = 0.7
    }

    if (randomNum == 2) {
      obstacle.addImage(obs2img)
      //  obstacle.y = height - 270
    }

    if (randomNum == 3) {
      obstacle.addImage(obs3img)
      obstacle.scale = 0.4
      obstacle.y = height - 285
    }

    if (randomNum == 4) {
      obstacle.addImage(obs4img)
      obstacle.scale = 0.4
      obstacle.y = height - 285
    }

  }
}

function draw() {
  background(`lightBlue`)

  // console.log(trex.y)

  // adding gravity
  trex.velocityY = trex.velocityY + 0.8
  trex.collide(ground)

  console.log(gameState)

  if (gameState == "play") {
    // reset the ground
    // console.log(`this is x position`, ground.x)
    if ((keyDown("space") && trex.y > 580) || (touches.length > 0 && trex.y > 580)) {
      trex.velocityY = -20
      jumpSound.play()
      touches = []
    }

    if (ground.x < 500) {
      ground.x = width / 2
    }

    spawnClouds()
    spawnObstacles()

    if (trex.isTouching(obsGrp)) {
      gameState = "end"
    }
  } else {
    ground.velocityX = 0
    trex.addAnimation(`collided`, trexCollided)
    trex.scale = 0.3
    trex.y = trex.y - 20

    obsGrp.setVelocityXEach(0)
    cldGrp.setVelocityXEach(0)
    obsGrp.setLifetimeEach(-1)
    cldGrp.setLifetimeEach(-1)

    gameOver.visible = true

    restart.visible = true

    trex.changeAnimation("collided")

    if (mousePressedOver(restart)) {
      location.reload(true)
    }
  }

  drawSprites()
}
