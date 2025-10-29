import React, { useState } from "react";

export default function Search({ onSearch, defaultValue = "" }) {
  const [text, setText] = useState(defaultValue);

  function submit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onSearch(text.trim());
  }

  return (
    <form className="search" onSubmit={submit}>
      <input
        type="search"
        placeholder="Enter city (e.g. London, Tokyo, New York)"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="City"
      />
      <button type="submit" className="btn">Search</button>
    </form>
  );
}
