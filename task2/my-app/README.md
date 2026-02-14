# Lab 05 Task 2 (Lab 5.2)

## Why explicit generics?

- `useState<User[]>(INITIAL_DATA)` ensures state is always an array of `User`.
- With empty arrays TypeScript cannot infer the element type, so generics are needed.

## Why React.ChangeEvent instead of any?

- `React.ChangeEvent<HTMLInputElement>` guarantees `event.target.value` exists and is a string.
- It prevents mistakes at compile time (strict mode) and avoids unsafe `any`.

## Events

- Search input uses `React.ChangeEvent<HTMLInputElement>`.
- Clear button uses `React.MouseEvent<HTMLButtonElement>`.

Project compiles with strict TypeScript and zero `any`.
