# B.L.A.S.T. - Project Constitution

## 🟢 Protocol 0: Initialization

**Identity:** System Pilot (Antigravity Agent)
**Protocol:** B.L.A.S.T. (Blueprint, Link, Architect, Stylize, Trigger)

### Data Schema (Supabase)

**Source of Truth:** Supabase Database

*   **Table: `categories`**
    *   `id` (uuid, pk)
    *   `name` (text, unique)
    *   `display_order` (int)

*   **Table: `pizzas`**
    *   `id` (uuid, pk)
    *   `name` (text)
    *   `description` (text)
    *   `long_description` (text)
    *   `price` (numeric)
    *   `rating` (numeric)
    *   `reviews_count` (int)
    *   `time_estimate` (text)
    *   `calories` (text)
    *   `image_url` (text)
    *   `category_id` (uuid, fk -> categories.id)

*   **Table: `orders`**
    *   `id` (uuid, pk)
    *   `created_at` (timestamp, default now())
    *   `status` (text: 'pending', 'preparing', 'delivering', 'completed') - *Invariant: Never 'cancelled' automatically.*
    *   `total` (numeric)
    *   `payment_method` (text)
    *   `payment_status` (text)
    *   `delivery_address` (text)
    *   `customer_contact` (text, nullable)

*   **Table: `order_items`**
    *   `id` (uuid, pk)
    *   `order_id` (uuid, fk -> orders.id)
    *   `pizza_id` (uuid, fk -> pizzas.id)
    *   `quantity` (int)
    *   `customization` (jsonb)

### Architectural Invariants

*   **Stack**: React (Vite), TypeScript, TailwindCSS.
*   **Backend**: Supabase (Postgres + Edge Functions).
*   **State Management**: `useState` + Supabase Client for data fetching.
*   **Routing**: Conditional rendering (`currentView` state).
*   **Integration**: Slack Webhook (for Order Notifications).

### Behavioral Rules

1.  **Communication Tone**: **Strictly Formal**. (e.g., Use "Prezado Cliente", "Confirmamos o recebimento", instead of "Oi!", "Tudo certo!").
2.  **Order Logic**: **NEVER cancel orders automatically**. All orders remain 'pending' until manual action.
3.  **Data Flow**: Front-end reads from Supabase. `constants.tsx` is deprecated.
4.  **Checkout**: Focus on Trust and Clarity to improve conversion.
