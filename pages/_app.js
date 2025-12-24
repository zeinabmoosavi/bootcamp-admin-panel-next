import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "../providers/AuthProvider";
import "../styles/globals.css";
import { Toaster } from "react-hot-toast";


function MyApp({ Component, pageProps }) {
  const queryClient = new QueryClient();

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <Component {...pageProps} />
        <Toaster position="top-right" />
      </QueryClientProvider>
    </AuthProvider>
  );
}

export default MyApp;
