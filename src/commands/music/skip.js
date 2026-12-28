const Discord = require("discord.js");
const talkedRecently = new Set();

const configs = require("../../config/settings.json");
const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");

const player = require("../../handlers/player");

module.exports = {
  name: "skip",
  category: "music",
  description: "Skips a song",
  usage: "skip",
  run: async (client, message, args) => {
    if (talkedRecently.has(message.author.id)) {
      const er = new Discord.EmbedBuilder()
        .setColor(colors.error)
        .setTitle("Cooldown Active")
        .setDescription(
          emojis.Detail +
            "Please wait  `5 seconds` before using the command again!"
        )
        .setTimestamp()
        .setFooter({ text: configs.prefix +
            "play" +
            " | " +
            "Requested by " +
            message.member.user.tag });

      return message.reply({ embeds: [er] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });
    } else {
      talkedRecently.add(message.author.id);
      setTimeout(() => {
        talkedRecently.delete(message.author.id);
      }, 5000);
    }

    const noSong = new Discord.EmbedBuilder()
      .setColor(colors.error)
      .setTitle(configs.err_title_music + " " + emojis.Detail)
      .setDescription("There is no music currently playing.")
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    const queue = player.getQueue(message.guildId);
    if (!queue?.playing)
      return message.reply({
        embeds: [noSong],
      });

    queue.skip();

    const Skipped = new Discord.EmbedBuilder()
      .setColor(colors.success)
      .setTitle("Track Skipped " + emojis.Sparkle)
      .setDescription("I've successfully skipped the song, next song it is!")
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    message.reply({ embeds: [Skipped] });
  },
};
