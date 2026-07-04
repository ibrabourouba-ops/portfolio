import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "./context/ThemeContext";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { ScrollProgressBar } from "./components/layout/ScrollProgressBar";
import { ScrollToTopButton } from "./components/buttons/ScrollToTopButton";
import { LoadingScreen } from "./components/layout/LoadingScreen";
import { CustomCursor } from "./components/animations/CustomCursor";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <BrowserRouter>
          <LoadingScreen show={loading} />
          <CustomCursor />
          <ScrollProgressBar />
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={
                <main>
                  <Home />
                </main>
              }
            />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
          <ScrollToTopButton />
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
