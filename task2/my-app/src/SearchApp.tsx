// src/SearchApp.tsx
import React, { useState } from "react";
import type { User } from "./types";
import UserCard from "./UserCard";

const INITIAL_DATA: User[] = [
    { name: "Alice", email: "alice@mail.com", age: 25 },
    { name: "Bob", email: "bob@mail.com", age: 30 },
    { name: "Charlie", email: "charlie@mail.com", age: 22 },
    { name: "Diana", email: "diana@mail.com", age: 28 },
    { name: "Ethan", email: "ethan@mail.com", age: 35 },
];

const SearchApp = () => {
    const [users] = useState<User[]>(INITIAL_DATA);
    const [filteredUsers, setFilteredUsers] = useState<User[]>(INITIAL_DATA);
    const [searchTerm, setSearchTerm] = useState("");

    const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
        const term = event.target.value;
        setSearchTerm(term);

        setFilteredUsers(
            users.filter((u) =>
                u.name.toLowerCase().includes(term.toLowerCase())
            )
        );
    };

    const handleClear = (event: React.MouseEvent<HTMLButtonElement>) => {
        setSearchTerm("");
        setFilteredUsers(users);
    };

    return (
        <div style={{ maxWidth: 520, margin: "40px auto", fontFamily: "Arial" }}>
            <h2>User Search</h2>

            <input
                value={searchTerm}
                onChange={handleSearch}
                placeholder="Search by name..."
                style={{ width: "100%", padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
            />

            <button
                onClick={handleClear}
                style={{ marginTop: 10, padding: "8px 12px", borderRadius: 8, border: "1px solid #ccc" }}
            >
                Clear
            </button>

            <div style={{ marginTop: 20 }}>
                {filteredUsers.length === 0 ? (
                    <p>No results found</p>
                ) : (
                    filteredUsers.map((u) => (
                        <div key={u.email} style={{ marginBottom: 12 }}>
                            <UserCard user={u}>
                                <p>Status: Active user</p>
                            </UserCard>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default SearchApp;