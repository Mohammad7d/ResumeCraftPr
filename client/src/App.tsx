import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CVProvider } from "@/context/CVContext";
import { Navbar } from "@/components/Navbar";
import Home from "@/pages/Home";
import Builder from "@/pages/Builder";
import Templates from "@/pages/Templates";
import NotFound from "@/pages/not-found";
import "./i18n/i18n";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/builder" component={Builder} />
      <Route path="/templates" component={Templates} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CVProvider>
        <TooltipProvider>
          <Navbar />
          <Toaster />
          <Router />
        </TooltipProvider>
      </CVProvider>
    </QueryClientProvider>
  );
}

export default App;
