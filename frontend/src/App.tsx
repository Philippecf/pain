import Header from "./components/Header.tsx";
import { Link, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage.tsx";
import CreatePainPage from "./pages/CreatePainPage.tsx";
import EditPainPage from "./pages/EditPainPage.tsx";
import Footer from "./components/Footer.tsx";
import DeletePainPage from "./pages/DeletePainPage.tsx";

function App() {
  return (
    <>
      <Header />
      <nav className="url-back">
        <ul>
          <li>
            <Link to="/">Retour à la page d'accueil !</Link>
          </li>
          <li>
            <Link to="/1">Modifier une recette de pain</Link>
          </li>
          <li>
            <Link to="/create-pains">Créer une recette de pain</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id" element={<DeletePainPage />} />
        <Route path="/edit-pain/:id" element={<EditPainPage />} />
        <Route path="/create-pains" element={<CreatePainPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
