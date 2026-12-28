const Discord = require("discord.js");
const talkedRecently = new Set();

const configs = require("../../config/settings.json");
const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");

const player = require("../../handlers/player");

module.exports = {
  name: "nowplaying",
  category: "music",
  description: "Displays the currently playing song",
  usage: "nowplaying",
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

    const noQueue = new Discord.EmbedBuilder()
      .setTitle(configs.err_title_music + " " + emojis.Detail)
      .setDescription(
        "Silly~ There is no song currently playing in this server!"
      )
      .setColor(colors.error)
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    const queue = player.getQueue(message.guildId);
    if (!queue?.playing)
      return message.reply({
        embeds: [noQueue],
      });

    const progress = queue.createProgressBar();
    const perc = queue.getPlayerTimestamp();

    let nowPlaying = new Discord.EmbedBuilder()
      .setTitle("Now Playing" + " " + emojis.Detail)
      .setDescription(
        `**${queue.current.title}**! (\`${perc.progress}%\` Complete)`
      )
      .addFields({ name: emojis.Tag + " Progress ", value: progress, inline: true })
      .addFields({ name: emojis.Tag + " Queued by ", value: "```" + queue.current.requestedBy.tag + "```", inline: true })
      .setColor(colors.error)
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    return message.reply({
      embeds: [nowPlaying],
    });
  },
};
