import { Outlet } from "react-router-dom";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="sticky top-0 z-10 border-b border-zinc-900 bg-zinc-950/90 backdrop-blur">
        <div className="px-4 py-3 max-w-xl mx-auto font-semibold">
          WH40K армия (черновик)
        </div>
      </div>
      <Outlet />
    </div>
  );
}
