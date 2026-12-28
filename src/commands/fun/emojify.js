const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const configs = require("../../config/settings.json");

let selector = "regional_indicator_";
let numbers = {
  1: "one",
  2: "two",
  3: "three",
  4: "four",
  5: "five",
  6: "six",
  7: "seven",
  8: "eight",
  9: "nine",
};

module.exports = {
  name: "emojify",
  category: "fun",
  description: "Emojify a sentence",
  usage: "emojify <sentence>",
  run: (client, message, args) => {
    if (message.author.bot) {
      return;
    }

    const errm = new Discord.EmbedBuilder()
      .setColor(colors.error)
      .setTitle(configs.missing_title_fun + emojis.Detail)
      .setDescription(
        emojis.Warning +
          " Please provide text to emojify."
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    if (!args.length)
      return message.reply({ embeds: [errm] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });

    let content = args.join(" ");
    let msg = "";
    content.split("").forEach((l) => {
      if (l == " ") {
        msg += "  ";
        return;
      }
      if (!isNaN(l)) {
        msg += `:${numbers[l.toString()]}:`;
      } else {
        msg += `:${selector}${l.toLowerCase()}:`;
      }
    });

    let embed = new Discord.EmbedBuilder()
      .setDescription(msg)
      .setColor(colors.info)
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });
    message.reply({ embeds: [embed] });
  },
};
