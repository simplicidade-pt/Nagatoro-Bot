const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const { createEmbed } = require("../../core/embed");

module.exports = {
  name: "userinfo",
  category: "misc",
  description: "Shows information about a user",
  usage: "userinfo [@user]",
  run: async (client, message) => {
    if (message.author.bot) return;

    const targetMember = message.mentions.members.first() || message.member;
    const targetUser = targetMember.user;

    const createdUnix = Math.floor(targetUser.createdTimestamp / 1000);
    const joinedUnix = targetMember.joinedTimestamp
      ? Math.floor(targetMember.joinedTimestamp / 1000)
      : null;

    const embed = createEmbed({
      title: `User Information: ${targetUser.tag} ${emojis.Verified}`,
      color: colors.info,
      user: message.author,
    })
      .setThumbnail(targetUser.displayAvatarURL({ size: 256 }))
      .addFields(
        { name: `${emojis.Tag} Username`, value: `\`${targetUser.username}\``, inline: true },
        { name: `${emojis.Tag} User ID`, value: `\`${targetUser.id}\``, inline: true },
        { name: `${emojis.Tag} Bot`, value: `\`${targetUser.bot ? "Yes" : "No"}\``, inline: true },
        { name: `${emojis.Tag} Account Created`, value: `<t:${createdUnix}:F> (<t:${createdUnix}:R>)`, inline: false },
        {
          name: `${emojis.Tag} Joined Server`,
          value: joinedUnix ? `<t:${joinedUnix}:F> (<t:${joinedUnix}:R>)` : "Unknown",
          inline: false,
        }
      );

    return message.reply({ embeds: [embed] });
  },
};
