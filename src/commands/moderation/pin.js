const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const configs = require("../../config/settings.json");
const emojis = require("../../config/emojis.json");

module.exports = {
  name: "pin",
  category: "fun",
  description: "Pin a message",
  usage: "pin <message>",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    const err = new Discord.EmbedBuilder()

      .setColor(colors.error)
      .setTimestamp()
      .setTitle(configs.missing_title_moderation + " " + emojis.Detail)
      .setDescription(
        "You do not have permission to pin messages. (**MANAGE_MESSAGES**) " +
          emojis.Warning
      );

    if (
      !message.member.permissions.has(Discord.PermissionsBitField.Flags.ManageMessages)
    )
      return message.reply({ embeds: [err] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });

    const text = args.slice(0).join(" ");

    const errm = new Discord.EmbedBuilder()
      .setColor(colors.error)
      .setTitle(configs.missing_title_fun + emojis.Detail)
      .setDescription(
        emojis.Warning + " Please specify a message to pin."
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    if (!args.length)
      return message.reply({ embeds: [errm] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });

    // message.delete();

    const pinnedembed = new Discord.EmbedBuilder()
      .setColor(colors.success)
      .setTitle(":pushpin: Pinned Message")
      .setDescription(text)
      .setTimestamp()
      .setFooter({ text: "Pinned by " + message.member.user.tag });

    message.channel.reply({ embeds: [pinnedembed] }).then((msg) => msg.pin());

    var logembed = new Discord.EmbedBuilder()
      .setColor(colors.log)
      .setTitle(" ➜ Action || Pin")      
      .addFields({ name: "Moderator:", value: "<@!" + message.member.user.id + ">", inline: true })
      .addFields({ name: "Channel:", value: message.channel.toString(), inline: true })
      .addFields({ name: "Message:", value: "```" + text.toString() + "```", inline: true })
      .setTimestamp();

    const Guild = require("../../models/guild");
    const settings = await Guild.findOne({ guildID: message.guild.id });

    let logchannel = message.guild.channels.cache.get(settings.logchannelId);
    logchannel.send({ embeds: [logembed] });
  },
};
