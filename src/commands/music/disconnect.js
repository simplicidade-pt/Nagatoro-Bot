const Discord = require("discord.js");
const talkedRecently = new Set();

const player = require("../../handlers/player");

const configs = require("../../config/settings.json");
const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");

module.exports = {
  name: "disconnect",
  category: "music",
  description: "Leaves the voice channel",
  usage: "disconnect",
  run: async (client, message, args, ops) => {
    if (message.author.bot) return;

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
            "disconnect" +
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

    const err = new Discord.EmbedBuilder()
      .setColor(colors.info)
      .setTitle(configs.err_title_music + " " + emojis.Detail)
      .setDescription(
        "I am not currently connected to a voice channel."
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    if (!message.guild.members.me.voice.channel) {
      return message.reply({ embeds: [err] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });
    }

    const success = new Discord.EmbedBuilder()
      .setColor(colors.success)
      .setTitle("Disconnected " + emojis.Sparkle)
      .setDescription(
        "Disconnected from voice channel: ```" +
          message.member.voice.channel.name +
          "```"
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    message.reply({ embeds: [success] });

    const queue = player.getQueue(message.guild);
    if (queue) queue.destroy(true);
  },
};
