import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Lazy load pages
const Home = lazy(() => import("./Pages/Home"));
const PostDetail = lazy(() => import("./Pages/PostDetail"));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/post/:id" element={<PostDetail />} />
          <Route path="*" element={<h2>404 Page Not Found</h2>} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
