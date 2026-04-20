import { useState, useEffect } from "react";

function App() {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);
  const [likedQuotes, setLikedQuotes] = useState([]);

  
  useEffect(() => {
    const savedLikes = JSON.parse(localStorage.getItem("likes")) || [];
    setLikedQuotes(savedLikes);
  }, []);

  // Fetch Quote
  const fetchQuote = async () => {
    setLoading(true);

    try {
      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();

      setQuote(data.quote);
      setAuthor(data.author);
    } catch (err) {
      console.log("Error:", err);
      setQuote("Error fetching quote");
      setAuthor("");
    }

    setLoading(false);
  };

  
  useEffect(() => {
    fetchQuote();
  }, []);

  
  useEffect(() => {
    localStorage.setItem("likes", JSON.stringify(likedQuotes));
  }, [likedQuotes]);

  // Like Toggle
  const handleLike = () => {
    const exists = likedQuotes.find((q) => q.quote === quote);

    if (exists) {
      setLikedQuotes(likedQuotes.filter((q) => q.quote !== quote));
    } else {
      setLikedQuotes([...likedQuotes, { quote, author }]);
    }
  };

  return (
   <div
    style={{
      minHeight: "100vh",
      background: "#0f172a",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "sans-serif",
      color: "white",
    }}
  >
    <div
      style={{
        background: "#1e293b",
        padding: "30px",
        borderRadius: "16px",
        width: "400px",
        textAlign: "center",
        boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
      }}
    >
      <h1 style={{
    fontSize: "28px",
    marginBottom: "20px",
    lineHeight: "1.3",
  }}>
    🌞 Motivation Dashboard
    </h1>

      {loading ? (
        <p>Loading...</p>
      ) : quote ? (
        <>
          <h2 style={{ fontStyle: "italic" }}>"{quote}"</h2>
          <p style={{ marginTop: "10px", opacity: 0.7 }}>
            - {author}
          </p>
        </>
      ) : (
        <p>No quote yet</p>
      )}

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={fetchQuote}
          disabled={loading}
          style={{
            padding: "10px 15px",
            marginRight: "10px",
            borderRadius: "8px",
            border: "none",
            background: "#3b82f6",
            color: "white",
            cursor: "pointer",
          }}
        >
          New Quote
        </button>

        <button
          onClick={handleLike}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            border: "none",
            background: "#ef4444",
            color: "white",
            cursor: "pointer",
          }}
        >
          ❤️ Like
        </button>
      </div>

      <p style={{ marginTop: "15px" }}>
        Total Likes: {likedQuotes.length}
      </p>

      <div style={{ marginTop: "20px", textAlign: "left" }}>
        <h3>Liked Quotes</h3>
        <ul style={{ paddingLeft: "20px" }}>
          {likedQuotes.map((q, index) => (
            <li key={index} style={{ marginBottom: "10px" }}>
              "{q.quote}" - {q.author}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
  );
}

export default App;