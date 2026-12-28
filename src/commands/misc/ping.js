const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");

module.exports = {
  name: "ping",
  category: "misc",
  description: "Shows the bots ping",
  run: async (client, message, args) => {
    if (message.author.bot) return;
    const embed = new Discord.EmbedBuilder()
      .setColor(colors.info)
      .setTitle("Pong! :ping_pong:")
      .setDescription(
        `**Time took:** __**${
          Date.now() - message.createdTimestamp
        }**__ **ms**` + emojis.Sparkle
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    message.reply({
      embeds: [embed],
    });
  },
};
