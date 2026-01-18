# 🧘 FitSyn Yoga AI

**Your Intelligent AI-Powered Yoga Partner**

FitSyn Yoga AI is a modern, AI-powered yoga assistant that uses real-time pose detection to guide and correct your yoga practice. Built with TensorFlow PoseNet and ML5.js for accurate pose recognition.

![FitSyn Yoga AI](Yoga%20AI%20Medium.jpeg)

## ✨ Features

- **Real-Time Pose Detection** - AI analyzes your body position using TensorFlow PoseNet
- **Learn Mode** - Learn 6 yoga poses with 10-second guided holds
- **Practice Mode** - Challenge yourself with adjustable difficulty levels
- **Breathing Guide** - Synchronized breathing prompts during practice
- **Progress Tracking** - Track poses completed, time held, and accuracy
- **Session Statistics** - View your practice stats in real-time
- **Difficulty Levels** - Easy (5s), Medium (10s), Hard (30s) hold times
- **Premium Dark Theme** - Beautiful glassmorphism UI with particle effects

## 🧘‍♀️ Available Poses

1. **Mountain (Tadasana)** - Foundation pose for balance and posture
2. **Tree (Vrksasana)** - Balance and focus enhancement
3. **Downward Dog** - Full body stretch and strength
4. **Warrior I** - Strength and determination
5. **Warrior II** - Power and stability
6. **Chair (Utkatasana)** - Leg strength and endurance

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge)
- Webcam access

### Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/fitsyn-yoga-ai.git
   cd fitsyn-yoga-ai/YogaAI-main
   ```

2. Start a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # OR using Node.js
   npx serve .
   ```

3. Open `http://localhost:8000` in your browser

4. Allow camera access when prompted

## 🔧 Tech Stack

| Technology | Use |
|------------|-----|
| HTML5 | Structure |
| CSS3 | Styling with glassmorphism |
| JavaScript | Logic and animations |
| TensorFlow | Pose estimation engine |
| PoseNet | Pose detection model |
| ML5.js | Machine learning interface |
| p5.js | Canvas rendering |

## 📁 Project Structure

```
YogaAI-main/
├── index.html          # Landing page
├── learn.html          # Learn mode
├── practice.html       # Practice mode
├── about.html          # About page
├── philoYoga.html      # Philosophy page
├── instructionsLearn.html
├── instructionsPractice.html
├── style.css           # Main styles
├── main.js             # Particles & utilities
├── learn.js            # Learn mode logic
├── practice.js         # Practice mode logic
├── imgs/               # Assets
├── modelv2/            # ML model files
└── src/                # p5.js & ml5.js
```

## 🎨 Design Features

- **Dark Theme** - Premium dark gradient background
- **Glassmorphism** - Frosted glass effect on cards
- **Particle Effects** - Animated background particles
- **Smooth Animations** - Micro-interactions and transitions
- **Responsive Design** - Works on desktop and tablets

## 📝 Credits

- Original YogaAI concept by Divyata Gosai
- Enhanced and rebranded as FitSyn Yoga AI
- Icons from [Flaticon](https://www.flaticon.com/)
- Blobs from [Blob Maker](https://www.blobmaker.app/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**FitSyn Yoga AI** - Master your yoga practice with AI 🧘✨
