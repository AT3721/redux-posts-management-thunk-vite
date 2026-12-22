import { Route, Routes } from "react-router-dom";
import PostList from "./components/PostList";
import AddPost from "./components/AddPost";
import EditPost from "./components/EditPost";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PostList />} />
      <Route path="/create" element={<AddPost />} />
      <Route path="/edit/:id" element={<EditPost />} />
    </Routes>
  );
}