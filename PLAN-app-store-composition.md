# Plan: App Store Composition

## Overview

Enable "Composition Mode" where users can arrange multiple devices freely (rotate, scale, drag) on the canvas to create dynamic App Store graphics (e.g., panoramas, angled layouts).

## Project Type

**WEB** (Frontend React + Konva)

## Success Criteria

1. ✅ **Freeform Transform:** Devices can be rotated, scaled, and moved freely.
2. ✅ **Sticky Constraints:** Screenshots remain bound to device mask even when device is rotated.
3. ✅ **Auto-Fit:** Dragging an image onto a device automatically fits and masks it.
4. ✅ **Composition:** Support multiple devices in one scene.

## Tech Stack

- **Engine:** Konva.js (React-Konva)
- **State:** Zustand
- **Logic:** TypeScript (Strict Constraints)

## File Structure

- `src/engine/constraints.ts`: Update logic for local coordinates.
- `src/studio/KonvaStage.tsx`: Add drag-and-drop hit detection.
- `src/studio/DeviceFrameNode.tsx`: Enable transform handlers.

---

## Task Breakdown

### Phase 1: Engine Core (Unlocking)

1. **[ ] Unlock Device Constraints**
   - **Input:** `src/engine/constraints.ts`
   - **Action:** Update `getTransformRules` for `deviceFrame`. Allow rotation/resize.
   - **Verify:** Device can be rotated in UI.

2. **[ ] Fix Screenshot Local Constraints**
   - **Input:** `src/engine/constraints.ts`
   - **Action:** Refactor `constrainScreenshotPosition` to use pure local coordinates (0,0 relative to device group). Remove global offset logic.
   - **Verify:** Screenshot stays inside mask when device is rotated 45°.

3. **[ ] Update Tests**
   - **Input:** `src/engine/constraints.test.ts`
   - **Action:** Add tests for rotated constraints (simulated local coords).
   - **Verify:** `npx vitest run` passes.

### Phase 2: Interaction & Auto-Fit

4. **[ ] Implement Smart Drop Zones**
   - **Input:** `src/studio/KonvaStage.tsx`
   - **Action:** Handle `onDrop` event.
   - **Logic:** `stage.getIntersection(pos)` to find device under cursor.
   - **Verify:** Dropping file on Device A adds screenshot to Device A only.

5. **[ ] Implement Auto-Fit Logic**
   - **Input:** `src/store/scene.store.ts` (helper)
   - **Action:** New helper `calculateAutoFit(image, device)` → output x,y,width,height centered and covering mask.
   - **Verify:** Uploaded image fills screen without gaps.

### Phase 3: UI Polish

6. **[ ] Multi-Device Support in UI**
   - **Input:** `src/studio/page.tsx`
   - **Action:** "Add Device" button adds _new_ device instead of replacing.
   - **Verify:** Can add 3 devices to scene.

7. **[ ] Layer Selection UX**
   - **Input:** `src/studio/KonvaStage.tsx`
   - **Action:** Click device → Select Device. Double-click → Select Screenshot? Or click screenshot -> Select Screenshot (bubbling).
   - **Verify:** Can select hierarchy intuitively.

---

## Phase X: Verification

- [ ] **Lint & Type Check:** `npx tsc --noEmit`
- [ ] **Unit Tests:** `npx vitest run`
- [ ] **Manual Check:**
  - [ ] Rotate device 30°, drag screenshot -> Stays in mask?
  - [ ] Resize device -> Screenshot scales?
  - [ ] Export -> High quality?
