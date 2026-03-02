import "../styles/index.css";
import { Toaster } from "@/components/ui/sonner";

export const metadata = {
  title: "Plataforma de suscripción para creadores",
  description: "Plataforma de suscripción para creadores",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>
        <div id="root">{children}</div>
        <Toaster
          position="top-right"
          toastOptions={{
            classNames: {
              toast: "bg-card border-border",
              title: "text-foreground",
              description: "text-muted-foreground",
            },
          }}
        />
      </body>
    </html>
  );
}
