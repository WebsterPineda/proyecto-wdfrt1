import {Route, Routes} from "react-router";
import {useState} from "react";
import {Users} from "@/pages/Users.jsx";
import {Posts} from "@/pages/Posts.jsx";

export function AppRoutes() {
  const [createdPosts, setCreatedPosts] = useState([]);
  return (
    <Routes>
      <Route path="users" element={<Users/>}/>
      <Route path="posts" element={<Posts createdPosts={createdPosts} onPostCreated={post => setCreatedPosts(current => [post, ...current])}/>}/>
    </Routes>
  )
}
