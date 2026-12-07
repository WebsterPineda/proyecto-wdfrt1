import {Route, Routes} from "react-router";
import {useState} from "react";
import {Users} from "@/pages/Users.jsx";
import {Posts} from "@/pages/Posts.jsx";
import {Home} from "@/pages/Home.jsx";

export function AppRoutes() {
  const [createdPosts, setCreatedPosts] = useState([]);
  const [editedPosts, setEditedPosts] = useState({});
  const [deletedPostKeys, setDeletedPostKeys] = useState([]);
  return (
    <Routes>
      <Route index element={<Home/>}/>
      <Route path="users" element={<Users/>}/>
      <Route path="posts" element={<Posts createdPosts={createdPosts.map(post => editedPosts[post.clientKey] ?? post)} deletedPostKeys={deletedPostKeys} onPostDeleted={key => setDeletedPostKeys(current => current.includes(key) ? current : [...current, key])} onPostCreated={post => setCreatedPosts(current => [post, ...current])} onPostUpdated={post => setEditedPosts(current => ({...current, [post.clientKey ?? post.id]: post}))}/>}/>
    </Routes>
  )
}
