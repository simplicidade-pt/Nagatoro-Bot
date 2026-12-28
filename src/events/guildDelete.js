const Guild = require("../models/guild");
const { isDatabaseConnected } = require("../core/database");

module.exports = async (client, guild) => {
  if (!isDatabaseConnected()) return;

  try {
    await Guild.deleteOne({ guildID: guild.id });
    console.log(`Removed configuration for guild: ${guild.id}`);
  } catch (err) {
    console.error(`Failed to delete guild ${guild.id}:`, err.message);
  }
};
