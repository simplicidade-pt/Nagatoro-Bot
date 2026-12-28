const configs = require("../../config/settings.json");
const colors = require("../../config/colors.json");
const { createEmbed } = require("../../core/embed");

module.exports = {
  name: "play",
  category: "music",
  description: "Play a track in your current voice channel",
  usage: "play <query>",
  run: async (client, message) => {
    const embed = createEmbed({
      title: configs.err_title_music,
      description:
        "Live voice playback is disabled in this version while audio dependencies are upgraded for discord.js v14 compatibility. Use `b!lyrics <artist> - <title>` for lyrics lookup.",
      color: colors.info,
      user: message.author,
    });
    return message.reply({ embeds: [embed] });
  },
};
