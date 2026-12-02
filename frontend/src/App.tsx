import Header from "./components/Header.tsx";
import { Link, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage.tsx";
import GlutenPage from "./pages/GlutenPage.tsx";
import RecettePage from "./pages/RecettePage";
import EditPainPage from "./pages/EditPainPage.tsx";

function App() {
  return (
    <>
      <Header />
      <nav>
        <ul>
          <li>
            <Link to="/">Back to la maison !</Link>
          </li>
          <li>
            <Link to="/glutenPage">Créer une recette</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id" element={<GlutenPage />} />
        <Route path="/editPain/:id" element={<EditPainPage />} />
        <Route path="/recette" element={<RecettePage />} />
      </Routes>
    </>
  );
}

export default App;
