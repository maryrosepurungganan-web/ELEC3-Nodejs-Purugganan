
# ELEC 3 - Node.js Programming

## Student Information

- **Full Name:** MARY ROSE A. PURUGGANAN
- **Section:** IV-BSIT C
- **Course:** ELEC 3 - Node.js Programming
- **Submission:** Set 1

## Project Overview

This repository contains my self-paced learning activities for ELEC 3. These activities demonstrate Node.js package management, custom modules, mathematical operations, file handling, and error handling.

## Set 1 Activities

| Activity | Description | Folder |
|---|---|---|
| N1 | Project Setup and Package Management | [View N1](set1/n1-setup) |
| N2 | Modular Calculator | [View N2](set1/n2-calculator) |
| N3 | File Manager with fs and path | [View N3](set1/n3-file-manager) |

---

## N1 - Project Setup and Package Management

This activity demonstrates npm initialization, package installation, dependencies, development dependencies, and npm scripts.

### How to Run

From the repository root:

```powershell
cd set1/n1-setup
npm install
npm start
```

### Screenshots

**Version Check**

![Version Check](set1/n1-setup/screenshots/01_version_check.png)

**Package Configuration**

![Package JSON](set1/n1-setup/screenshots/02_package_json.png)

**Program Output**

![NPM Start](set1/n1-setup/screenshots/03_npm_start.png)

### Written Answers

[View N1 Answers](set1/n1-setup/N1_answers.docx)

---

## N2 - Modular Calculator

This activity demonstrates custom modules, built-in modules, command-line arguments, mathematical functions, and error handling.

### How to Run

From the repository root:

```powershell
node set1/n2-calculator/index.js add 20 5
node set1/n2-calculator/index.js subtract 20 5
node set1/n2-calculator/index.js multiply 20 5
node set1/n2-calculator/index.js divide 20 5
node set1/n2-calculator/index.js average 20 5
```

### Error Handling Tests

```powershell
node set1/n2-calculator/index.js divide 20 0
node set1/n2-calculator/index.js square 20 5
```

### Screenshots

**Addition**

![Addition](set1/n2-calculator/screenshots/01_addition.png)

**Subtraction**

![Subtraction](set1/n2-calculator/screenshots/02_subtraction.png)

**Multiplication**

![Multiplication](set1/n2-calculator/screenshots/03_multiplication.png)

**Division**

![Division](set1/n2-calculator/screenshots/04_division.png)

**Average**

![Average](set1/n2-calculator/screenshots/05_average.png)

**Division by Zero**

![Division by Zero](set1/n2-calculator/screenshots/06_division_by_zero.png)

**Unknown Operation**

![Unknown Operation](set1/n2-calculator/screenshots/07_unknown_operation.png)

---

## N3 - File Manager with fs and path

This activity demonstrates file creation, reading, updating, deletion, listing, and error handling using the built-in fs and path modules.

### How to Run

From the repository root:

```powershell
node set1/n3-file-manager/index.js create demo.txt "Hello Node.js"
node set1/n3-file-manager/index.js read demo.txt
node set1/n3-file-manager/index.js update demo.txt "Learning file management"
node set1/n3-file-manager/index.js list
node set1/n3-file-manager/index.js delete demo.txt
```

### Screenshots

**Create Files**

![Create Files](set1/n3-file-manager/screenshots/01_create_files.png)

**Read File**

![Read File](set1/n3-file-manager/screenshots/02_read_file.png)

**Update File**

![Update File](set1/n3-file-manager/screenshots/03_update_file.png)

**Delete File**

![Delete File](set1/n3-file-manager/screenshots/04_delete_file.png)

**List Files**

![List Files](set1/n3-file-manager/screenshots/05_list_files.png)

**Read Missing File**

![Read Missing File](set1/n3-file-manager/screenshots/06_read_missing_file.png)

**Delete Missing File**

![Delete Missing File](set1/n3-file-manager/screenshots/07_delete_missing_file.png)

---

## Technologies Used

- Node.js
- JavaScript
- npm
- Day.js
- Nodemon
- Visual Studio Code
- Git and GitHub

## Learning References

- [Node.js Crash Course - Traversy Media](https://www.youtube.com/watch?v=32M1al-Y6Ag)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)

## Author

MARY ROSE A. PURUGGANAN

IV-BSIT C


---

# Set 2 - Node.js Programming Activities

**Full Name:** Mary Rose A. Purugganan  
**Section:** IV-BSIT C  
**Course:** ELEC 3 - Node.js Programming

## Activities

| Activity | Description | Folder |
|---|---|---|
| N4 | Basic HTTP Server | [N4 Folder](set2/n4-server) |
| N5 | REST-style Courses API | [N5 Folder](set2/n5-api) |
| N6 | Middleware and API Testing | [N6 Folder](set2/n6-middleware) |

## N4 - Basic HTTP Server

This activity demonstrates a basic web server using
the built-in HTTP module of Node.js. It supports
different pages and handles invalid URLs.

### How to Run

```bash
cd set2/n4-server
node index.js
```

Open http://localhost:8000 in a browser.

### Screenshots

**Home Page**

![Home](set2/n4-server/screenshots/n4_home.png)

**About Page**

![About](set2/n4-server/screenshots/n4_about.png)

**Contact Page**

![Contact](set2/n4-server/screenshots/n4_contact.png)

**404 Page**

![404](set2/n4-server/screenshots/n4_404.png)

---

## N5 - REST-style Courses API

This activity demonstrates GET, POST, PUT, and DELETE
requests using Node.js and Express. The course records
are stored in an array.

### How to Run

```bash
cd set2/n5-api
npm ci
node index.js
```

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/courses | Get all courses |
| GET | /api/courses/:id | Get a specific course |
| POST | /api/courses | Add a course |
| PUT | /api/courses/:id | Update a course |
| DELETE | /api/courses/:id | Delete a course |

[View API Documentation](set2/n5-api/README.md)

### Screenshots

**GET All Courses**

![GET All](set2/n5-api/screenshots/n5_get_all_courses.png)

**GET Single Course**

![GET Single](set2/n5-api/screenshots/n5_get_single_course.png)

**POST Course**

![POST](set2/n5-api/screenshots/n5_post_course.png)

**PUT Course**

![PUT](set2/n5-api/screenshots/n5_put_course.png)

**DELETE Course**

![DELETE](set2/n5-api/screenshots/n5_delete_course.png)

**Course Not Found**

![404](set2/n5-api/screenshots/n5_course_not_found.png)

---

## N6 - Middleware and API Testing

This activity extends the Courses API by adding
custom logger and JSON middleware. The logger
displays the HTTP method, URL, date, and time
of incoming requests.

### How to Run

```bash
cd set2/n6-middleware
npm ci
node index.js
```

Use Postman to test the API endpoints.

### Screenshots

**GET All Courses**

![GET All](set2/n6-middleware/screenshots/n6_get_all_courses.png)

**GET Single Course**

![GET Single](set2/n6-middleware/screenshots/n6_get_single_course.png)

**POST Course**

![POST](set2/n6-middleware/screenshots/n6_post_course.png)

**PUT Course**

![PUT](set2/n6-middleware/screenshots/n6_put_course.png)

**DELETE Course**

![DELETE](set2/n6-middleware/screenshots/n6_delete_course.png)

**Logger Output**

![Logger](set2/n6-middleware/screenshots/n6_logger_output.png)

### Written Explanation

[View N6 Answers](set2/n6-middleware/N6_answers.docx)

## Technologies Used

- Node.js
- JavaScript
- Express
- Postman
- VSCodium
- Git and GitHub

## Learning Reference

[Node.js Crash Course - Traversy Media](https://www.youtube.com/watch?v=32M1al-Y6Ag)
