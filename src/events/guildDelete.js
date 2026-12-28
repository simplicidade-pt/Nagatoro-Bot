const Guild = require("../models/guild");

module.exports = async (client, guild) => {
  try {
    await Guild.deleteOne({ guildID: guild.id });
    console.log(`Removed configuration for guild: ${guild.id}`);
  } catch (err) {
    console.error(`Failed to delete guild ${guild.id}:`, err.message);
  }
};
