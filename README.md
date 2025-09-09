# Mindly - Habit Replacement Game

**🏆 Iowa State Ivy Business Hackathon Submission**

Transform your digital habits from scrolling into growth with Mindly, the world's first habit-replacement game.

## 🌸 What is Mindly?

Mindly is designed for that exact moment of weakness when you reach for your phone. Instead of mindlessly scrolling, you're met with your personal Mind Garden where you can:

- **Complete micro-challenges** in vocabulary, puzzles, breathing exercises, or journaling
- **Earn Essence** rewards for positive actions
- **Grow your garden** with beautiful flowers, trees, and wildlife
- **Build streaks** and track your progress

## 🚀 Features

### Core Gameplay Loop
1. **Focus Bloom** - Click the central bloom when you feel the urge to scroll
2. **Choose Challenge** - Pick from 4 types of 1-2 minute micro-challenges:
   - 📚 **Vocabulary**: Learn new words (60s, 3 essence)
   - 🧩 **Puzzles**: Solve spatial reasoning puzzles (45s, 4 essence)
   - 🧘 **Breathing**: Guided mindfulness exercises (60s, 2 essence)
   - 📝 **Journaling**: Daily reflection prompts (90s, 5 essence)
3. **Earn Essence** - Get immediate rewards for completion
4. **Grow Garden** - Use essence to plant flowers (5), trees (15), or wildlife (10)

### Progress Tracking
- **Streak System**: Build consecutive day streaks
- **Essence Counter**: Track your total rewards
- **Garden Growth**: Visual representation of your progress
- **Challenge History**: See your total completed challenges

## 🎮 How to Play

1. Open Mindly when you feel the urge to scroll
2. Click the glowing Focus Bloom in the center
3. Choose a micro-challenge that appeals to you
4. Complete it within the time limit
5. Earn essence and watch your garden grow!

## 💻 Development

### Getting Started
```bash
npm install
npm run dev
```

Visit `http://localhost:5174` to see the app.

### Tech Stack
- **React 18** with TypeScript
- **Vite** for fast development
- **CSS3** with modern animations and gradients
- **Local Storage** for progress persistence

### Project Structure
```
src/
├── components/
│   ├── MindGarden.tsx       # Main garden visualization
│   ├── FocusBloom.tsx       # Central interaction point
│   ├── ChallengeModal.tsx   # Challenge selection interface
│   ├── GardenItemComponent.tsx # Individual garden items
│   └── challenges/
│       ├── VocabularyChallenge.tsx
│       ├── PuzzleChallenge.tsx
│       ├── BreathingChallenge.tsx
│       └── JournalChallenge.tsx
├── types.ts                 # TypeScript interfaces
└── App.tsx                  # Main app component
```

## 🌱 Philosophy

**"Stop fighting your brain chemistry - partner with it."**

Instead of restricting access like traditional digital wellness apps, Mindly redirects your natural craving for stimulation into productive, growth-oriented activities. Each micro-challenge is designed to:

- Satisfy your need for immediate gratification
- Provide genuine learning or mindfulness benefits
- Build positive associations with productive activities
- Create beautiful visual progress in your garden

## 🎯 Impact

Transform 30 minutes of daily scrolling into:
- **182 hours per year** of learning and growth
- Improved vocabulary and problem-solving skills
- Better mindfulness and emotional awareness
- A beautiful digital garden representing your progress

## 🏆 Hackathon Details

This project was developed for the **Iowa State Ivy Business Hackathon** as an innovative solution to digital wellness and habit transformation. Our approach combines gamification, behavioral psychology, and instant gratification redirection to create a sustainable alternative to doom scrolling.

### Competition Focus
- **Problem**: Digital addiction and unproductive screen time
- **Solution**: Habit replacement through gamified micro-learning
- **Innovation**: First app to redirect rather than restrict phone usage impulses

---

**Ready to stop scrolling and start growing?** 🌸✨

*Developed for Iowa State Ivy Business Hackathon*