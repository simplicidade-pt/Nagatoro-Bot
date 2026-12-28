const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const configs = require("../../config/settings.json");

module.exports = {
  name: "kick",
  category: "moderation",
  description: "Kicks a member",
  usage: "kick <@user> <reason>",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    const err = new Discord.EmbedBuilder()
      .setColor(colors.error)
      .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
      .setDescription(
        emojis.Detail +
          ` You do not have permission to kick members. (**KICK_MEMBERS**)`
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    if (!message.member.permissions.has(Discord.PermissionsBitField.Flags.KickMembers))
      return message.reply({ embeds: [err] }).then((msg) => {
        setTimeout(() => msg.delete(), 15000);
      });

    let server = message.guild.name.toString();
    let Target = message.mentions.users.first();

    const invalidmember = new Discord.EmbedBuilder()
      .setColor(colors.error)
      .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
      .setDescription(
        `Please mention a valid member of this server.`
      )
      .setTimestamp()
      .setFooter({ text: "Requested by " + message.member.user.tag });

    if (!Target) return message.reply({
          embeds: [invalidmember],
          allowedMentions: { repliedUser: false },
        }).then((msg) => {
          setTimeout(() => msg.delete(), 15000);
        });

        const kickSelf = new Discord.EmbedBuilder()
        .setColor(colors.error)
        .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
        .setDescription(
          "You cannot kick yourself."
        )
        .setTimestamp()
        .setFooter({ text: "Requested by " + message.member.user.tag });
  
    if (Target.id == message.author.id) return message.reply({ embeds: [kickSelf] })

  let reason = args.slice(1).join(" ");
  const maxLength = new Discord.EmbedBuilder()
  .setColor(colors.error)
  .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
  .setDescription(
    "Please make sure your reason is under `512` characters!"
  )
  .setTimestamp()
  .setFooter({ text: "Requested by " + message.member.user.tag });
if (reason.length > 512) return message.reply({ embeds: [maxLength] })
  if (!reason) reason = "No reason was provided.";

  const kickmsg = new Discord.EmbedBuilder()
  .setColor(colors.error)
  .setTitle("You've been kicked!")
  .setDescription(
    emojis.Warning +
      " You've been kicked from from `" +
      server.toString() +
      "` with the reason: ```" +
      reason.toString() +
      "```"
  )
  .setTimestamp()
  .setFooter({ text: "Responsible moderator: " + message.member.user.tag });

  Target.send({ embeds: [kickmsg] }).catch(console.error)
  message.guild.members.cache.get(Target.id).kick("Moderator: " + message.member.user.tag + " / Reason: " + reason)

var logEmbed = new Discord.EmbedBuilder()
  .setColor(colors.log)
  .setTitle(" ➜ Action || Kick")
  .addFields({ name: "Moderator:", value: "<@!" + message.member.user.id + ">", inline: true })
  .addFields({ name: "Target:", value: "<@!" + Target.id.toString() + ">", inline: true })
  .addFields({ name: "Channel:", value: message.channel.toString(), inline: true })
  .addFields({ name: "Reason:", value: "```" + reason + "```", inline: true })
  .setTimestamp();

const Guild = require("../../models/guild");
const settings = await Guild.findOne({ guildID: message.guild.id });

if (settings?.logchannelId) {
      const logchannel = message.guild.channels.cache.get(settings.logchannelId);
      if (logchannel) await logchannel.send({ embeds: [logEmbed] }).catch(() => {});
    }

  },
};
