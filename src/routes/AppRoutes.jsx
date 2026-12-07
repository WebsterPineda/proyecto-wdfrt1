import {Route, Routes} from "react-router";
import {useState} from "react";
import {Users} from "@/pages/Users.jsx";
import {Posts} from "@/pages/Posts.jsx";

export function AppRoutes() {
  const [createdPosts, setCreatedPosts] = useState([]);
  const [editedPosts, setEditedPosts] = useState({});
  return (
    <Routes>
      <Route path="users" element={<Users/>}/>
      <Route path="posts" element={<Posts createdPosts={createdPosts.map(post => editedPosts[post.clientKey] ?? post)} onPostCreated={post => setCreatedPosts(current => [post, ...current])} onPostUpdated={post => setEditedPosts(current => ({...current, [post.clientKey ?? post.id]: post}))}/>}/>
    </Routes>
  )
}
