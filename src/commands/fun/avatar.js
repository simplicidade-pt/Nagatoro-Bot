const Discord = require("discord.js");
const colors = require("../../config/colors.json");

module.exports = {
  name: "avatar",
  category: "fun",
  description: "Get a users avatar",
  usage: "avatar <@user>",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    const Target = message.mentions.users.first() || message.member.user
    let avatarEmbed = new Discord.EmbedBuilder()
        .setColor(colors.info)
        .setTitle("Avatar: " + Target.username + "")
        .setImage(Target.displayAvatarURL({ size: 4096, extension: "png" }))
        .setFooter({ text: "Requested by " + message.member.user.tag })
        .setTimestamp();

      message.reply({ embeds: [avatarEmbed] });
  },
};
