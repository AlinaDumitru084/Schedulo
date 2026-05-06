import { Routes, Route } from "react-router-dom";

import WelcomeScreen from "./welcome";
import Login from "./login";
import SignUpScreen from "./signup";
import Dashboard from "./dashboard";

export default function RootLayout() {
  return (
    <Routes>
      <Route path="/" element={<WelcomeScreen />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUpScreen />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}