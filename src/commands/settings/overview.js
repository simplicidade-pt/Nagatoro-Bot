const { PermissionsBitField } = require("discord.js");
const colors = require("../../config/colors.json");
const configs = require("../../config/settings.json");
const emojis = require("../../config/emojis.json");
const { createEmbed } = require("../../core/embed");
const { isDatabaseConnected } = require("../../core/database");
const Guild = require("../../models/guild");

module.exports = {
  name: "overview",
  category: "settings",
  description: "View current server configuration",
  usage: "overview",
  run: async (client, message) => {
    if (!message.member.permissions.has(PermissionsBitField.Flags.ManageGuild)) {
      return message.reply({
        embeds: [
          createEmbed({
            title: `${configs.missing_title_moderation} ${emojis.Warning}`,
            description: "You do not have permission to view server settings (**ManageGuild**).",
            color: colors.error,
            user: message.author,
          }),
        ],
      });
    }

    if (!isDatabaseConnected()) {
      return message.reply({
        embeds: [
          createEmbed({
            title: "Database Unavailable",
            description: "Database features are disabled because MongoDB is not connected.",
            color: colors.error,
            user: message.author,
          }),
        ],
      });
    }

    const settings = await Guild.findOne({ guildID: message.guild.id });
    const modLog = settings?.logchannelId ? `<#${settings.logchannelId}>` : "Not configured";
    const welcomeLog = settings?.welcomechannelId ? `<#${settings.welcomechannelId}>` : "Not configured";

    return message.reply({
      embeds: [
        createEmbed({
          title: `${emojis.Notice} Server Configuration`,
          description: `Current settings for **${message.guild.name}**`,
          color: colors.info,
          user: message.author,
        }).addFields(
          { name: "Prefix", value: `\`${configs.prefix}\``, inline: true },
          { name: "Moderation Log", value: modLog, inline: true },
          { name: "Welcome Log", value: welcomeLog, inline: true }
        ),
      ],
    });
  },
};
