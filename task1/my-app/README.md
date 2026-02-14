# Lab 05 Task 1 (Lab 5.1)

## Types

- User interface: describes user object (name, email, age).
- SkillLevel type: union type "Beginner" | "Intermediate" | "Expert".
- Skill interface: describes a skill (id, name, level).

## Components

- UserCard.tsx: typed props with optional isActive?: boolean and children: React.ReactNode.
- SkillList.tsx: typed skills: Skill[] and renders skills with conditional badge based on level.

Project compiles with strict TypeScript and no any.
