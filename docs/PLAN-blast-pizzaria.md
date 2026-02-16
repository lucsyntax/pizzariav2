# B.L.A.S.T. - Implementation Plan

**Goal:** Improve checkout conversion, migrate to Supabase, and implement formal automation.

## 🟢 Phase 1: Blueprint (Current)

- [x] Discovery & definition of requirements.
- [x] Schema definition in `gemini.md`.

## ⚡ Phase 2: Link (Supabase Setup) - **Agent: `database-architect`**

1.  **Database Init**:
    *   Create Supabase project (if not exists) or use existing.
    *   Execute SQL migration to create tables (`categories`, `pizzas`, `orders`, `order_items`).
    *   Enable RLS (Row Level Security) policies (Public read for menu, Auth/Public create for orders).
2.  **Data Migration**:
    *   Write script to seed Supabase with data from `constants.tsx`.

## ⚙️ Phase 3: Architect (Backend & Logic) - **Agent: `backend-specialist`**

1.  **Supabase Client**:
    *   Initialize `supabase.ts` client.
2.  **Order Placement Logic**:
    *   Replace local `completeOrder` with Supabase `insert` call.
    *   Implement "Never Cancel" logic (ensure status defaults to 'pending').
3.  **Notification System**:
    *   Create a simple abstraction for Slack Notifications (even if mocked initially, structure it for webhook).

## ✨ Phase 4: Stylize (Frontend & Conversion) - **Agent: `frontend-specialist`**

1.  **Checkout Conversion Optimization**:
    *   **Trust Signals**: Add security badges/icons near payment.
    *   **Summary Clarity**: Make the order summary explicitly clear.
    *   **Simplified Form**: Ensure address/payment selection is seamless.
2.  **Tone Shift (Formal)**:
    *   Refactor all UI copy to be formal (Headers, Buttons, Toasts, Modals).
    *   Example: "Pedido Realizado!" -> "Confirmação de Pedido Recebida".
3.  **Dashboard View**:
    *   Implement a "Kitchen/Admin" view to see incoming orders from Supabase in real-time.

## 🛰️ Phase 5: Trigger

- [ ] Verify End-to-End flow.
- [ ] Deploy.

## 👥 Agent Assignments (Orchestration)

*   **`database-architect`**: Setup DB & Seed Data.
*   **`backend-specialist`**: API Logic & Integrations.
*   **`frontend-specialist`**: UI Refactor, Copywriting, & Dashboard.
