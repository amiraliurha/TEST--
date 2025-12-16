import "./Notes.css";

function Notes({ note, notes, setNotes }) {

  const clickHandler = (id) => {
    const newList = notes.filter((item) => item.id !== id);
    setNotes(newList);
  };

  const finishedHandler = (id) => {
    setNotes(prevNotes =>
      prevNotes.map(item =>
        item.id === id
          ? { ...item, finished: !item.finished }
          : item
      )
    );
  };

  return (
    <ul className="note-list">
      <li className={`note-item ${note.finished ? "finished" : ""}`}>
        <div className="note-item-group">
          <span className="note-title">{note.Title}</span>
          <span className="note-date">{note.id}</span>
          <h4>{note.Description}</h4>
        </div>

        <button
          onClick={() => clickHandler(note.id)}
          className="delete-button"
          aria-label="Delete note"
        >
          <i className="fas fa-trash"></i>
        </button>
        <button
          onClick={() => finishedHandler(note.id)}
          className="finished-button"
          aria-label="Finish note"
        >
          <i className="fa-solid fa-check"></i>
        </button>
      </li>
    </ul>
  );
}

export default Notes;