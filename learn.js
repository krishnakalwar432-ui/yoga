// =====================================
// FitSyn Yoga AI - Learn Mode
// =====================================

let video;
let poseNet;
let pose;
let skeleton;
let posesArray = ['Mountain', 'Tree', 'Downward Dog', 'Warrior I', 'Warrior II', 'Chair'];
var imgArray = new Array();

var poseImage;

let yogi;
let poseLabel;

var targetLabel;
var errorCounter;
var iterationCounter;
var poseCounter;
var target;

var timeLeft;

function setup() {
  // Create canvas inside the video wrapper
  var wrapper = document.getElementById('video-wrapper');
  var canvas = createCanvas(640, 480);
  canvas.parent('video-wrapper');

  video = createCapture(VIDEO);
  video.hide();
  poseNet = ml5.poseNet(video, modelLoaded);
  poseNet.on('pose', gotPoses);

  // Preload images
  imgArray[0] = new Image();
  imgArray[0].src = 'imgs/mountain.svg';
  imgArray[1] = new Image();
  imgArray[1].src = 'imgs/tree.svg';
  imgArray[2] = new Image();
  imgArray[2].src = 'imgs/dog.svg';
  imgArray[3] = new Image();
  imgArray[3].src = 'imgs/warrior1.svg';
  imgArray[4] = new Image();
  imgArray[4].src = 'imgs/warrior2.svg';
  imgArray[5] = new Image();
  imgArray[5].src = 'imgs/chair.svg';

  poseCounter = 0;
  targetLabel = 1;
  target = posesArray[poseCounter];
  document.getElementById("poseName").textContent = target;
  timeLeft = 10;
  document.getElementById("time").textContent = "00:" + timeLeft;
  errorCounter = 0;
  iterationCounter = 0;

  // Update pose image
  if (document.getElementById("poseImg")) {
    document.getElementById("poseImg").src = imgArray[poseCounter].src;
  }

  // Update progress dots
  updateProgressDots();

  let options = {
    inputs: 34,
    outputs: 6,
    task: 'classification',
    debug: true
  }

  yogi = ml5.neuralNetwork(options);
  const modelInfo = {
    model: 'modelv2/model2.json',
    metadata: 'modelv2/model_meta2.json',
    weights: 'modelv2/model.weights2.bin',
  };
  yogi.load(modelInfo, yogiLoaded);
}

function yogiLoaded() {
  console.log("Model ready!");
  classifyPose();
}

function classifyPose() {
  if (pose) {
    let inputs = [];
    for (let i = 0; i < pose.keypoints.length; i++) {
      let x = pose.keypoints[i].position.x;
      let y = pose.keypoints[i].position.y;
      inputs.push(x);
      inputs.push(y);
    }
    yogi.classify(inputs, gotResult);
  } else {
    console.log("Pose not found");
    updateFeedback("Position yourself in frame...", "instruction");
    setTimeout(classifyPose, 100);
  }
}

function gotResult(error, results) {
  hideSparkle();

  if (results[0].confidence > 0.70) {
    console.log("Confidence");
    if (results[0].label == targetLabel.toString()) {
      console.log(targetLabel);
      iterationCounter = iterationCounter + 1;
      updateFeedback("Great form! Hold it...", "success");

      console.log(iterationCounter)

      if (iterationCounter == 10) {
        console.log("10 seconds complete!")
        iterationCounter = 0;
        nextPose();
      } else {
        console.log("counting down")
        timeLeft = timeLeft - 1;
        if (timeLeft < 10) {
          document.getElementById("time").textContent = "00:0" + timeLeft;
        } else {
          document.getElementById("time").textContent = "00:" + timeLeft;
        }
        setTimeout(classifyPose, 1000);
      }
    } else {
      errorCounter = errorCounter + 1;
      console.log("error");
      updateFeedback("Adjust your pose...", "instruction");

      if (errorCounter >= 4) {
        console.log("four errors - resetting");
        iterationCounter = 0;
        timeLeft = 10;
        if (timeLeft < 10) {
          document.getElementById("time").textContent = "00:0" + timeLeft;
        } else {
          document.getElementById("time").textContent = "00:" + timeLeft;
        }
        errorCounter = 0;
        updateFeedback("Timer reset. Try again!", "instruction");
        setTimeout(classifyPose, 100);
      } else {
        setTimeout(classifyPose, 100);
      }
    }
  } else {
    console.log("Low confidence - keep trying");
    updateFeedback("Move into position...", "instruction");
    setTimeout(classifyPose, 100);
  }
}


function gotPoses(poses) {
  if (poses.length > 0) {
    pose = poses[0].pose;
    skeleton = poses[0].skeleton;
  }
}

function modelLoaded() {
  // Hide loading screen
  var loadingScreen = document.getElementById("loading-screen");
  if (loadingScreen) {
    loadingScreen.classList.add('hidden');
  }
  console.log('poseNet ready');
  updateFeedback("AI ready! Get into position.", "success");
}

function draw() {
  push();
  translate(video.width, 0);
  scale(-1, 1);
  image(video, 0, 0, video.width, video.height);

  if (pose) {
    // Draw skeleton with new theme colors
    for (let i = 0; i < skeleton.length; i++) {
      let a = skeleton[i][0];
      let b = skeleton[i][1];
      strokeWeight(6);
      stroke(139, 92, 246); // Purple color
      line(a.position.x, a.position.y, b.position.x, b.position.y);
    }

    // Draw keypoints
    for (let i = 0; i < pose.keypoints.length; i++) {
      let x = pose.keypoints[i].position.x;
      let y = pose.keypoints[i].position.y;
      fill(6, 182, 212); // Cyan color
      noStroke();
      ellipse(x, y, 10, 10);
    }
  }
  pop();
}

function nextPose() {
  if (poseCounter >= 5) {
    // All poses completed!
    console.log("Well done, you have learnt all poses!");
    showSparkle();
    updateFeedback("🎉 Amazing! All poses completed!", "success");

    // Trigger celebration if available
    if (window.FitSyn && window.FitSyn.createConfetti) {
      window.FitSyn.createConfetti();
    }

    // Update session stats if available
    if (window.FitSyn && window.FitSyn.SessionStats) {
      window.FitSyn.SessionStats.incrementPose();
      window.FitSyn.SessionStats.newSession();
    }

    // Mark all dots as completed
    document.querySelectorAll('.progress-dot-circle').forEach(dot => {
      dot.classList.remove('active');
      dot.classList.add('completed');
    });

  } else {
    console.log("Well done, next pose!");
    showSparkle();
    updateFeedback("✨ Well done! Next pose...", "success");

    // Mark current as completed
    document.querySelector(`[data-pose="${poseCounter}"]`).classList.remove('active');
    document.querySelector(`[data-pose="${poseCounter}"]`).classList.add('completed');

    // Update session stats
    if (window.FitSyn && window.FitSyn.SessionStats) {
      window.FitSyn.SessionStats.incrementPose();
    }

    errorCounter = 0;
    iterationCounter = 0;
    poseCounter = poseCounter + 1;
    targetLabel = poseCounter + 1;

    console.log("next pose target label: " + targetLabel);
    target = posesArray[poseCounter];
    document.getElementById("poseName").textContent = target;

    // Update pose image
    if (document.getElementById("poseImg")) {
      document.getElementById("poseImg").src = imgArray[poseCounter].src;
    }

    // Update progress dots
    updateProgressDots();

    console.log("classifying again");
    timeLeft = 10;
    document.getElementById("time").textContent = "00:" + timeLeft;
    setTimeout(classifyPose, 4000);
  }
}

// Helper Functions
function updateFeedback(message, type) {
  var feedbackEl = document.getElementById("feedback");
  if (feedbackEl) {
    feedbackEl.textContent = message;
    feedbackEl.className = "feedback-text feedback-" + type;
  }
}

function showSparkle() {
  var sparkle = document.getElementById("sparkle");
  if (sparkle) {
    sparkle.classList.add('show');
  }
}

function hideSparkle() {
  var sparkle = document.getElementById("sparkle");
  if (sparkle) {
    sparkle.classList.remove('show');
  }
}

function updateProgressDots() {
  document.querySelectorAll('.progress-dot-circle').forEach((dot, index) => {
    dot.classList.remove('active');
    if (index < poseCounter) {
      dot.classList.add('completed');
    } else if (index === poseCounter) {
      dot.classList.add('active');
    }
  });
}
