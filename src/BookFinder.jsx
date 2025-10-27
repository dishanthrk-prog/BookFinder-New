import { useState } from "react";

export default function BookFinder() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchBooks = async () => {
    setLoading(true);
    const res = await fetch(
      `https://openlibrary.org/search.json?title=${query}`
    );
    const data = await res.json();
    setBooks(data.docs.slice(0, 20)); // limit to 20 results
    setLoading(false);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-center">📚 Book Finder</h1>
      <div className="flex gap-2 justify-center mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a book..."
          className="border p-2 w-2/3 rounded"
        />
        <button
          onClick={searchBooks}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Search
        </button>
      </div>

      {loading && <p className="text-center">Loading...</p>}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {books.map((book) => (
          <div key={book.key} className="border p-2 rounded shadow">
            <img
              src={
                book.cover_i
                  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                  : "https://via.placeholder.com/150x200?text=No+Cover"
              }
              alt={book.title}
              className="w-full h-48 object-cover rounded"
            />
            <h2 className="font-semibold mt-2 text-sm">{book.title}</h2>
            <p className="text-xs text-gray-600">{book.author_name?.[0]}</p>
            <p className="text-xs text-gray-500">{book.first_publish_year}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
