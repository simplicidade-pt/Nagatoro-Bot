const Discord = require("discord.js");
const colors = require("../../config/colors.json");

module.exports = {
  name: "truth",
  category: "tod",
  description: "Get a random truth prompt",
  usage: "truth",
  run: async (client, message) => {
    let question =
      client.truths[Math.floor(Math.random() * client.truths.length)];
    const embed = new Discord.EmbedBuilder()
      .setTitle("Truth")
      .setDescription(question)
      .setColor(colors.success);
    message.reply({ embeds: [embed] });
  },
};
