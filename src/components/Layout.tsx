import type { ReactNode } from "react";

interface LayoutProps {
  header: ReactNode;
  sidebar: ReactNode;
  children: ReactNode;
}
export function Layout({ header, sidebar, children }: LayoutProps) {
    return (
      <div className="app">
        <header className="app-header">{header}</header>
        <main className="app-main">{children}</main>
        <aside className="app-sidebar">{sidebar}</aside>
      </div>
    );
  }
