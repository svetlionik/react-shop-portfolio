import "./globals.css";
import { Provider } from "react-redux";
import { store } from "@/store/store";
import Header from "@/components/Header";

export const metadata = { title: "React Shop", description: "Portfolio demo" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bg">
      <body>
        <Provider store={store}>
          <Header />
          <main className="container">{children}</main>
        </Provider>
      </body>
    </html>
  );
}
