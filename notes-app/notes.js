const fs = require("fs");

const addNote = (title, body) => {
  const notes = loadNotes();

  if (isDuplicateNote(title, notes)) {
    console.log("Notes already taken!");
    return;
  }

  notes.push({
    title,
    body
  });

  saveNotes(notes);

  console.log(`Note ""${title}"" added`);
};

const removeNote = targetTitle => {
  if (isNotesCreated()) {
    const notes = loadNotes();
    const newNotes = notes.filter(({ title }) => title !== targetTitle);

    if (newNotes.length === notes.length) {
      console.log(`Note: "${targetTitle}" not found`);
      return;
    }

    saveNotes(newNotes);
    console.log(`Note: "${targetTitle}" removed`);
    return;
  }

  console.log("No notes created yet");
};

const listNotes = () => {
  if (isNotesCreated()) {
    const notes = loadNotes();
    
    if(notes.length === 0) {
      console.log('No notes found');
      return;
    }
    
    notes.map(note => console.log(`${note.title}: ${note.body}`));
    return;
  }

  console.log("No notes created yet");
};

const viewNote = targetTitle => {
  if (isNotesCreated()) {
    const notes = loadNotes();
    const requiredNote = notes.filter(({ title }) => title === targetTitle);

    if (requiredNote.length > 0) {
      console.log(`${requiredNote[0].title}: ${requiredNote[0].body}`);
      return;
    }

    console.log("No note found");
    return;
  }

  console.log("No notes created yet");
};

const isNotesCreated = () => fs.existsSync("notes.json");

const isDuplicateNote = (targetTitle = "", notes = []) =>
  notes.filter(({ title }) => title === targetTitle).length > 0;

const loadNotes = () => {
  if (isNotesCreated())
    return JSON.parse(fs.readFileSync("notes.json").toString());

  return [];
};

const saveNotes = notes => {
  fs.writeFileSync("notes.json", JSON.stringify(notes));
};
module.exports = {
  addNote,
  saveNotes,
  removeNote,
  listNotes,
  viewNote
};
