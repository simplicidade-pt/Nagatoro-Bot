const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const configs = require("../../config/settings.json");
const emojis = require("../../config/emojis.json");

module.exports = {
  name: "unban",
  category: "moderation",
  description: "Unbans a member",
  usage: "unban <Id>",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    const err = new Discord.EmbedBuilder()
      .setColor(colors.error)
      .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
      .setDescription(
        `You do not have permission to unban members. (**BAN_MEMBERS**)`
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    if (!message.member.permissions.has(Discord.PermissionsBitField.Flags.BanMembers))
      return message.reply({ embeds: [err] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });

    let userID = args[0];

    const invalidmember = new Discord.EmbedBuilder()
      .setColor(colors.error)
      .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
      .setDescription(
        `Please mention a valid member of this server.`
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    if (!userID)
      return message.reply({ embeds: [invalidmember] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });

    message.guild.bans.fetch().then((bans) => {
      if (bans.size == 0) return;
      let bUser = bans.find((b) => b.user.id == userID);
      if (!bUser) return;
      message.guild.members.unban(bUser.user);
    });

    let reason = args.slice(1).join(" ");
    if (!reason) reason = "No reason provided";

    const success = new Discord.EmbedBuilder()
      .setColor(colors.success)
      .setTitle("Successfully unbanned!")
      .setDescription(
        "Unbanned user ID `" +
          userID +
          "`" +
          " with the reason: ```" +
          reason +
          "```"
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });
    message.reply({ embeds: [success] });

    var logembed = new Discord.EmbedBuilder()
      .setColor(colors.log)
      .setTitle(" ➜ Action || Unban")
      .addFields({ name: "Moderator:", value: message.member.user.tag, inline: true })
      .addFields({ name: "Target:", value: "<@!" + userID + ">", inline: true })
      .addFields({ name: "Channel:", value: message.channel, inline: true })
      .addFields({ name: "Reason:", value: "```" + reason + "```", inline: true })
      .setTimestamp();

    const Guild = require("../../models/guild");
    const settings = await Guild.findOne({ guildID: message.guild.id });

    let logchannel = message.guild.channels.cache.get(settings.logchannelId);
    logchannel.send({ embeds: [logembed] });
  },
};
