const { PermissionsBitField } = require("discord.js");
const configs = require("../../config/settings.json");
const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const { createEmbed } = require("../../core/embed");
const { fetchJson } = require("../../core/http");

const ACTIVITIES = {
  poker: { id: "755827207812677713", name: "Poker Night" },
  betrayal: { id: "773336526917861400", name: "Betrayal.io" },
  youtube: { id: "755600276941176913", name: "Watch Together" },
  fishington: { id: "814288819477020702", name: "Fishington.io" },
};

module.exports = {
  name: "activity",
  category: "settings",
  description: "Start a Discord Voice Activity",
  usage: "activity <activity_name>",
  run: async (client, message, args) => {
    const channel = message.member.voice.channel;
    if (!channel) {
      const embed = createEmbed({
        title: `${configs.err_title_music} ${emojis.Detail}`,
        description: "You must be in a voice channel to use this command.",
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [embed] }).then((msg) => {
        setTimeout(() => msg.delete().catch(() => {}), 15000);
      });
    }

    if (
      !channel
        .permissionsFor(message.guild.members.me)
        .has(PermissionsBitField.Flags.CreateInstantInvite)
    ) {
      const embed = createEmbed({
        title: `${configs.err_title_music} ${emojis.Detail}`,
        description: "I require the `Create Instant Invite` permission.",
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [embed] }).then((msg) => {
        setTimeout(() => msg.delete().catch(() => {}), 15000);
      });
    }

    const activity = ACTIVITIES[args[0]?.toLowerCase()];
    if (!activity) {
      const embed = createEmbed({
        title: "Available Activities",
        description: `Usage: \`${configs.prefix}activity <name>\``,
        color: colors.info,
        user: message.author,
      }).addFields(
        { name: "poker", value: "Poker Night card game", inline: true },
        { name: "betrayal", value: "Betrayal.io deduction game", inline: true },
        { name: "fishington", value: "Fishington.io fishing game", inline: true },
        { name: "youtube", value: "Watch Together", inline: true }
      );
      return message.reply({ embeds: [embed] });
    }

    try {
      const invite = await fetchJson(
        `https://discord.com/api/v10/channels/${channel.id}/invites`,
        {
          method: "POST",
          headers: {
            Authorization: `Bot ${client.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            max_age: 86400,
            max_uses: 0,
            target_application_id: activity.id,
            target_type: 2,
            temporary: false,
            validate: null,
          }),
        }
      );

      if (!invite?.code) throw new Error("Missing invite code");

      const embed = createEmbed({
        title: `Started Activity ${emojis.Notice}`,
        description: `Started **${activity.name}** in \`${channel.name}\`.\nhttps://discord.gg/${invite.code}`,
        color: colors.success,
        user: message.author,
      }).setURL(`https://discord.gg/${invite.code}`);

      return message.reply({ embeds: [embed] });
    } catch {
      const embed = createEmbed({
        title: configs.err_title_music,
        description: `Unable to start ${activity.name}.`,
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [embed] });
    }
  },
};
