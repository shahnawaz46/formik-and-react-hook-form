import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./pages/Home";
import FormikPage from "./pages/Formik";
import ReactHookForm from "./pages/ReactHookForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/formik" element={<FormikPage />} />
        <Route path="/react-hook-form" element={<ReactHookForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
