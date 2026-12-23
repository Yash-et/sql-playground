
export interface SQLLesson {
  id: string
  title: string
  topic: string
  description: string
  instruction: string
  tip: string
  starterSql: string
  expectedSql: string
}

export const lessons: SQLLesson[] = [
  {
    id: 'select',
    title: 'Retrieve data with SELECT',
    topic: 'SELECT',
    description: 'Learn how to retrieve information from a database table.',
    instruction: 'Select all columns from the users table.',
    tip: 'Use SELECT * to retrieve every column from a table.',
    starterSql: 'SELECT * FROM users;',
    expectedSql: 'SELECT * FROM users;',
  },
  {
    id: 'where',
    title: 'Filter records with WHERE',
    topic: 'WHERE',
    description: 'Retrieve only records that match a condition.',
    instruction: 'Select all users whose age is greater than 25.',
    tip: 'WHERE applies a condition to filter rows.',
    starterSql: 'SELECT * FROM users;',
    expectedSql: 'SELECT * FROM users WHERE age > 25;',
  },
  {
    id: 'order-by',
    title: 'Sort results with ORDER BY',
    topic: 'ORDER BY',
    description: 'Control the order in which query results appear.',
    instruction: 'Select all users and sort them by age in ascending order.',
    tip: 'ORDER BY sorts results. ASC is ascending; DESC is descending.',
    starterSql: 'SELECT * FROM users;',
    expectedSql: 'SELECT * FROM users ORDER BY age ASC;',
  },
  {
    id: 'limit',
    title: 'Limit results',
    topic: 'LIMIT',
    description: 'Return only a specified number of records.',
    instruction: 'Retrieve only the first five users.',
    tip: 'LIMIT restricts the number of rows returned.',
    starterSql: 'SELECT * FROM users;',
    expectedSql: 'SELECT * FROM users LIMIT 5;',
  },
  {
    id: 'insert',
    title: 'Add records with INSERT',
    topic: 'INSERT',
    description: 'Add a new record to an existing table.',
    instruction: 'Insert a user named Alex who is 28 years old.',
    tip: 'Use INSERT INTO with column names and corresponding VALUES.',
    starterSql: "INSERT INTO users (name, age) VALUES ('Alex', 28);",
    expectedSql: "INSERT INTO users (name, age) VALUES ('Alex', 28);",
  },
  {
    id: 'update',
    title: 'Modify records with UPDATE',
    topic: 'UPDATE',
    description: 'Change values in existing records.',
    instruction: "Update Alex's age to 29.",
    tip: 'Always consider a WHERE clause with UPDATE to avoid changing every row.',
    starterSql: "UPDATE users SET age = 29 WHERE name = 'Alex';",
    expectedSql: "UPDATE users SET age = 29 WHERE name = 'Alex';",
  },
  {
    id: 'delete',
    title: 'Remove records with DELETE',
    topic: 'DELETE',
    description: 'Remove selected records from a table.',
    instruction: "Delete the user named Alex.",
    tip: 'Use WHERE with DELETE to avoid removing every record.',
    starterSql: "DELETE FROM users WHERE name = 'Alex';",
    expectedSql: "DELETE FROM users WHERE name = 'Alex';",
  },
]
