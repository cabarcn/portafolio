import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import type { Locale } from "./components/LanguageToggle";
import Home from "./pages/Home";
import ProjectDetail from "./pages/ProjectDetail";

export default function App() {
  const [locale, setLocale] = useState<Locale>("es");

  return (
    <Routes>
      <Route
        path="/"
        element={<Home locale={locale} setLocale={setLocale} />}
      />
      <Route path="/projects/:id" element={<ProjectDetail locale={locale} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
