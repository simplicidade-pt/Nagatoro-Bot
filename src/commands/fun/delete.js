const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const configs = require("../../config/settings.json");
const { createEmbed } = require("../../core/embed");

module.exports = {
  name: "delete",
  category: "fun",
  description: "Generates a playful delete confirmation embed for a mentioned user",
  usage: "delete <@user>",
  run: async (client, message) => {
    if (message.author.bot) return;

    const target = message.mentions.users.first();
    if (!target) {
      const errEmbed = createEmbed({
        title: `${configs.missing_title_fun} ${emojis.Warning}`,
        description: "Please mention a valid member of this server.",
        color: colors.error,
        user: message.author,
      });
      return message
        .reply({ embeds: [errEmbed], allowedMentions: { repliedUser: false } })
        .then((msg) => setTimeout(() => msg.delete().catch(() => {}), 15000));
    }

    const embed = createEmbed({
      title: "Delete Confirmation",
      description: `Are you sure you want to delete **${target.username}**? (Just kidding.)`,
      color: colors.error,
      user: message.author,
    }).setThumbnail(target.displayAvatarURL({ size: 256 }));

    return message.reply({ embeds: [embed] });
  },
};
