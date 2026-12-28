const Discord = require("discord.js");
const colors = require("../../config/colors.json");

module.exports = {
  name: "dare",
  category: "tod",
  description: "Get a random dare prompt",
  usage: "dare",
  run: async (client, message) => {
    let question =
      client.dares[Math.floor(Math.random() * client.dares.length)];
    const embed = new Discord.EmbedBuilder()
      .setTitle("Dare")
      .setDescription(question)
      .setColor(colors.success);
    message.reply({ embeds: [embed] });
  },
};
