const Discord = require("discord.js");
const responses = [
  "It is certain.",
  "Without a doubt.",
  "Yes, definitely.",
  "Most likely.",
  "Outlook is good.",
  "Signs point to yes.",
  "Reply hazy, try again.",
  "Ask again later.",
  "Better not tell you now.",
  "Cannot predict now.",
  "Concentrate and ask again.",
  "Do not count on it.",
  "My sources say no.",
  "Outlook not so good.",
  "Very doubtful.",
];

const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");

module.exports = {
  name: "ask",
  category: "fun",
  description: "Ask a yes/no question and get a randomized answer",
  usage: "ask <question>",
  run: async (client, message) => {
    if (message.author.bot) return;
    let random = responses[Math.floor(Math.random() * responses.length)];

    const embed = new Discord.EmbedBuilder()
      .setTitle(emojis.Notice + " Answer")
      .setDescription("```" + random + "```")
      .setColor(colors.info)
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });
    message.reply({ embeds: [embed] });
  },
};
