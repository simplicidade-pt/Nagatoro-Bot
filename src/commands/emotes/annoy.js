const Discord = require("discord.js");
const talkedRecently = new Set();

const configs = require("../../config/settings.json");
const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");

module.exports = {
  name: "annoy",
  category: "Fun",
  description: "Annoy a user",
  usage: "annoy <@user>",
  run: async (client, message) => {
    if (message.author.bot) return;
    if (talkedRecently.has(message.author.id)) {
      const er = new Discord.EmbedBuilder()
        .setColor(colors.error)
        .setTitle("Cooldown Active")
        .setDescription(
          emojis.Detail +
            "Please wait  `5 seconds` **before using the command again!"
        )
        .setTimestamp()
        .setFooter({ text: configs.prefix +
            "hug" +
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

    const er2 = new Discord.EmbedBuilder()
      .setColor(colors.error)
      .setTitle(configs.missing_title_emotes + emojis.Warning)
      .setDescription(
        "You can't annoy no one silly, please mention a valid member."
      )
      .setTimestamp()
      .setFooter({ text: configs.prefix +
          "annoy" +
          " | " +
          "Requested by " +
          message.member.user.tag });

    let member = message.mentions.users.first();

    if (!member) return message.reply({ embeds: [er2] });

    let gifs = [
      "https://media1.tenor.com/images/bab2ff05e786e8201d53637229b068ca/tenor.gif?itemid=20766201",
      "https://media1.tenor.com/images/5b4fb3d455f75bd4ec16df71590f482e/tenor.gif?itemid=21480317",
      "https://media1.tenor.com/images/1b70c4ae2fa8584684b5a4de7e138b20/tenor.gif?itemid=21111285",
      "https://media1.tenor.com/images/73e84131de01aa531fc3598cac034bf4/tenor.gif?itemid=21332141",
    ];

    let responses = ["cutely annoyed", "annoyed", "is being mean to"];
    let titles = [
      "Reaction",
      "Nice!",
      "Interaction",
      "Interaction",
      "Result",
      "Heehee~",
      "Easy there!",
    ];

    let response = gifs[Math.floor(Math.random() * gifs.length)];
    let msg = responses[Math.floor(Math.random() * responses.length)];
    let t = titles[Math.floor(Math.random() * titles.length)];

    await message.channel;

    const embed = new Discord.EmbedBuilder()
      .setColor(colors.info)
      .setTitle(t)
      .setDescription(
        "**" +
          "<@!" +
          message.member.user +
          ">" +
          " " +
          msg +
          " " +
          "<@!" +
          member +
          ">" +
          "**" +
          " " +
          emojis.Sparkle
      )
      .setImage(response)
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });
    message.reply({ embeds: [embed] });
  },
};
