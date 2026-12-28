const { PermissionsBitField } = require("discord.js");
const ms = require("ms");

const colors = require("../../config/colors.json");
const configs = require("../../config/settings.json");
const emojis = require("../../config/emojis.json");
const { createEmbed } = require("../../core/embed");
const Guild = require("../../models/guild");

module.exports = {
  name: "timeout",
  category: "moderation",
  description: "Timeout a server member",
  usage: "timeout <@user> <duration> [reason]",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    if (!message.member.permissions.has(PermissionsBitField.Flags.ModerateMembers)) {
      const embed = createEmbed({
        title: `${configs.missing_title_moderation} ${emojis.Warning}`,
        description: "You do not have permission to timeout members (**ModerateMembers**).",
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [embed] }).then((msg) => {
        setTimeout(() => msg.delete().catch(() => {}), 15000);
      });
    }

    const target = message.mentions.members.first();
    const durationArg = args[1];

    if (!target) {
      return message.reply({
        embeds: [
          createEmbed({
            title: `${configs.missing_title_moderation} ${emojis.Warning}`,
            description: `Please mention a valid member. \`${configs.prefix}timeout <@user> <time> [reason]\``,
            color: colors.error,
            user: message.author,
          }),
        ],
      });
    }

    if (!durationArg) {
      return message.reply({
        embeds: [
          createEmbed({
            title: `${configs.missing_title_moderation} ${emojis.Warning}`,
            description: `Please specify a timeout duration. \`${configs.prefix}timeout <@user> <time> [reason]\``,
            color: colors.error,
            user: message.author,
          }),
        ],
      });
    }

    const milliseconds = ms(durationArg);
    if (!milliseconds || milliseconds < 10000 || milliseconds > 2419200000) {
      return message.reply({
        embeds: [
          createEmbed({
            title: `${configs.missing_title_moderation} ${emojis.Warning}`,
            description: "Invalid duration. Must be between `10s` and `28d`.",
            color: colors.error,
            user: message.author,
          }),
        ],
      });
    }

    const reason = args.slice(2).join(" ") || "No reason provided.";
    if (reason.length > 512) {
      return message.reply({
        embeds: [
          createEmbed({
            title: `${configs.missing_title_moderation} ${emojis.Warning}`,
            description: "Please keep the reason under `512` characters.",
            color: colors.error,
            user: message.author,
          }),
        ],
      });
    }

    await target.timeout(milliseconds, reason);

    const successEmbed = createEmbed({
      title: "Timeout Applied",
      description: `Timed out \`${target.user.tag}\` for \`${durationArg}\`.\n\`\`\`${reason}\`\`\``,
      color: colors.success,
      user: message.author,
    });
    await message.reply({ embeds: [successEmbed] });

    const settings = await Guild.findOne({ guildID: message.guild.id });
    if (settings?.logchannelId) {
      const logChannel = message.guild.channels.cache.get(settings.logchannelId);
      if (logChannel) {
        const logEmbed = createEmbed({
          title: "Action: Timeout",
          color: colors.log,
        }).addFields(
          { name: "Moderator", value: `\`\`\`${message.author.tag}\`\`\``, inline: true },
          { name: "Target", value: `\`\`\`${target.user.tag}\`\`\``, inline: true },
          { name: "Duration", value: `\`\`\`${durationArg}\`\`\``, inline: true },
          { name: "Reason", value: `\`\`\`${reason}\`\`\``, inline: false }
        );
        await logChannel.send({ embeds: [logEmbed] }).catch(() => {});
      }
    }
  },
};
