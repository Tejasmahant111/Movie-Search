import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-green-950">About Movie Search</h1>
        <p className="text-green-600 mt-2">
          A simple, fast movie finder built for learning React patterns—search, pagination,
          and detail views—powered by the OMDb API.
        </p>
      </header>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-green-800">What you can do</h2>
        <ul className="list-disc list-inside text-green-600 mt-3 space-y-1">
          <li>Search movies by title and browse results with pagination.</li>
          <li>Open a movie to see details like plot, cast, and ratings.</li>
          <li>(Optional) Save favorites locally for quick access.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-green-800">Tech stack</h2>
        <ul className="list-disc list-inside text-green-600 mt-3 space-y-1">
          <li>React + React Router for SPA navigation.</li>
          <li>Fetch/Axios for API requests.</li>
          <li>Tailwind CSS for styling (utility-first).</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-green-800">Data source</h2>
        <p className="text-green-600 mt-3">
          This project uses the <span className="font-medium">OMDb API</span> for movie data.
          You’ll need your own API key. Please review OMDb’s terms of use and attribution
          notes at <a className="underline hover:text-orange-400" href="https://www.omdbapi.com" target="_blank" rel="noreferrer">omdbapi.com</a>.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-green-800">Project goals</h2>
        <p className="text-green-600 mt-3">
          The aim is to practice clean component structure, debounced search, request
          cancellation, error/empty states, and accessible UI—all with minimal dependencies.
        </p>
      </section>

    </div>
  );
}
