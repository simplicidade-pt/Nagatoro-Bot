const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const configs = require("../../config/settings.json");
const emojis = require("../../config/emojis.json");

module.exports = {
  name: "rps",
  category: "entertainment",
  description: "Rps with the bot",
  usage: "rps <rock/paper/scissors>",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    const err = new Discord.EmbedBuilder()

      .setColor(colors.error)
      .setTitle(configs.missing_title_fun + emojis.Warning)
      .setDescription("``` Please select Rock/Paper/Scissors ```")
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    const text = args.slice(0).join(" ");

    if (text.length < 1)
      return message.reply({ embeds: [err] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });

    let choose = ["Rock", "Paper", "Scissors"];
    let result = choose[Math.floor(Math.random() * choose.length)];

    const embed = new Discord.EmbedBuilder()
      .setColor(colors.info)
      .setTitle("R/P/S Results")
      .addFields({ name: "**I chose " + result + "!**", value: "*You chose " + text + "*" })
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    message.reply({ embeds: [embed] });
  },
};
