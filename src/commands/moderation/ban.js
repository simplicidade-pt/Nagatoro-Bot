const Discord = require("discord.js");

const colors = require("../../config/colors.json");
const configs = require("../../config/settings.json");
const emojis = require("../../config/emojis.json");

module.exports = {
  name: "ban",
  category: "moderation",
  description: "Bans a member",
  usage: "ban <@user> <reason>",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    const err = new Discord.EmbedBuilder()
      .setColor(colors.error)
      .setTimestamp()
      .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
      .setDescription(
        emojis.Detail +
          `You do not have permission to ban members. (**BAN_MEMBERS**)`
      )
      .setFooter({ text: "Requested by " + message.member.user.tag });

    if (!message.member.permissions.has(Discord.PermissionsBitField.Flags.BanMembers))
      return message.reply({ embeds: err }).then((msg) => {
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

    if (!Target)
      return message
        .reply({
          embeds: [invalidmember],
          allowedMentions: { repliedUser: false },
        })
        .then((msg) => {
          setTimeout(() => msg.delete(), 15000);
        });

        const banSelf = new Discord.EmbedBuilder()
        .setColor(colors.error)
        .setTitle(configs.missing_title_moderation + " " + emojis.Warning)
        .setDescription(
          "You cannot ban yourself."
        )
        .setTimestamp()
        .setFooter({ text: "Requested by " + message.member.user.tag });
  
    if (Target.id == message.author.id) return message.reply({ embeds: [banSelf] })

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

    const embed = new Discord.EmbedBuilder()
      .setColor(colors.error)
      .setTitle("You've been banned!")
      .setDescription(
        emojis.Warning +
          " You've been banned from from `" +
          server.toString() +
          "` with the reason: ```" +
          reason.toString() +
          "```"
      )
      .setTimestamp()
      .setFooter({ text: "Responsible moderator: " + message.member.user.tag });

    Target.send({ embeds: [embed] }).catch(console.error)
    message.guild.members.cache.get(Target.id).ban({ reason: "Moderator: " + message.member.user.tag + " / Reason: " + reason })

    const logembed = new Discord.EmbedBuilder()
      .setColor(colors.log)
      .setTitle(" ➜ Action || Ban")
      .addFields({ name: "Moderator:", value: "<@!" + message.member.user.id + ">", inline: true })
      .addFields({ name: "Target:", value: "<@!" + Target.id.toString() + ">", inline: true })
      .addFields({ name: "Channel:", value: message.channel.toString(), inline: true })
      .addFields({ name: "Reason:", value: "```" + reason.toString() + "```", inline: true })
      .setTimestamp();

    const Guild = require("../../models/guild");
    const settings = await Guild.findOne({ guildID: message.guild.id });

    let logchannel = message.guild.channels.cache.get(settings.logchannelId);
    logchannel.send({ embeds: [logembed] });
  },
};
