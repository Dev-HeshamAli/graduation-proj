import { createRoot } from "react-dom/client";
import "./styles/index.css";
import { store, persistor } from "./store/index";
import { Provider } from "react-redux";
import MainLayout from "./layouts/MainLayout.jsx";
import { PersistGate } from "redux-persist/integration/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router";
// import SignUp from "./pages/SignUp/SignUp.jsx";
// import SignIn from "./pages/SignUp/SignIn/SignIn.jsx";
import Profile from "./pages/profile/Profile.jsx";
import SignUpPage from "./pages/SignUpPage/SignUpPage.jsx";
import SignInPage from "./pages/SignInPage/SignInPage.jsx";
// import SignUpPage from "./pages/NewSign/SignUp/SignUp.jsx";
// import SignInPage from "./pages/NewSign/SignIn/SignIn.jsx";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <PersistGate loading={null} persistor={persistor}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" index element={<SignUpPage />} />
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/mainLayout" element={<MainLayout />} />
            <Route path="/my-profile" element={<Profile />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </PersistGate>
  </Provider>
);
