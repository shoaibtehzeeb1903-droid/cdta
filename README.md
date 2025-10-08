# Code the Maze Adventure

A kid-friendly coding game where children learn programming by solving maze puzzles using drag-and-drop blocks.

## How to Run

1. Open `index.html` in a web browser
2. Click "Play as Guest"
3. Select a character (Wizard is unlocked by default)
4. Choose Level 1 and start coding!

## Controls

- **Run** - Execute your block program with animation
- **Reset** - Return character to starting position
- **Clear Blocks** - Remove all blocks from workspace

## Levels Available

### Beginner (1-5)
- **Level 1: Straight Path** - Move 4 steps forward (uses repeat block)
- **Level 2: Simple Turns** - Navigate an L-shaped path
- **Level 3: Small Detour** - Go around an obstacle
- **Level 4: Mini Loop** - 6-step straight path (practice loops)
- **Level 5: Two Paths** - Choose the correct path

### Intermediate (6-10)
- **Level 6: Zigzag Path** - Navigate a zigzag pattern with multiple turns
- **Level 7: Square Loop** - Navigate around corners efficiently
- **Level 8: Double Turn** - Complex path with multiple direction changes
- **Level 9: Spiral Path** - Follow a spiral pattern to reach the treasure
- **Level 10: Long Journey** - Long straight path (practice larger loops)

### Advanced (11-15)
- **Level 11: The Maze** - Navigate through a complex maze with dead ends
- **Level 12: Cross Roads** - Choose the correct path at intersections
- **Level 13: U-Turn Challenge** - Navigate a U-shaped path efficiently
- **Level 14: Snake Path** - Follow a winding snake-like pattern
- **Level 15: Grand Finale** - The ultimate challenge with complex navigation

## Blocks Available (Progressive System)

The game introduces blocks gradually as kids progress through levels:

### 🎯 Move Category (Levels 1-15)
**Always available - Perfect for beginners!**
- **move forward** - Move one step in current direction
- **turn left** - Rotate 90° left
- **turn right** - Rotate 90° right

### 🔁 Loops Category (Levels 1-15)
**Always available - Learn to repeat actions!**
- **repeat N times** - Execute blocks inside N times

### 🤔 Logic Category (Levels 6+)
**Unlocks at Level 6 - Intermediate thinking!**
- **if path ahead is clear** - Execute blocks only if the path ahead is walkable
- **if wall ahead** - Execute blocks only if there's a wall ahead
- **if at treasure** (Level 11+) - Execute blocks only if standing on the treasure

### 📊 Variables Category (Levels 11+ - OPTIONAL)
**Advanced feature - For older kids who want to track data!**
- **set counter to N** - Set the counter variable to a specific number
- **counter** - Get the current counter value
- **increase counter by 1** - Add 1 to the counter

### 🔧 Functions Category (Levels 11+ - OPTIONAL)
**Advanced feature - For kids ready to organize code!**
- **define function** - Create reusable procedures
- **call function** - Execute a defined procedure

> **Note:** Variables and Functions are optional advanced features. Most levels can be solved without them!

## Features

### 🎮 Core Gameplay
- ✅ Drag-and-drop block coding (Blockly)
- ✅ 15 playable levels with progressive difficulty (Beginner, Intermediate, Advanced)
- ✅ Character selection (8 heroes, unlock by completing levels)
- ✅ Real-time code execution with visual feedback
- ✅ Progressive block unlocking system

### 🎨 Visual & Themes
- ✅ 4 beautiful themes (Default, Forest, Castle, Space)
- ✅ Theme unlocking (unlock themes as you progress)
- ✅ Celebration particles on level completion
- ✅ Smooth animations and transitions

### 🎯 Game Systems
- ✅ Star rating system (1-3 stars based on efficiency)
- ✅ 9 achievements to unlock
- ✅ Hint system for stuck players
- ✅ Progress saving (localStorage)
- ✅ Sound effects and background music
- ✅ Sound/music toggle controls

## Tech Stack

- HTML, CSS, JavaScript
- Blockly (block-based coding)
- No build tools required - runs directly in browser

## Troubleshooting

If blocks don't appear:
1. Hard refresh: Ctrl+F5 (Windows) or Cmd+Shift+R (Mac)
2. Check browser console for errors
3. Ensure internet connection (Blockly loads from CDN)

If Run doesn't work:
- Make sure blocks are connected (snap together)
- Check that character emoji appears in the maze
- Look for "Running..." status label

## Next Steps

To add more levels, edit `scripts/ui/gameplay.js` and add entries to the `LEVELS` object.
