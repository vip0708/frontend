import Sidebar from "./Sidebar";
import Header from "./Header";

export default function Layout({ title, children }) {
  return (
    <div className="flex min-h-screen bg-black text-gray-text">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header title={title} />
        <main className="p-6 flex-1 overflow-y-auto bg-black text-gray-text">
          {children}
        </main>
      </div>
    </div>
  );
}
