import { Outlet, useLocation, useSearchParams } from "react-router";

export default function SharedLayout() {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Check if the current URL has "?view=create"
  const isFormActive = searchParams.get("view") === "create";
  const isTeachersTab = location.pathname === "/teachers";

  const getHeaderTitle = () => {
    if (isTeachersTab) return isFormActive ? "Add Teacher" : "Teachers";
    return isFormActive ? "Add Class" : "Classes";
  };

  return (
    <div className="flex flex-col p-8 gap-y-4">
      <header className="">
        <h1 className="font-extrabold text-2xl">{getHeaderTitle()}</h1>
      </header>

      <main className="content-area">
        <Outlet />
      </main>
    </div>
  );
}
