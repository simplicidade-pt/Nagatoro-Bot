const { PermissionsBitField } = require("discord.js");
const colors = require("../../config/colors.json");
const configs = require("../../config/settings.json");
const emojis = require("../../config/emojis.json");
const { createEmbed } = require("../../core/embed");
const { isDatabaseConnected } = require("../../core/database");
const Guild = require("../../models/guild");

module.exports = {
  name: "modlog",
  category: "settings",
  description: "Set the moderation log channel",
  usage: "modlog <#channel>",
  run: async (client, message) => {
    if (!message.member.permissions.has(PermissionsBitField.Flags.ManageGuild)) {
      return message.reply({
        embeds: [
          createEmbed({
            title: `${configs.missing_title_moderation} ${emojis.Warning}`,
            description: "You do not have permission to modify server configurations (**ManageGuild**).",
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

    const channel = message.mentions.channels.first();
    if (!channel) {
      return message.reply({
        embeds: [
          createEmbed({
            title: `${configs.missing_title_moderation} ${emojis.Warning}`,
            description: "Please mention a channel for moderation logs.",
            color: colors.error,
            user: message.author,
          }),
        ],
      });
    }

    await Guild.findOneAndUpdate(
      { guildID: message.guild.id },
      {
        guildID: message.guild.id,
        guildName: message.guild.name,
        logchannelId: channel.id,
      },
      { upsert: true, new: true }
    );

    return message.reply({
      embeds: [
        createEmbed({
          title: `${emojis.Success} Moderation Log Updated`,
          description: `Moderation logs channel set to <#${channel.id}>.`,
          color: colors.success,
          user: message.author,
        }),
      ],
    });
  },
};
