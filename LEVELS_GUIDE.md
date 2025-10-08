# Level Design Guide

This document provides a visual representation and solution hints for all 15 levels in Code the Maze Adventure.

## Legend
- `S` = Start position
- `T` = Treasure (goal)
- `0` = Walkable path
- `1` = Wall
- `⭐` = Character position

---

## Beginner Levels (1-5)

### Level 1: Straight Path
**Difficulty:** ⭐ Very Easy  
**Concepts:** Basic movement, repeat loops  
**Solution Hint:** Use a repeat block with move forward 4 times

```
█████
S000T
█████
```

**Optimal Solution:**
```
repeat 4 times:
  move forward
```

---

### Level 2: Simple Turns
**Difficulty:** ⭐⭐ Easy  
**Concepts:** Turning, sequential commands  
**Solution Hint:** Move forward, turn, move forward again

```
██████
S000██
███0██
███00T
██████
```

**Optimal Solution:**
```
repeat 3 times: move forward
turn right
move forward
turn right
repeat 2 times: move forward
```

---

### Level 3: Small Detour
**Difficulty:** ⭐⭐ Easy  
**Concepts:** Navigating around obstacles  
**Solution Hint:** Go around the wall blocking the direct path

```
███████
S00████
██0000T
███████
```

**Optimal Solution:**
```
repeat 2 times: move forward
turn right
repeat 4 times: move forward
turn left
move forward
```

---

### Level 4: Mini Loop
**Difficulty:** ⭐⭐ Easy  
**Concepts:** Larger repeat loops  
**Solution Hint:** Similar to Level 1 but with 6 steps

```
███████
S00000T
███████
```

**Optimal Solution:**
```
repeat 6 times:
  move forward
```

---

### Level 5: Two Paths
**Difficulty:** ⭐⭐⭐ Medium  
**Concepts:** Path selection, planning  
**Solution Hint:** Choose the lower path to reach the treasure

```
███████
S00████
██000██
████00T
███████
```

**Optimal Solution:**
```
repeat 2 times: move forward
turn right
repeat 3 times: move forward
turn left
repeat 2 times: move forward
```

---

## Intermediate Levels (6-10)

### Level 6: Zigzag Path
**Difficulty:** ⭐⭐⭐ Medium  
**Concepts:** Multiple turns, zigzag patterns  
**Solution Hint:** Follow the zigzag pattern with alternating turns

```
████████
S000████
███000██
█████00T
████████
```

**Optimal Solution:**
```
repeat 3 times: move forward
turn right
repeat 3 times: move forward
turn right
repeat 2 times: move forward
```

---

### Level 7: Square Loop
**Difficulty:** ⭐⭐⭐ Medium  
**Concepts:** Corner navigation  
**Solution Hint:** Navigate around the corner efficiently

```
███████
S0000██
████0██
████00T
███████
```

**Optimal Solution:**
```
repeat 4 times: move forward
turn right
move forward
turn right
repeat 2 times: move forward
```

---

### Level 8: Double Turn
**Difficulty:** ⭐⭐⭐⭐ Medium-Hard  
**Concepts:** Multiple direction changes  
**Solution Hint:** Two major turns required

```
█████████
S00██████
██0000███
█████000T
█████████
```

**Optimal Solution:**
```
repeat 2 times: move forward
turn right
repeat 4 times: move forward
turn right
repeat 3 times: move forward
```

---

### Level 9: Spiral Path
**Difficulty:** ⭐⭐⭐⭐ Medium-Hard  
**Concepts:** Spiral navigation, multiple turns  
**Solution Hint:** Follow the outer edge then spiral inward

```
████████
S000000█
██████0█
█T00000█
████████
```

**Optimal Solution:**
```
repeat 6 times: move forward
turn right
move forward
turn right
repeat 6 times: move forward
```

---

### Level 10: Long Journey
**Difficulty:** ⭐⭐⭐ Medium  
**Concepts:** Large repeat loops, efficiency  
**Solution Hint:** Use a repeat block with 9 moves

```
██████████
S000000000T
██████████
```

**Optimal Solution:**
```
repeat 9 times:
  move forward
```

---

## Advanced Levels (11-15)

### Level 11: The Maze
**Difficulty:** ⭐⭐⭐⭐⭐ Hard  
**Concepts:** Complex navigation, dead-end avoidance  
**Solution Hint:** Navigate through the maze avoiding dead ends

```
█████████
S00█000██
██0█0█0██
█0000█00T
█████████
```

**Optimal Solution:**
```
repeat 2 times: move forward
turn right
repeat 2 times: move forward
turn left
repeat 2 times: move forward
turn right
repeat 2 times: move forward
```

---

### Level 12: Cross Roads
**Difficulty:** ⭐⭐⭐⭐ Medium-Hard  
**Concepts:** Straight path with distractions  
**Solution Hint:** Stay on the middle path, ignore side paths

```
█████████
███0█████
S0000000T
███0█████
█████████
```

**Optimal Solution:**
```
repeat 8 times:
  move forward
```

---

### Level 13: U-Turn Challenge
**Difficulty:** ⭐⭐⭐⭐⭐ Hard  
**Concepts:** U-shaped navigation  
**Solution Hint:** Go right, down, then left to reach the treasure

```
██████████
S00000000█
█████████0█
█T0000000█
██████████
```

**Optimal Solution:**
```
repeat 8 times: move forward
turn right
move forward
turn right
repeat 8 times: move forward
```

---

### Level 14: Snake Path
**Difficulty:** ⭐⭐⭐⭐⭐ Hard  
**Concepts:** Winding paths, multiple turns  
**Solution Hint:** Follow the snake-like winding path

```
██████████
S000██████
███0000███
██████000T
██████████
```

**Optimal Solution:**
```
repeat 3 times: move forward
turn right
repeat 4 times: move forward
turn right
repeat 3 times: move forward
```

---

### Level 15: Grand Finale
**Difficulty:** ⭐⭐⭐⭐⭐ Very Hard  
**Concepts:** All concepts combined  
**Solution Hint:** The ultimate challenge - plan carefully!

```
███████████
S000███████
███000█████
█████00000██
█████████00T
███████████
```

**Optimal Solution:**
```
repeat 3 times: move forward
turn right
repeat 3 times: move forward
turn right
repeat 4 times: move forward
turn right
repeat 2 times: move forward
```

---

## Tips for Players

1. **Plan First:** Look at the maze before adding blocks
2. **Use Repeat Blocks:** When moving multiple steps in the same direction
3. **Test Often:** Run your code frequently to catch mistakes early
4. **Reset When Needed:** Don't be afraid to start over
5. **Count Steps:** Count how many moves you need in each direction
6. **Think Ahead:** Plan your turns before you reach them

## Tips for Educators

- **Levels 1-5:** Focus on basic sequencing and loops
- **Levels 6-10:** Introduce planning and efficiency concepts
- **Levels 11-15:** Challenge students with complex problem-solving
- Encourage students to find the most efficient solution (fewest blocks)
- Use the visual maze to teach spatial reasoning
- Discuss different valid solutions to the same problem

---

**Happy Coding! 🎮✨**
