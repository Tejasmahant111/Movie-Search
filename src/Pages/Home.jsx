  import React, { useState } from "react";
  import Card from "../Components/Card";

  function Home() {
    const [query, setQuery] = useState("");
    

    const handleSearch = () => {
      console.log("Searching for:", query); 
      
    };

    return (
      <div className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h1 className="text-4xl font-bold text-green-950 mb-4">
          Find Your Favourite Movie
        </h1>
        <h3 className="text-lg text-green-800 mb-8">
          Search from a vast collection of movies and get instant results.
        </h3>

        <div className="flex justify-center gap-2 max-w-lg mx-auto">
          <input
            type="text"
            placeholder="Enter movie title..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 p-3 rounded bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <button
            onClick={handleSearch}
            className="bg-orange-500 hover:bg-orange-400 text-white px-6 py-3 rounded font-semibold transition-colors"
          >
            Search
          </button>
        </div>
        
      </div>
    );
  }

  export default Home;
