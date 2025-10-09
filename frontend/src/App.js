import "./App.css";
import { useEffect, useState } from "react";
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import WebFont from "webfontloader";
import axios from "axios";

import Header from "./component/layout/Header/Header.js";
import Footer from "./component/layout/Footer/Footer";
import Home from "./component/Home/Home";
import ProductDetails from "./component/Product/ProductDetails";
import Products from "./component/Product/Products";
import Search from "./component/Product/Search";
import LoginSignUp from "./component/User/LoginSignUp";
import Profile from "./component/User/Profile";
import UpdateProfile from "./component/User/UpdateProfile";
import UpdatePassword from "./component/User/UpdatePassword";
import ForgotPassword from "./component/User/ForgotPassword";
import ResetPassword from "./component/User/ResetPassword";
import Cart from "./component/Cart/Cart";
import Shipping from "./component/Cart/Shipping";
import ConfirmOrder from "./component/Cart/ConfirmOrder";
import Payment from "./component/Cart/Payment";
import OrderSuccess from "./component/Cart/OrderSuccess";
import MyOrders from "./component/Order/MyOrders";
import OrderDetails from "./component/Order/OrderDetails";
import Contact from "./component/layout/Contact/Contact";
import About from "./component/layout/About/About";
import NotFound from "./component/layout/Not Found/NotFound";

import NewProduct from "./component/Admin/NewProduct.js";
import UpdateProduct from "./component/Admin/UpdateProduct.js";
import OrderList from "./component/Admin/OrderList.js";
import ProcessOrder from "./component/Admin/ProcessOrder.js";
import UsersList from "./component/Admin/UsersList.js";
import UpdateUser from "./component/Admin/UpdateUser.js";
import ProductReviews from "./component/Admin/ProductReviews.js";
import Dashboard from "./component/Admin/Dashboard.js";
import ProductList from "./component/Admin/ProductList.js";

import { useSelector } from "react-redux";
import store from "./store";
import { loadUser } from "./actions/userAction";
import UserOptions from "./component/layout/Header/UserOptions";
import ProtectedRoute from "./component/Route/ProtectedRoute";

import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

axios.defaults.withCredentials = true;

function App() {
  const { isAuthenticated, user } = useSelector((state) => state.user);
  const [stripeApiKey, setstripeApiKey] = useState("");
  const [stripePromise, setStripePromise] = useState(null);

  // Fetch Stripe API key from backend
  const getstripeApiKey = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/v1/stripeApiKey",
        { withCredentials: true }
      );
      setstripeApiKey(data.stripeApiKey);
    } catch (error) {
      console.error("Error fetching Stripe API key:", error);
    }
  };

  useEffect(() => {
    WebFont.load({
      google: { families: ["Roboto", "Droid Sans", "Chilanka"] },
    });

    store.dispatch(loadUser());
    getstripeApiKey();
  }, []);

  // Initialize Stripe Promise once
  useEffect(() => {
    if (stripeApiKey) {
      setStripePromise(loadStripe(stripeApiKey));
    }
  }, [stripeApiKey]);

  // Disable right click
  useEffect(() => {
    const handleContextMenu = (e) => e.preventDefault();
    window.addEventListener("contextmenu", handleContextMenu);
    return () => window.removeEventListener("contextmenu", handleContextMenu);
  }, []);

  return (
    <Router>
      <Header />
      {isAuthenticated && <UserOptions user={user} />}

      {/* Payment Route with Stripe */}
      {stripePromise && (
        <Routes>
          <Route
            path="/process/payment"
            element={
              <Elements stripe={stripePromise}>
                <ProtectedRoute element={<Payment />} />
              </Elements>
            }
          />
        </Routes>
      )}

      {/* Other Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:keyword" element={<Products />} />
        <Route path="/search" element={<Search />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<LoginSignUp />} />
        <Route path="/password/forgot" element={<ForgotPassword />} />
        <Route path="/password/reset/:token" element={<ResetPassword />} />
        <Route path="/cart" element={<Cart />} />

        {/* Protected Routes */}
        <Route
          path="/account"
          element={<ProtectedRoute element={<Profile />} />}
        />
        <Route
          path="/me/update"
          element={<ProtectedRoute element={<UpdateProfile />} />}
        />
        <Route
          path="/password/update"
          element={<ProtectedRoute element={<UpdatePassword />} />}
        />
        <Route
          path="/shipping"
          element={<ProtectedRoute element={<Shipping />} />}
        />
        <Route
          path="/order/confirm"
          element={<ProtectedRoute element={<ConfirmOrder />} />}
        />
        <Route
          path="/success"
          element={<ProtectedRoute element={<OrderSuccess />} />}
        />
        <Route
          path="/orders"
          element={<ProtectedRoute element={<MyOrders />} />}
        />
        <Route
          path="/order/:id"
          element={<ProtectedRoute element={<OrderDetails />} />}
        />

        {/* Admin Routes */}
        <Route
          path="/admin/dashboard"
          element={<ProtectedRoute element={<Dashboard />} isAdmin />}
        />
        <Route
          path="/admin/products"
          element={<ProtectedRoute element={<ProductList />} isAdmin />}
        />
        <Route
          path="/admin/dashboard/product/new"
          element={<ProtectedRoute element={<NewProduct />} isAdmin />}
        />
        <Route
          path="/admin/product/:id"
          element={<ProtectedRoute element={<UpdateProduct />} isAdmin />}
        />
        <Route
          path="/admin/orders"
          element={<ProtectedRoute element={<OrderList />} isAdmin />}
        />
        <Route
          path="/admin/order/:id"
          element={<ProtectedRoute element={<ProcessOrder />} isAdmin />}
        />
        <Route
          path="/admin/users"
          element={<ProtectedRoute element={<UsersList />} isAdmin />}
        />
        <Route
          path="/admin/user/:id"
          element={<ProtectedRoute element={<UpdateUser />} isAdmin />}
        />
        <Route
          path="/admin/reviews"
          element={<ProtectedRoute element={<ProductReviews />} isAdmin />}
        />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
