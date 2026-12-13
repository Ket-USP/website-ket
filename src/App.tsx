// import { Toaster } from "@/components/ui/toaster";
// import { Toaster as Sonner } from "@/components/ui/sonner";
// import { TooltipProvider } from "@/components/ui/tooltip";
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Footer } from "./components/Footer"

// Pages
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Teaching from "./pages/Teaching";
import News from "./pages/News";
import NotFound from "./pages/NotFound";
// import das paginas

// const queryClient = new QueryClient();

const App = () => {
  
  return (
    // <QueryClientProvider client={queryClient}>
    //   <TooltipProvider>
    //     <Toaster />
    //     <Sonner />
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/sobre" element={<About />} />
              <Route path="/contato" element={<Contact />} />
              <Route path="/ensino" element={<Teaching />} />
              <Route path="/noticias" element={<News />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
          <Footer></Footer>
        </BrowserRouter>
    //   </TooltipProvider>
    // </QueryClientProvider>
  );
};

export default App;
