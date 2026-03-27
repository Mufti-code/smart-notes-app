function fetchNotesFromAPI() {
  // Simulate API
  return new Promise(resolve => {
    setTimeout(() => {
      const fakeNotes = [
        { text: "Finish portfolio", category: "work" },
        { text: "Buy groceries", category: "personal" }
      ];
      notes = fakeNotes;
      saveNotes();
      renderNotes();
      resolve();
    }, 500);
  });
}

// Init fetch
fetchNotesFromAPI();