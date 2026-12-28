const Discord = require("discord.js");

const emojis = require("../../config/emojis.json");
const colors = require("../../config/colors.json");

module.exports = {
  name: "membercount",
  category: "misc",
  description: "Shows servers membercount",
  usage: "membercount",
  run: async (client, message) => {
    if (message.author.bot) return;

    const embed = new Discord.EmbedBuilder()
      .setColor(colors.info)
      .setTimestamp()
      .setTitle(emojis.Sparkle + "Server Member Count")
      .setDescription("```" + message.guild.memberCount + "```", true);
    message.reply({ embeds: [embed] });
  },
};
