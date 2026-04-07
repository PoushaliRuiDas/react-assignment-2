import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Weather from "./Pages/Weather";
import Joke from "./Pages/Joke";
import BlogList from "./Pages/BlogList";
import BlogDetails from "./Pages/BlogDetails";
import AuthorPage from "./Pages/AuthorPage";
import NotFound from "./Pages/NotFound";


export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/weather" element={<Weather />} />
        <Route path="/jokes" element={<Joke />} />
        <Route path="/blogs" element={<BlogList />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/author/:authorId" element={<AuthorPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}