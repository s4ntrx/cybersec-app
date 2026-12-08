export const labPaths = ["03-malware-analysis/ransomware/emulation"];

export const isLabPath = (path) => labPaths.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));

export const labRules = [
  {
    title: "Use a disposable virtual machine",
    text: "Take a snapshot first and roll back when you finish. Never run this on a computer that holds data you care about.",
  },
  {
    title: "Let the generator create a new folder",
    text: "Run generate_inventory.py on a folder that does not exist yet, then point the emulator at that folder only. The generator marks any folder you give it as a valid target, so never aim it at a folder with real files.",
  },
  {
    title: "Keep the default note name",
    text: "Do not pass a path to --note-name. The script writes the note to whatever path it receives and overwrites any file already there.",
  },
  {
    title: "Expect extra files",
    text: "The emulator leaves Base64 copies ending in .locked and a note file. Your original files are not changed. Delete the copies when the exercise ends.",
  },
  {
    title: "Tell your security team first",
    text: "Antivirus and EDR products can flag this pattern as real ransomware, and on a shared network it can start a real incident response.",
  },
];
