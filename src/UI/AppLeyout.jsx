import { Outlet } from "react-router-dom";
import PageNav from "../components/PageNav";
import Fotter from "../components/Fotter";

function AppLeyout() {
  return (
    <div>
      <PageNav />
      <div>
        <main>
          <Outlet />
          <Fotter />
        </main>
      </div>
    </div>
  );
}

export default AppLeyout;
