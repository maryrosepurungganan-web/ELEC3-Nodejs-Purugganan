
# N5 - REST-style Courses API

**Name:** Mary Rose A. Purugganan  
**Section:** IV-BSIT C  
**Course:** ELEC 3 - Node.js Programming

This activity uses Node.js and Express to manage
course records stored in an array.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/courses | Retrieve all courses |
| GET | /api/courses/:id | Retrieve a specific course |
| POST | /api/courses | Add a new course |
| PUT | /api/courses/:id | Update a course |
| DELETE | /api/courses/:id | Remove a course |

## How to Run

1. Run `npm ci`.
2. Run `node index.js`.
3. Open `http://localhost:8000/api/courses`.

## Status Codes

- 200 - Successful request
- 201 - Created
- 400 - Invalid request
- 404 - Not found
