import Header from "./components/Header.tsx";
import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage.tsx";
import GlutenPage from "./pages/GlutenPage.tsx";
import RecettePage from "./pages/RecettePage";


function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/:id" element={<GlutenPage />} />
        <Route path="/recette" element={<RecettePage />} />
      </Routes>
    </>
  );
}

export default App;
