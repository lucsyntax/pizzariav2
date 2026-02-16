# Implementation Plan - Responsive Master-Detail Layout (Option C)

> [!IMPORTANT]
> **Goal:** Adapt the application for Desktop screens using a **Master-Detail (Split View)** approach while preserving the exact mobile experience.

## 👥 Agent Team
- **Orchestrator**: Antigravity
- **Planner**: `project-planner`
- **Builder**: `frontend-specialist`
- **Verifier**: `test-engineer`

## 📱 Design Strategy
- **Mobile (< 1024px)**: No changes. The app remains a single-column, bottom-nav experience.
- **Desktop (≥ 1024px)**:
  - **Left Panel (Master)**: The current mobile interface, fixed width (approx 400px-480px), scrollable.
  - **Right Panel (Detail)**: A new sticky/fixed area that displays the "result" of interactions.
  - **Background**: Immersive dark background for the empty space.

## 🛠️ Implementation Steps

### Phase 1: Structure & Layout
- [ ] Create `components/ResponsiveContainer.tsx`: A wrapper that handles the 2-column grid on desktop.
- [ ] Update `App.tsx`:
  - Wrap existing content in the "Master" slot.
  - Define state for the "Detail" slot (e.g., `activeDetailView`).

### Phase 2: Contextual Detail Views
- [ ] **Pizza Details**:
  - *Context*: When a user clicks a pizza card.
  - *Behavior*: Instead of a full-screen mobile modal, render `PizzaDetails` in the Right Panel.
- [ ] **Cart**:
  - *Context*: Always visible or toggled via header.
  - *Behavior*: Render `CartSheet` contents embedded in the Right Panel instead of a drawer.
- [ ] **Checkout**:
  - *Context*: When proceeding to checkout.
  - *Behavior*: Keep menu on left, show `CheckoutView` on right.

### Phase 3: State Management Refactor
- [ ] Modify `handleNavigate` and view logic to support "Side-by-Side" state (e.g., viewing menu on left WHILE viewing cart on right).

### Phase 4: Verification
- [ ] **Mobile Regression Test**: Ensure nothing changed on small screens.
- [ ] **Desktop Usability Test**: strict check on scroll interactions and sticky positioning.

## 🛑 User Review Required
- **Cart Interaction**: On desktop, should the cart be *always* visible on the right, or only when clicked?
  - *Recommendation*: Always visible on the right if space permits, acting as a dynamic summary.

---

## 🚦 Approval
Ready to implement?
