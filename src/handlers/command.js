const fs = require("fs");
const path = require("path");

module.exports = (client) => {
  const commandsDir = path.join(__dirname, "..", "commands");
  const categories = fs
    .readdirSync(commandsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);

  let loaded = 0;
  let failed = 0;

  for (const category of categories) {
    const categoryPath = path.join(commandsDir, category);
    const files = fs
      .readdirSync(categoryPath)
      .filter((file) => file.endsWith(".js"));

    for (const file of files) {
      const command = require(path.join(categoryPath, file));
      if (command && command.name) {
        client.commands.set(command.name, command);
        loaded++;

        if (Array.isArray(command.aliases)) {
          for (const alias of command.aliases) {
            client.aliases.set(alias, command.name);
          }
        }
      } else {
        console.warn(`Skipped invalid command file: ${category}/${file}`);
        failed++;
      }
    }
  }

  console.log(`Commands loaded: ${loaded}${failed ? ` (${failed} failed)` : ""}`);
};
