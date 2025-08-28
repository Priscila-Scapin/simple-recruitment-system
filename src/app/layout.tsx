import "./globals.css";
import MuiThemeWrapper from "./theme/MuiThemeWrapper";

export const metadata = {
  title: "Recruta fácil",
  description: "App com MUI e Next.js 13",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <MuiThemeWrapper>{children}</MuiThemeWrapper>
      </body>
    </html>
  );
}
