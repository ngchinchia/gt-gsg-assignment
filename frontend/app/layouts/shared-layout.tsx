import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import {
  Outlet,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router";

export default function SharedLayout() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const isFormActive = searchParams.get("view") === "create";
  const isTeachersTab = location.pathname === "/teachers";

  const getHeaderTitle = () => {
    if (isTeachersTab) return isFormActive ? "Add Teacher" : "Teachers";
    return isFormActive ? "Add Class" : "Classes";
  };

  const getButtonTitle = () => {
    return isTeachersTab ? "Add Teacher" : "Add Class";
  };

  const navigateToForms = () => {
    isTeachersTab
      ? navigate("/teachers?view=create")
      : navigate("/?view=create");
  };

  return (
    <div className="flex flex-col p-8 gap-y-4">
      <header className="flex flex-row justify-between items-center">
        <h1 className="font-extrabold text-2xl">{getHeaderTitle()}</h1>
        
        {/* Render the button only if the form view is NOT active */}
        {!isFormActive && (
          <Button
            onClick={navigateToForms}
            className="cursor-pointer font-semibold group bg-nav-blue text-primary-foreground hover:bg-nav-blue/90 shadow-md transition-all active:scale-95 rounded-lg px-4 py-3 gap-2 h-auto"
          >
            <Plus className="w-4 h-4 stroke-[2.5px]" aria-hidden="true" />
            <span className="text-base">{getButtonTitle()}</span>
          </Button>
        )}
      </header>

      <main className="content-area">
        <Outlet />
      </main>
    </div>
  );
}
