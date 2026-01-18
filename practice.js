// =====================================
// FitSyn Yoga AI - Practice Mode
// =====================================

let video;
let poseNet;
let pose;
let skeleton;
let posesArray = ['Mountain Tadasana', 'Tree', 'Downward Dog', 'Warrior I', 'Warrior II', 'Chair'];

var poseImage;

let yogi;
let poseLabel;

var targetLabel;
var errorCounter;
var iterationCounter;
var poseCounter;
var target;

var timeLeft;
var holdTime;
var totalTimeHeld = 0;
var posesDone = 0;
var totalAttempts = 0;
var successfulAttempts = 0;

function setup() {
  // Get difficulty setting
  const difficulty = localStorage.getItem('fitsyn_difficulty') || 'medium';
  const holdTimes = { easy: 5, medium: 10, hard: 30 };
  holdTime = holdTimes[difficulty] || 10;

  // Create canvas inside the video wrapper
  var wrapper = document.getElementById('video-wrapper');
  var canvas = createCanvas(640, 480);
  canvas.parent('video-wrapper');

  video = createCapture(VIDEO);
  video.hide();
  poseNet = ml5.poseNet(video, modelLoaded);
  poseNet.on('pose', gotPoses);

  poseCounter = 0;
  targetLabel = 1;
  target = posesArray[poseCounter];
  document.getElementById("poseName").textContent = target;
  timeLeft = holdTime;
  updateTimerDisplay();
  errorCounter = 0;
  iterationCounter = 0;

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

  // Start breathing animation text
  startBreathingGuide();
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
  totalAttempts++;

  if (results[0].confidence > 0.70) {
    console.log("Confidence");
    if (results[0].label == targetLabel.toString()) {
      console.log(targetLabel);
      iterationCounter = iterationCounter + 1;
      successfulAttempts++;
      updateFeedback("Perfect! Keep holding...", "success");
      totalTimeHeld++;
      updateSessionStats();

      console.log(iterationCounter)

      if (iterationCounter >= holdTime) {
        console.log("Hold complete!");
        iterationCounter = 0;
        nextPose();
      } else {
        console.log("counting down");
        timeLeft = timeLeft - 1;
        updateTimerDisplay();
        setTimeout(classifyPose, 1000);
      }
    } else {
      errorCounter = errorCounter + 1;
      console.log("error");
      updateFeedback("Adjust your pose...", "instruction");

      if (errorCounter >= 4) {
        console.log("four errors - resetting");
        iterationCounter = 0;
        timeLeft = holdTime;
        updateTimerDisplay();
        errorCounter = 0;
        updateFeedback("Timer reset. Try again!", "instruction");
        setTimeout(classifyPose, 100);
      } else {
        setTimeout(classifyPose, 100);
      }
    }
  } else {
    console.log("Low confidence");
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
    // Draw skeleton with theme colors
    for (let i = 0; i < skeleton.length; i++) {
      let a = skeleton[i][0];
      let b = skeleton[i][1];
      strokeWeight(6);
      stroke(139, 92, 246); // Purple
      line(a.position.x, a.position.y, b.position.x, b.position.y);
    }

    // Draw keypoints
    for (let i = 0; i < pose.keypoints.length; i++) {
      let x = pose.keypoints[i].position.x;
      let y = pose.keypoints[i].position.y;
      fill(6, 182, 212); // Cyan
      noStroke();
      ellipse(x, y, 10, 10);
    }
  }
  pop();
}

function nextPose() {
  posesDone++;
  updateSessionStats();

  if (poseCounter >= 5) {
    // All poses completed!
    console.log("Well done, you have completed all poses!");
    showSparkle();
    updateFeedback("🎉 Amazing! All poses completed!", "success");

    // Trigger celebration
    if (window.FitSyn && window.FitSyn.createConfetti) {
      window.FitSyn.createConfetti();
    }

    // Update global stats
    if (window.FitSyn && window.FitSyn.SessionStats) {
      window.FitSyn.SessionStats.incrementPose();
      window.FitSyn.SessionStats.addTime(totalTimeHeld);
      window.FitSyn.SessionStats.newSession();
    }

  } else {
    console.log("Well done, next pose!");
    showSparkle();
    updateFeedback("✨ Excellent! Next pose...", "success");

    // Play success sound
    if (window.FitSyn && window.FitSyn.SoundManager) {
      window.FitSyn.SoundManager.play('complete');
    }

    errorCounter = 0;
    iterationCounter = 0;
    poseCounter = poseCounter + 1;
    targetLabel = poseCounter + 1;

    console.log("next pose target label: " + targetLabel);
    target = posesArray[poseCounter];
    document.getElementById("poseName").textContent = target;

    console.log("classifying again");
    timeLeft = holdTime;
    updateTimerDisplay();
    setTimeout(classifyPose, 4000);
  }
}

// Helper Functions
function updateTimerDisplay() {
  if (timeLeft < 10) {
    document.getElementById("time").textContent = "00:0" + timeLeft;
  } else {
    document.getElementById("time").textContent = "00:" + timeLeft;
  }
}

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

function updateSessionStats() {
  // Update poses done
  var posesDoneEl = document.getElementById("poses-done");
  if (posesDoneEl) {
    posesDoneEl.textContent = posesDone;
  }

  // Update total time
  var totalTimeEl = document.getElementById("total-time");
  if (totalTimeEl) {
    if (totalTimeHeld >= 60) {
      const mins = Math.floor(totalTimeHeld / 60);
      const secs = totalTimeHeld % 60;
      totalTimeEl.textContent = mins + "m " + secs + "s";
    } else {
      totalTimeEl.textContent = totalTimeHeld + "s";
    }
  }

  // Update accuracy
  var accuracyEl = document.getElementById("accuracy");
  if (accuracyEl && totalAttempts > 0) {
    const accuracy = Math.round((successfulAttempts / totalAttempts) * 100);
    accuracyEl.textContent = accuracy + "%";
  }
}

function startBreathingGuide() {
  const breathText = document.getElementById("breath-text");
  if (!breathText) return;

  const phases = ["Breathe In...", "Hold...", "Breathe Out...", "Hold..."];
  let phaseIndex = 0;

  setInterval(() => {
    breathText.textContent = phases[phaseIndex];
    phaseIndex = (phaseIndex + 1) % phases.length;
  }, 4000);
}
