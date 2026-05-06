import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60,
      retry: 1,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      {" "}
      {/* Dark Mode */}
      <div className="dark text-foreground bg-background min-h-screen min-w-screen flex justify-center items-center">
        <App />
        <ReactQueryDevtools initialIsOpen={false} />
      </div>
    </QueryClientProvider>
  </StrictMode>,
);
