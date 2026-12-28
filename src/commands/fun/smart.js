const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const configs = require("../../config/settings.json");

module.exports = {
  name: "smart",
  category: "fun",
  description: "Shows how smart the user is",
  usage: "smart <@user>",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    function getUserFromMention(mention) {
      const matches = mention.match(/^<@!?(\d+)>$/);
      if (!matches) return;
      const id = matches[1];

      return client.users.cache.get(id);
    }

    let msg = [
      "Trivia Score",
      "Interaction",
      "Result",
      "Result",
      "Selected",
      "Score Calculated",
      "Here you go",
      "Result",
      "As smart as me?",
    ];

    let response = msg[Math.floor(Math.random() * msg.length)];

    const smart = Math.round(Math.random() * 100);
    const smartIndex = Math.floor(smart / 10);
    const smartLevel =
      "🧠".repeat(smartIndex) + " / " + emojis.Brain.repeat(10 - smartIndex);

    if (args[0]) {
      const user = getUserFromMention(args[0]);

      const er = new Discord.EmbedBuilder()
        .setTitle(configs.missing_title_fun + emojis.Warning)
        .setDescription(
          "```" +
            "Please mention a valid member." +
            "```"
        )
        .setColor(colors.info)
        .setTimestamp()
        .setFooter({ text: "Requested by " + message.member.user.tag });
      if (!user)
        return message.reply({ embeds: [er] }).then((msg) => {
          setTimeout(() => msg.delete(), 15000);
        });

      let avatarEmbed = new Discord.EmbedBuilder()
        .setColor(colors.info)
        .setTitle(emojis.Info + " " + response)
        .setTimestamp()
        .setDescription(
          "**" +
            "<@!" +
            message.member.user.id +
            ">~" +
            "<@!" +
            user.id +
            ">'s smartness is `" +
            smart +
            " IQ`" +
            "!** \n" +
            smartLevel +
            ""
        )
        .setFooter({ text: "Requested by " + message.member.user.tag });

      message.reply({ embeds: [avatarEmbed] });
    } else {
      let avatarEmbed = new Discord.EmbedBuilder()
        .setColor(colors.info)
        .setTitle(emojis.Info + " " + response)
        .setDescription(
          "**" +
            "Score:** `" +
            smart +
            "IQ` **!** \n " +
            smartLevel +
            ""
        )
        .setTimestamp()
        .setFooter({ text: "Requested by " + message.member.user.tag });

      message.reply({ embeds: [avatarEmbed] });
    }
  },
};
