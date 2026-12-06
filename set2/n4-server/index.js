
const http = require("http");

const PORT = 8000;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");

    if (req.url === "/") {
        res.statusCode = 200;
        res.end(`
            <h1>Welcome to My Website</h1>
            <p>Name: Mary Rose A. Purugganan</p>
            <p>Section: IV-BSIT C</p>
            <p>ELEC 3 - Node.js Programming</p>
            <a href="/">Home</a> |
            <a href="/about">About</a> |
            <a href="/contact">Contact</a>
        `);

    } else if (req.url === "/about") {
        res.statusCode = 200;
        res.end(`
            <h1>About Me</h1>
            <p>I am a fourth-year BS Information Technology student.</p>
            <p>This website demonstrates basic HTTP routing.</p>
            <a href="/">Home</a> |
            <a href="/contact">Contact</a>
        `);

    } else if (req.url === "/contact") {
        res.statusCode = 200;
        res.end(`
            <h1>Contact Page</h1>
            <p>Name: Mary Rose A. Purugganan</p>
            <p>Section: IV-BSIT C</p>
            <a href="/">Home</a> |
            <a href="/about">About</a>
        `);

    } else {
        res.statusCode = 404;
        res.end(`
            <h1>404 - Page Not Found</h1>
            <p>The requested page does not exist.</p>
            <a href="/">Return to Home</a>
        `);
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
