export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <article className="mx-auto max-w-3xl rounded-xl bg-white p-8 shadow-lg">

        {/* Title */}
        <h1 className="mb-6 text-4xl font-bold text-gray-800">
          How to Use Tailwind CSS
        </h1>

        {/* Introduction */}
        <p className="mb-6 text-gray-600">
          Tailwind CSS is a utility-first CSS framework that lets you style
          websites quickly without writing custom CSS files. Instead of defining
          classes in CSS, you compose small utility classes directly in your JSX.
        </p>

        {/* Section 1: Buttons */}
        <h2 className="mb-2 text-2xl font-semibold text-gray-800">1. Live Buttons</h2>
        <p className="mb-4 text-gray-600">
          Here are some examples of buttons styled with Tailwind classes:
        </p>

        <div className="flex gap-4 mb-4">
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
            Blue Button
          </button>
          <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition-colors">
            Green Button
          </button>
          <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors">
            Red Button
          </button>
        </div>

        {/* Code snippet */}
        <div className="mb-6 rounded-lg bg-gray-900 p-4 text-sm text-green-400 font-mono">
          &lt;button class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"&gt;Blue Button&lt;/button&gt;<br />
          &lt;button class="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"&gt;Green Button&lt;/button&gt;<br />
          &lt;button class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"&gt;Red Button&lt;/button&gt;
        </div>

        {/* Section 2: Why Tailwind */}
        <h2 className="mb-2 text-2xl font-semibold text-gray-800">2. Why Use Tailwind?</h2>
        <ul className="mb-6 list-disc pl-6 text-gray-600">
          <li>Faster development</li>
          <li>No custom CSS files needed</li>
          <li>Responsive and mobile-first by default</li>
          <li>Highly customizable</li>
        </ul>

        {/* Section 3: Example Cards */}
        <h2 className="mb-2 text-2xl font-semibold text-gray-800">3. Example Cards</h2>

        {/* Card 1 */}
        <div className="mb-6 rounded-lg border p-6 shadow-md hover:shadow-xl transition-shadow">
          <h3 className="text-xl font-bold text-gray-800">Beautiful Card</h3>
          <p className="mt-2 text-gray-600">
            This card is styled entirely using Tailwind utility classes.
          </p>
          <button className="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition-colors">
            Learn More
          </button>
        </div>

        {/* Card 2 */}
        <div className="mb-6 rounded-lg border p-6 shadow-md hover:shadow-xl transition-shadow">
          <h3 className="text-xl font-bold text-gray-800">Another Card Example</h3>
          <p className="mt-2 text-gray-600">
            You can change colors, shadows, borders, and spacing with Tailwind classes.
          </p>
          <button className="mt-4 rounded bg-green-600 px-4 py-2 text-white hover:bg-green-700 transition-colors">
            Try It
          </button>
        </div>

        {/* Footer */}
        <footer className="mt-10 border-t pt-4 text-center text-sm text-gray-500">
          Tutorial Blog • Built with Next.js & Tailwind CSS
        </footer>
      </article>
    </main>
  );
}


