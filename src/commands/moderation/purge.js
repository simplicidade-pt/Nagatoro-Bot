const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const configs = require("../../config/settings.json");
const emojis = require("../../config/emojis.json");

module.exports = {
  name: "purge",
  category: "moderation",
  description: "Purges messages",
  usage: "purge <amount>",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    const err = new Discord.EmbedBuilder()

      .setColor(colors.error)
      .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
      .setDescription(
        `You do not have permission to purge messages. (**MANAGE_MESSAGES**)`
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    const err1 = new Discord.EmbedBuilder()

      .setColor(colors.error)
      .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
      .setDescription(
        `Please specify the number of messages to delete.`
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    if (
      !message.member.permissions.has(Discord.PermissionsBitField.Flags.ManageMessages)
    )
      return message.reply({ embeds: [err] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });

    const deleteCount = parseInt(args[0], 10);
    if (!deleteCount || deleteCount < 1 || deleteCount > 1000)
      return message.reply({ embeds: [err1] });

    message.delete().then(
      message.channel.bulkDelete(deleteCount).catch((error) =>
        message.reply({
          content: "Couldn't delete messages because of: " + error,
          allowedMentions: { repliedUser: false },
        })
      )
    );

    var logembed = new Discord.EmbedBuilder()
      .setColor(colors.log)
      .setTitle(" ➜ Action || Purge")
      .addFields({ name: "Moderator:", value: "<@!" + message.member.user.id + ">", inline: true })
      .addFields({ name: "Channel:", value: message.channel.toString(), inline: true })
      .addFields({ name: "Amount:", value: "```" + deleteCount.toString() + "```", inline: true })
      .setTimestamp();

    const Guild = require("../../models/guild");
    const settings = await Guild.findOne({ guildID: message.guild.id });

    let logchannel = message.guild.channels.cache.get(settings.logchannelId);
    logchannel.send({ embeds: [logembed] });
  },
};
