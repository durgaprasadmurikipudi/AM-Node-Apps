const yargs = require('yargs');

const notes = require('./notes');

yargs.version('0.0.1');

// command to add a note!
yargs.command({
  command: 'add',
  describe: 'Add a new note',
  builder: {
    title: {
      demandOption: true,
      type: 'string',
      describe: 'note title'
    },
    body: {
      demandOption: true,
      type: 'string',
      describe: 'note body'
    }
  },
  handler: function (argv) {
    notes.addNote(argv.title, argv.body);
  }
});

// command to remove a note!
yargs.command({
  command: 'remove',
  describe: 'remove a new note',
  builder: {
    title: {
      demandOption: true,
      type: 'string',
      description: 'title of note to be removed'
    }
  },
  handler: function (argv) {
    notes.removeNote(argv.title);
  }
});

// command to list all notes!
yargs.command({
  command: 'list',
  describe: 'list all notes',
  handler: function () {
    notes.listNotes();
  }
});

// command to view a note!
yargs.command({
  command: 'view',
  describe: 'view a note',
  builder: {
    title: {
      demandOption: true,
      type: 'string',
      description: 'title of note to be displayed'
    }
  },
  handler: function (argv) {
    notes.viewNote(argv.title);
  }
});

console.log(yargs.argv);