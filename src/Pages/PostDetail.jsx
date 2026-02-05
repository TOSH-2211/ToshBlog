import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const allPosts = [
  {
    id: 1,
    title: "Stay Positive",
    content: `Always remember that challenges are opportunities to grow. Stay positive, stay focused and never underestimate the power of your mindset.

Life doesn’t always move in straight lines. Some days feel light and full of hope, while others feel heavy and confusing. In those difficult moments, staying positive can feel hard but it’s often the most powerful decision you can make. Positivity doesn’t mean pretending everything is perfect, it means choosing to believe that things can get better, even when the present feels uncomfortable.

Challenges are not signs of failure. They are signs that you are stretching, learning and evolving. Every obstacle carries a lesson and every setback holds a hidden opportunity to become stronger, wiser and more resilient.

Staying positive also means staying focused. Progress may be slow at times, but slow progress is still progress. Small steps taken consistently can lead to remarkable change.

Your thoughts shape your actions and your actions shape your future. Trust the process, keep moving forward and remember the moments you think will break you are often the ones that build you.`,
    category: "Motivational",
  },

  {
    id: 2,
    title: "Trust in Allah",
    content: `Have faith in Allah’s plan. Prayer and patience can guide you through the toughest times.

Life is full of challenges, uncertainties and moments where we feel overwhelmed. In these moments, it’s natural to question why things happen the way they do. But as believers, we know that Allah’s plan is perfect, even when we cannot see the full picture.

Trust in Allah means surrendering your worries to Him. It means believing that every trial, no matter how difficult has a purpose. Sometimes the lessons are obvious, sometimes they are hidden, but every challenge brings an opportunity to grow spiritually, emotionally and mentally.

Prayer is your direct connection to Allah. Through regular prayer and reflection, you can find clarity and peace in times of stress. It reminds you that you are never alone and that divine guidance is always within reach.

Patience is equally essential. Life does not always unfold according to our timing. Being patient in the face of adversity demonstrates faith and strengthens the heart. Remember that enduring trials with patience is a sign of true submission and trust in Allah’s wisdom.

Seek knowledge, act with sincerity and maintain good character. Surround yourself with people who encourage faith and righteousness. Avoid despair, for Allah’s mercy is limitless and He rewards those who remain steadfast in belief and righteous action.

Even in moments of doubt, speak to Allah in prayer, ask for guidance and reflect on His blessings. Gratitude for what you have, combined with trust in His plan, brings contentment and a deep sense of inner peace.

Never forget (no matter how difficult life becomes, trust and reliance on Allah will light your path). Stay consistent in prayer, patient in trials and hopeful in your heart. With Allah by your side, every challenge can become a stepping stone to spiritual growth and resilience.`,
    category: "Religious",
  },
  {
    id: 3,
    title: "Football Practice Tips",
    content: `To improve your game, practice daily, focus on ball control and maintain physical fitness. Great football players know that consistent training and skill work make the difference between average and elite performance.

Start with ball control drills. Keeping the ball close to your feet helps you manage it under pressure during real games. Practice dribbling around cones, using both feet, and keeping the ball at your feet as you change directions. Exercises like juggling and controlled touches increase coordination and confidence with the ball.

Passing and receiving are also fundamental. Work on accurate short and long passes with a partner or against a wall. Controlling the ball quickly after it arrives prepares you for faster decision‑making in matches.

Conditioning is another key part of training. Football requires speed, stamina and agility, so include fitness drills in your routines. Sprint intervals, shuttle runs and ladder drills build endurance and improve how fast and efficiently you move on the pitch.

Agility also matters. Set up cone courses and weave through them at speed while controlling the ball. This helps mimic the real pace of matches and trains your body to react quickly. 

Balance training like lateral hops or quick direction changes increases your ability to stay steady when dribbling past defenders. Over time, these exercises combine strength and technique to make you a more complete player. 

Finally, always warm up before practice and stretch afterward to stay flexible and avoid injury. Set clear goals for each session and track your progress. With dedication, a balanced mix of drills and a focus on fitness and control, your football skills will keep improving.`,
    category: "Sports",
  },

  {
    id: 4,
    title: "Effective Study Techniques",
    content: `Academic success is not just about spending hours with your books, it’s about studying smart, not just hard. Using proven study techniques can dramatically improve retention, understanding and performance in exams.

Active Recall: Test yourself regularly instead of just reading or highlighting notes. Trying to remember key concepts without looking at your books strengthens your memory and reinforces learning. Use flashcards, quizzes or practice questions to apply this method effectively.

Spaced Repetition: Don’t cram all your studying into one session. Spread learning over days or weeks. Reviewing material at spaced intervals helps your brain store knowledge for the long term. 

Take Short Breaks: Studying for long hours without breaks leads to fatigue and decreased focus. Use techniques like the Pomodoro method (25–30 minutes of study followed by a 5-minute break) to maintain high concentration and productivity. Stand up, stretch or take a short walk during breaks to refresh your mind.

Organize Your Study Space: A clean, quiet and distraction free environment enhances focus. Make sure your study area has good lighting, comfortable seating and all the materials you need before you start.

Mix Study Methods: Combine reading, writing, summarizing and teaching others to reinforce understanding. Explaining what you’ve learned to a friend or even out loud to yourself can reveal gaps in knowledge and strengthen memory.

Set Goals and Track Progress: Define what you want to achieve in each study session. Tracking your progress keeps you motivated and ensures consistent improvement.

By practicing these techniques, you’ll not only retain information better but also reduce stress and make studying more effective. Remember, effective studying is a skill, the more you practice it, the better you get. Stay consistent, stay focused and success will follow.`,
    category: "Academics",
  },

  {
    id: 5,
    title: "Healthy Eating Habits",
    content: `Maintaining a healthy diet is one of the most important steps toward overall well-being. A balanced diet rich in fruits, vegetables, whole grains and lean proteins provides essential nutrients that fuel your body and mind.

Start by incorporating a variety of colourful fruits and vegetables into your meals. They are packed with vitamins, minerals and antioxidants that support immunity, digestion and energy levels.

Include whole grains like oats, brown rice and whole wheat bread. They provide long lasting energy and keep you feeling full longer, helping to maintain a healthy weight.

Lean proteins such as fish, poultry, eggs and legumes are essential for muscle repair, growth and overall body function. Protein also helps stabilize blood sugar levels, keeping you energized throughout the day.

Stay hydrated by drinking plenty of water. Avoid sugary drinks and excessive caffeine, which can affect energy and focus. Water supports digestion, circulation and overall organ function.

Limit processed and fast foods that are high in sugar, unhealthy fats and artificial additives. These can negatively impact your energy, mood and long term health.

Remember, healthy eating is about BALANCE AND CONSISTENCY rather than perfection. Planning meals, listening to your body’s hunger cues and making mindful food choices every day will gradually lead to better health and vitality.

By making small, sustainable changes and prioritizing nutrient dense foods, you can improve your energy, mental clarity and overall quality of life.`,
    category: "Health",
  },

  {
    id: 6,
    title: "Time Management Tips",
    content: `Time is one of your most valuable resources. Learning to manage it effectively increases productivity, reduces stress and helps you reach your goals.

Start by setting clear priorities. Focus on tasks that are most important and tackle them first. Break large tasks into smaller, manageable steps to avoid feeling overwhelmed.

Use tools like digital calendars, planners or task management apps to schedule your day. Allocate specific blocks for work, study, exercise and rest. Review your progress at the end of each day or week to stay on track.

Avoid procrastination by eliminating distractions. Turn off notifications, create a quiet workspace and commit to focused work sessions.

Take short breaks to refresh your mind. The Pomodoro technique (25–30) minutes of focused work followed by a 5 minute break is a great way to stay productive without burnout.

Remember, effective time management is about WORKING SMARTER, NOT HARDER. With practice, consistent scheduling and reflection on your routines, you’ll accomplish more while maintaining balance.`,
    category: "Personal Development",
  },
  {
    id: 7,
    title: "The Power of Positivity",
    content: `Positivity is one of the most powerful forces you can harness in your life. It shapes the way you think, act and respond to challenges, ultimately influencing your happiness and success.

A positive mindset allows you to approach obstacles with resilience. Instead of feeling defeated by setbacks, you learn to see opportunities for growth and improvement. Every challenge becomes a chance to strengthen your character.

Positivity also improves relationships. When you maintain a positive attitude, you radiate confidence and optimism, attracting supportive people and creating a more uplifting environment around you.

Practice gratitude daily. Acknowledge the small wins and blessings in your life, no matter how minor they seem. Gratitude shifts your focus from what’s lacking to what’s abundant, reinforcing a positive outlook.

Remember, positivity doesn’t mean ignoring difficulties. It means choosing to focus on solutions, hope and growth rather than dwelling on negativity. By cultivating this mindset consistently, you will notice better mental clarity, increased motivation and a greater sense of fulfillment.

Surround yourself with positivity through people, thoughts and actions and watch how it transforms the way you experience life.`,
    category: "Motivational",
  },
  {
    id: 8,
    title: "The Importance of Prayer",
    content: `Prayer is a source of strength, guidance and inner peace. It allows us to connect deeply with Allah and seek clarity in times of uncertainty.

Through prayer, we express gratitude for our blessings, seek forgiveness for our mistakes and find comfort during challenges. It serves as a reminder that we are never alone and that divine support is always available.

Consistency in prayer nurtures discipline and mindfulness. It helps structure our day around moments of reflection and spiritual growth, grounding our thoughts and actions in faith.

Prayer also strengthens our resilience. When life becomes overwhelming, turning to Allah in prayer provides calm and hope, enabling us to face difficulties with patience and courage.

Remember, prayer is more than a ritual, it is a conversation with the Creator. It cultivates humility, gratitude and trust in His plan, bringing peace to our hearts and clarity to our minds.

By making prayer a central part of daily life, we reinforce our faith, strengthen our moral compass and experience the profound spiritual benefits that come from a sincere connection with Allah.`,
    category: "Religious",
  },
];

function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  // Simulate fetching the post
  useEffect(() => {
    setTimeout(() => {
      const foundPost = allPosts.find((p) => p.id === parseInt(id));
      setPost(foundPost);
      setLoading(false);
    }, 800);
  }, [id]);

  if (loading) return <div>Loading post...</div>;
  if (!post) return <div>Post not found</div>;

  return (
    <div className="post-container">
      <span className="post-category">{post.category}</span>

      <h1 className="post-title">{post.title}</h1>

      <div className="post-content">{post.content}</div>

      <Link to="/" style={{ display: "inline-block", marginTop: "20px" }}>
        ← Back to Home
      </Link>
    </div>
  );
}

export default PostDetail;
