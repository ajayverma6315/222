/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Product from "./pages/Product";
import Travel from "./pages/Travel";
import Grooming from "./pages/Grooming";
import Accessories from "./pages/Accessories";
import Journal from "./pages/Journal";
import OrderTracking from "./pages/OrderTracking";
import Support from "./pages/Support";
import Story from "./pages/Story";
import Account from "./pages/Account";
import OrderConfirmation from "./pages/OrderConfirmation";
import Checkout from "./pages/Checkout";
import { CartProvider } from "./contexts/CartContext";
import { ScrollToTop } from "./components/ScrollToTop";

export default function App() {
  return (
    <div className="grain-overlay min-h-screen selection:bg-warm-accent/30">
      <CartProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/travel" element={<Travel />} />
            <Route path="/accessories" element={<Accessories />} />
            <Route path="/grooming" element={<Grooming />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/order-tracking" element={<OrderTracking />} />
            <Route path="/support" element={<Support />} />
            <Route path="/story" element={<Story />} />
            <Route path="/account" element={<Account />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </Router>
      </CartProvider>
    </div>
  );
}
