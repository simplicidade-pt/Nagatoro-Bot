const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");

module.exports = {
  name: "serverinfo",
  category: "misc",
  description: "Shows Information about the server",
  usage: "serverinfo",
  run: async (client, message) => {
    if (message.author.bot) return;

    function checkDays(date) {
      let now = new Date();
      let diff = now.getTime() - date.getTime();
      let days = Math.floor(diff / 86400000);
      return days + (days == 1 ? " day" : " days") + " ago";
    }

    const owner = await message.guild.fetchOwner();

    const embed = new Discord.EmbedBuilder()
      .setColor(colors.info)
      .setTitle(
        "Server Information:" + " " + message.guild.name + " " + emojis.Verified
      )
      .setThumbnail(message.guild.iconURL())
      .addFields({ name: emojis.Tag + " Server Name", value: "```" + message.guild.name + "```", inline: true })
      .addFields({ name: emojis.Tag + " Server Id", value: "```" + message.guild.id + "```", inline: true })
      .addFields({ name: emojis.Tag + " Owner", value: "```" + owner.user.tag + "```", inline: true })
      .addFields({ name: emojis.Tag + " " + "Members", value: "```" + message.guild.memberCount + "```", inline: true })
      .addFields({ name: emojis.Tag + " " + "Channels", value: "```" + message.guild.channels.cache.size + "```", inline: true })
      .addFields({ name: emojis.Tag + " " + "Roles", value: "```" + message.guild.roles.cache.size + "```", inline: true })
      .addFields({ name: emojis.Tag + " " + "Verification Level", value: "```" + message.guild.verificationLevel + "```", inline: true })
      .addFields({ name: emojis.Tag + " " + "Creation Date", value: "```" +
          `${message.channel.guild.createdAt
            .toUTCString()
            .substr(0, 16)} (${checkDays(message.channel.guild.createdAt)})` +
          "```", inline: true })
      .setThumbnail(message.guild.iconURL())
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });
    message.reply({ embeds: [embed] });
  },
};
