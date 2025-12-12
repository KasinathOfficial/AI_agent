# Agent Lion 🦁 - 3D Interactive Talking Companion

A web-based 3D interactive website featuring a talking lion character built with Three.js and Web APIs.

## Features

- **3D Animated Lion**: A detailed 3D lion model rendered with Three.js
- **Voice Synthesis**: Text-to-speech functionality to make the lion speak
- **Voice Recognition**: Speech-to-text to communicate with the lion
- **Animations**: Multiple interactive animations (roar, jump, spin, walk)
- **Responsive Design**: Works on desktop and tablet devices
- **Interactive Controls**: Easy-to-use interface for interacting with Agent Lion

## Technologies Used

- **Three.js**: 3D graphics library for creating the 3D lion and scene
- **Web Speech API**: Browser-native speech recognition and synthesis
- **Web Audio API**: For custom sound effects (roar)
- **HTML5/CSS3/JavaScript**: Frontend technologies

## Getting Started

### Prerequisites

- A modern web browser with support for:
  - WebGL (for Three.js)
  - Web Speech API (Chrome, Edge, Safari recommended)
  - Web Audio API

### Installation

1. Clone the repository
```bash
git clone https://github.com/KasinathOfficial/AI_agent.git
cd agent-lion-3d
```

2. Start a local server
```bash
# Using Python 3
python3 -m http.server 8000

# Or using Python 2
python -m SimpleHTTPServer 8000

# Or using Node.js (if you have http-server installed)
npx http-server
```

3. Open your browser and navigate to:
```
http://localhost:8000
```

## How to Use

### Speaking with Agent Lion

1. **Type Text**: Enter any message in the text area
2. **Click "Speak"**: The lion will speak your message
3. **Use Presets**: Click quick phrase buttons for common expressions
4. **Keyboard Shortcut**: Press `Ctrl+Enter` to make the lion speak

### Voice Interaction

1. **Click "Listen"**: The lion will listen to what you say
2. **Speak Clearly**: Say something when prompted
3. **Agent Lion Responds**: Your speech will be converted to text and the lion will repeat it

### Animations

- **Roar**: Make the lion roar with mouth movement
- **Jump**: The lion jumps in the air
- **Spin**: The lion spins around
- **Walk**: The lion walks forward and backward

## File Structure

```
agent-lion-3d/
├── index.html          # Main HTML file
├── styles.css          # Styling and responsive design
├── package.json        # Project metadata
├── README.md          # This file
├── .gitignore         # Git ignore file
└── js/
    ├── lion.js        # 3D Lion model and animations
    ├── scene.js       # Three.js scene setup and rendering
    └── interactions.js # User interactions and speech handling
```

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Three.js (3D) | ✓ | ✓ | ✓ | ✓ |
| Speech Synthesis | ✓ | ✓ | ✓ | ✓ |
| Speech Recognition | ✓ | ✗ | ✓ | ✓ |
| Web Audio API | ✓ | ✓ | ✓ | ✓ |

## Customization

### Changing Lion Colors

In `js/lion.js`, you can modify the material colors:
```javascript
const headMaterial = new THREE.MeshPhongMaterial({ 
    color: 0xd4a574  // Change this hex color
});
```

### Adjusting Voice Settings

In `js/interactions.js`, modify the voice parameters:
```javascript
utterance.rate = 1;      // Speed (0.5 to 2)
utterance.pitch = 0.8;   // Pitch (0 to 2)
utterance.volume = 1;    // Volume (0 to 1)
```

### Changing Animations

Edit the animation methods in the `Lion` class in `js/lion.js` to customize how the lion moves.

## Performance Tips

- Close other browser tabs to improve performance
- Disable browser extensions if you experience slowdowns
- Update your graphics drivers for better WebGL support
- For low-end devices, reduce the quality in the Three.js renderer settings

## Known Issues

- Speech Recognition may not work in Firefox
- Some older browsers may not support all features
- Large monitor resolutions may impact performance on older computers

## Future Enhancements

- [ ] Add more lion expressions and emotions
- [ ] Implement advanced AI responses
- [ ] Add background environments and scenarios
- [ ] Support for multiple languages
- [ ] Mobile app version
- [ ] Multiplayer interactions
- [ ] Custom avatar creation

## License

MIT License

## Credits

- Built with [Three.js](https://threejs.org/)
- Uses Web Speech API for voice features
- Inspired by interactive 3D character experiences

## Support

For issues, suggestions, or feature requests, please open an issue in the repository.

---

Enjoy interacting with Agent Lion! 🦁
