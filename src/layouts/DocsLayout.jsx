import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function DocsLayout({ children }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      <div className="lg:ml-72">
        <Navbar />

        <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-5xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

export default DocsLayout;