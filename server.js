// server.js
import express from "express";
import cors from "cors";
import neo4j from "neo4j-driver";

const app = express();
app.use(cors());
app.use(express.json());

// Connect to Neo4j
const driver = neo4j.driver(
  "neo4j+s://cbbfad30.databases.neo4j.io",
  neo4j.auth.basic("neo4j", "9n5uN-1lf5S4_xq6zFg2Ukorb-qKF4DNVz-i6a1UzEw")
);

// ✅ Add a user
app.post("/user", async (req, res) => {
  const { name } = req.body;
  const session = driver.session();
  try {
    const result = await session.run(
      "CREATE (u:User {name: $name}) RETURN u",
      { name }
    );
    res.json(result.records[0].get("u").properties);
  } finally {
    await session.close();
  }
});

// ✅ Get all users
app.get("/users", async (req, res) => {
  const session = driver.session();
  try {
    const result = await session.run("MATCH (u:User) RETURN u");
    const users = result.records.map(r => r.get("u").properties);
    res.json(users);
  } finally {
    await session.close();
  }
});

// ✅ Add friendship
app.post("/friend", async (req, res) => {
  const { user1, user2 } = req.body;
  const session = driver.session();
  try {
    await session.run(
      `MATCH (a:User {name:$user1}), (b:User {name:$user2})
       CREATE (a)-[:FRIENDS_WITH]->(b)`,
      { user1, user2 }
    );
    res.json({ message: `${user1} is now friends with ${user2}` });
  } finally {
    await session.close();
  }
});

// ✅ Get friends of a user
app.get("/friends/:name", async (req, res) => {
  const { name } = req.params;
  const session = driver.session();
  try {
    const result = await session.run(
      "MATCH (u:User {name:$name})-[:FRIENDS_WITH]->(f) RETURN f",
      { name }
    );
    const friends = result.records.map(r => r.get("f").properties);
    res.json(friends);
  } finally {
    await session.close();
  }
});

app.listen(3001, () => console.log("🚀 Server running on http://localhost:3001"));
