const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const configs = require("../../config/settings.json");
const emojis = require("../../config/emojis.json");

module.exports = {
  name: "warn",
  category: "moderation",
  description: "Warns a member",
  usage: "warn <@user> <reason>",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    const err = new Discord.EmbedBuilder()
      .setColor(colors.error)
      .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
      .setDescription(
        emojis.Detail +
          `You do not have permission to warn members. (**MANAGE_MESSAGES**)`
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    if (
      !message.member.permissions.has(Discord.PermissionsBitField.Flags.ManageMessages)
    )
      return message.reply({ embeds: [err] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });

    let server = message.guild.name;
    let Target = message.mentions.users.first();

    const invalidmember = new Discord.EmbedBuilder()

      .setColor(colors.error)
      .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
      .setDescription(
        `Please mention a valid member of this server.`
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    if (!Target) return message.reply({ embeds: [invalidmember] });
    
    let reason = args.slice(1).join(" ");
    if (!reason) reason = "No reason provided";

    var embed = new Discord.EmbedBuilder()
      .setColor(colors.error)
      .setTitle("You've recieved a warning!")
      .setDescription(
        emojis.Warning +
          " You've received a warning from `" +
          server +
          "` with the reason: ```" +
          reason +
          "```"
      )
      .setTimestamp()
      .setFooter({ text: "Responsible moderator: " + message.member.user.tag });

    Target.send({ embeds: [embed] }).catch(console.log)

    const success = new Discord.EmbedBuilder()

      .setColor(colors.success)
      .setTitle("Successfully warned!")
      .setDescription(
        "Warned <@!" +
          Target +
          ">" +
          " with the reason: ```" +
          reason +
          "```"
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    message.reply({ embeds: [success] });

    var logEmbed = new Discord.EmbedBuilder()
      .setColor(colors.log)
      .setTitle(" ➜ Action || Warn")
      .addFields({ name: "Moderator:", value: "<@!" + message.member.user.id + ">", inline: true })
      .addFields({ name: "Warned:", value: "<@!" + Target.id + ">", inline: true })
      .addFields({ name: "Reason:", value: "```" + reason + "```" })
      .setTimestamp();

    const Guild = require("../../models/guild");
    const settings = await Guild.findOne({ guildID: message.guild.id });

    if (settings?.logchannelId) {
      const logchannel = message.guild.channels.cache.get(settings.logchannelId);
      if (logchannel) await logchannel.send({ embeds: [logEmbed] }).catch(() => {});
    }
  },
};
