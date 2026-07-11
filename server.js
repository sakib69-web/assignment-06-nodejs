const http = require("http");

const server = http.createServer((req, res) => {
  
if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
      <html>
        <head>
            <title>Home</title>
            <script src="https://cdn.tailwindcss.com"></script>
        </head>

        <body class="bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 min-h-screen flex items-center justify-center">

            <div class="bg-white w-full max-w-3xl p-10 rounded-3xl shadow-2xl text-center">

                <h1 class="text-5xl font-extrabold text-blue-700 mb-6">
                    Home Page
                </h1>

                <p class="text-lg text-gray-600 leading-8 mb-8">
                    Welcome to our Home Page. Explore our website to learn more about our
                    services, our mission, and how we can help you. We are committed to
                    providing a modern, responsive, and user-friendly experience for every
                    visitor.
                </p>

                <nav class="flex justify-center gap-5 border-t pt-6">

                    <a href="/"
                        class="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition duration-300 shadow-md">
                        Home
                    </a>

                    <a href="/about"
                        class="px-6 py-3 bg-purple-600 text-white rounded-full hover:bg-purple-700 transition duration-300 shadow-md">
                        About
                    </a>

                    <a href="/contact"
                        class="px-6 py-3 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition duration-300 shadow-md">
                        Contact
                    </a>

                </nav>

            </div>

        </body>
        </html>
    `);
  } else if (req.url === "/about") {
    res.end(`
      <html>
        <head>
            <title>About</title>
            <script src="https://cdn.tailwindcss.com"></script>
        </head>

        <body class="bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 min-h-screen flex items-center justify-center">

            <div class="bg-white w-full max-w-3xl p-10 rounded-3xl shadow-2xl text-center">

                <h1 class="text-5xl font-extrabold text-purple-700 mb-6">
                    About Us
                </h1>

                <p class="text-lg text-gray-600 leading-8 mb-8">
                    Welcome to our About Page. We are dedicated to creating modern,
                    responsive, and user-friendly websites using the latest web
                    technologies. Our mission is to provide high-quality solutions
                    that make the web experience simple, beautiful, and enjoyable
                    for everyone.
                </p>

                <nav class="flex justify-center gap-5 border-t pt-6">

                    <a href="/"
                        class="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition duration-300 shadow-md">
                        Home
                    </a>

                    <a href="/about"
                        class="px-6 py-3 bg-purple-700 text-white rounded-full shadow-md">
                        About
                    </a>

                    <a href="contact.html"
                        class="px-6 py-3 bg-pink-600 text-white rounded-full hover:bg-pink-700 transition duration-300 shadow-md">
                        Contact
                    </a>

                </nav>

            </div>

        </body>
        </html>
    `);
  }
  
});

const PORT = 5000;

server.listen(PORT, () => {
  console.log("Server is running at PORT: " + PORT);
});