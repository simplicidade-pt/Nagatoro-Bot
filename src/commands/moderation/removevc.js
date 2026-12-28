const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const configs = require("../../config/settings.json");

const successemoji = "✅";

module.exports = {
  name: "removevc",
  category: "moderation",
  description: "Removes the person from voice chat",
  usage: "removevc <@user>",
  run: async (client, message, args) => {
    const err = new Discord.EmbedBuilder()

      .setColor(colors.error)
      .setTimestamp()
      .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
      .setFooter({ text: "Requested by " + message.member.user.tag })
      .setDescription(
        `You do not have permission to remove users from voice channels. (**MOVE_MEMBERS**)`
      );

    if (!message.member.permissions.has(Discord.PermissionsBitField.Flags.MoveMembers))
      return message.reply({ embeds: [err] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });

    const err1 = new Discord.EmbedBuilder()

      .setColor(colors.error)
      .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
      .setDescription(
        `Please mention a valid member of this server.`
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    const member = message.mentions.users.first();
    if (!member)
      return message.reply({ embeds: [err1] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });

    let reason = args.slice(1).join(" ");
    if (!reason) reason = "No reason provided";

    const err2 = new Discord.EmbedBuilder()

      .setColor("#ff4757")
      .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
      .setDescription(`That user is not in a voice channel.`)
      .setFooter({ text: "Requested by " + message.member.user.tag })
      .setTimestamp();

    if (!message.guild.voiceStates.cache.get(member.id))
      return message.reply({ embeds: [err2] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });

    message.guild.voiceStates.cache
      .get(member.id)
      .voice.kick()
      .then((member) =>
        message.reply(`${member}`)
      )
      .catch(console.error);
    message.react(successemoji);

    var logembed = new Discord.EmbedBuilder()
      .setColor(colors.log)
      .setTitle(" ➜ Action || VC Removal")
      .addFields({ name: "Moderator:", value: message.member.user.tag, inline: true })
      .addFields({ name: "Target:", value: member, inline: true })
      .addFields({ name: "Channel:", value: message.channel, inline: true })
      .addFields({ name: "Reason:", value: "```" + reason + "```", inline: true })
      .setTimestamp();

    const Guild = require("../../models/guild");
    const settings = await Guild.findOne({ guildID: message.guild.id });

    let logchannel = message.guild.channels.cache.get(settings.logchannelId);
    logchannel.send({ embeds: [logembed] });
  },
};
