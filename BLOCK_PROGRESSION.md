# Block Progression System

## How Blocks Unlock

### Levels 1-5 (Beginner)
**Available Blocks:**
- 🎯 Move (move forward, turn left, turn right)
- 🔁 Loops (repeat N times)

**Total Categories:** 2

---

### Levels 6-10 (Intermediate)
**Available Blocks:**
- 🎯 Move (move forward, turn left, turn right)
- 🔁 Loops (repeat N times)
- 🤔 Logic (if path ahead is clear, if wall ahead) ⭐ NEW!

**Total Categories:** 3

---

### Levels 11-15 (Advanced)
**Available Blocks:**
- 🎯 Move (move forward, turn left, turn right)
- 🔁 Loops (repeat N times)
- 🤔 Logic (if path ahead is clear, if wall ahead, if at treasure) ⭐ ENHANCED!
- 📊 Variables (Advanced) (set counter, counter, increase counter) ⭐ NEW!
- 🔧 Functions (Advanced) (define/call functions) ⭐ NEW!

**Total Categories:** 5

---

## Testing Checklist

### ✅ To Verify It's Working:

1. **Open the game:** http://localhost:8000?dev=true
2. **Open Browser Console:** Press F12, click Console tab
3. **Test Level 1:**
   - Select Level 1
   - Check subtitle shows: "Level 1 • Blocks: Move, Loops"
   - Check left panel shows only: 🎯 Move, 🔁 Loops
   - Console should show: "🔧 Creating toolbox for level: 1"

4. **Test Level 6:**
   - Select Level 6
   - Check subtitle shows: "Level 6 • Blocks: Move, Loops, Logic"
   - Check left panel shows: 🎯 Move, 🔁 Loops, 🤔 Logic
   - Console should show: "✅ Level >= 6, adding Logic blocks"

5. **Test Level 11:**
   - Select Level 11
   - Check subtitle shows: "Level 11 • Blocks: Move, Loops, Logic, Variables, Functions"
   - Check left panel shows: 🎯 Move, 🔁 Loops, 🤔 Logic, 📊 Variables (Advanced), 🔧 Functions (Advanced)
   - Console should show:
     - "✅ Level >= 6, adding Logic blocks"
     - "✅ Level >= 11, adding if_at_treasure"
     - "✅ Level >= 11, adding Variables"
     - "✅ Level >= 11, adding Functions"

---

## Troubleshooting

### Issue: Blocks not showing for Level 6-10
**Solution:** 
1. Hard refresh: Ctrl + Shift + R (Windows) or Cmd + Shift + R (Mac)
2. Check browser console for errors
3. Verify the subtitle shows the correct blocks

### Issue: Variables/Functions not showing for Level 11-15
**Solution:**
1. Hard refresh: Ctrl + Shift + R
2. Check console logs - should see "✅ Level >= 11, adding Variables"
3. Clear browser cache if needed

### Issue: Old blocks still showing
**Solution:**
1. Close browser completely
2. Reopen: http://localhost:8000?dev=true
3. The toolbox is recreated each time you enter a level

---

## Implementation Details

The progressive system works by:
1. Checking the `levelId` parameter
2. Creating a fresh toolbox XML each time
3. Conditionally adding categories based on level number
4. Removing old toolbox before creating new one

**Code location:** `scripts/blocks.js` - `createToolboxXml(levelId)` function

---

**Last Updated:** 2025-09-30
