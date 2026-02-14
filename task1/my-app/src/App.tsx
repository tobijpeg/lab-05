// src/App.tsx
import "./App.css";
import UserCard from "./UserCard";
import SkillList from "./SkillList";
import type { Skill, User } from "./types";

function App() {
  const user: User = {
    name: "Alice Johnson",
    email: "alice@mail.com",
    age: 25,
  };

  const skills: Skill[] = [
    { id: 1, name: "React", level: "Intermediate" },
    { id: 2, name: "TypeScript", level: "Beginner" },
    { id: 3, name: "Node.js", level: "Expert" },
  ];

  return (
    <div style={{ maxWidth: 520, margin: "40px auto", fontFamily: "Arial" }}>
      <UserCard user={user} isActive={true}>
        <p>
          <b>Bio:</b> I like building UI and learning TypeScript.
        </p>
      </UserCard>

      <h3 style={{ marginTop: 20 }}>Skills</h3>
      <SkillList skills={skills} />
    </div>
  );
}

export default App;