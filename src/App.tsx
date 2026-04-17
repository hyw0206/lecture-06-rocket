import { Route, Routes, BrowserRouter } from "react-router";
import Home from "./rotues/Home.tsx";
import Detail from "./rotues/Detail.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:id" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  );
}
