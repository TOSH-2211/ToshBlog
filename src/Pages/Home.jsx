import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";


const allPosts = [
  {
    id: 1,
    title: "Stay Positive",
    content:
      "Always remember that challenges are opportunities to grow. Stay positive, stay focused, and never give up.",
    category: "Motivational",
  },
  {
    id: 2,
    title: "Trust in Allah",
    content:
      "Have faith in Allah’s plan. Prayer and patience can guide you through the toughest times.",
    category: "Religious",
  },
  {
    id: 3,
    title: "Football Practice Tips",
    content:
      "To improve your game, practice daily, focus on ball control, and maintain physical fitness.",
    category: "Sports",
  },
  {
    id: 4,
    title: "Effective Study Techniques",
    content:
      "Use active recall, spaced repetition, and take short breaks to improve your academic performance.",
    category: "Academics",
  },
  {
    id: 5,
    title: "Healthy Eating Habits",
    content:
      "Maintain a balanced diet rich in fruits, vegetables, whole grains, and lean proteins. Stay hydrated and limit processed foods for better health.",
    category: "Health",
  },
  {
    id: 6,
    title: "Time Management Tips",
    content:
      "Time is one of your most valuable resources. Learning to manage it effectively increases productivity, reduces stress, and helps you reach your goals.",
    category: "Personal Development",
  },
  {
    id: 7,
    title: "The Power of Positivity",
    content:
      "Positivity is a powerful force that can transform your life. It helps you overcome challenges, attract good things, and build stronger relationships.",
    category: "Motivational",
  },
  {
    id: 8,
    title: "The Importance of Prayer",
    content:
      "Prayer is a source of strength and guidance in our lives. It connects us to Allah, brings peace to our hearts, and helps us stay grounded in our faith.",
    category: "Religious",
  },
];

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simulate fetching posts from API
  useEffect(() => {
    setTimeout(() => {
      setPosts(allPosts);
      setLoading(false);
    }, 1000);  
  }, []);

  // Helper to get brief excerpt
  const getExcerpt = (content) =>
    content.split(" ").slice(0, 12).join(" ") + "...";

  if (loading) return <div>Loading posts...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Home Page</h1>
      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            marginBottom: "30px",
            padding: "25px",
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.05)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
            transition: "all 0.3s ease-in-out",
            cursor: "pointer",
          }}
        >
          <h2 className="highlight-italic">{post.title}</h2>
          <p>
            <i>Category:</i> {post.category}
          </p>
          <p>{getExcerpt(post.content)}</p>
          <Link to={`/post/${post.id}`}>Read More</Link>
        </div>
      ))}
    </div>
  );
}

export default Home;
