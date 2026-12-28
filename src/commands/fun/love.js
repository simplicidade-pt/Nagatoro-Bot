const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const configs = require("../../config/settings.json");

module.exports = {
  name: "love",
  category: "fun",
  description: "Shows a users love for someone",
  usage: "love <@user>",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    function getUserFromMention(mention) {
      const matches = mention.match(/^<@!?(\d+)>$/);
      if (!matches) return;
      const id = matches[1];

      return client.users.cache.get(id);
    }

    let msg = [
      "Compatibility Result",
      "Interaction",
      "Result",
      "Result",
      "Selected",
      "Compatibility Check",
      "Here you go",
    ];

    let response = msg[Math.floor(Math.random() * msg.length)];

    const love = Math.round(Math.random() * 100);
    const loveIndex = Math.floor(love / 10);
    const loveLevel =
      emojis.PH.repeat(loveIndex) + " / " + emojis.BH.repeat(10 - loveIndex);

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
            " you're ** `" +
            love +
            "%` **in love with " +
            "<@!" +
            user.id +
            ">! ** " +
            " \n" +
            loveLevel +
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
            love +
            "%` **in love with yourself!** \n " +
            loveLevel +
            ""
        )
        .setTimestamp()
        .setFooter({ text: "Requested by " + message.member.user.tag });

      message.reply({ embeds: [avatarEmbed] });
    }
  },
};
