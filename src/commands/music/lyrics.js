const configs = require("../../config/settings.json");
const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const { createEmbed } = require("../../core/embed");
const { fetchJson } = require("../../core/http");

const cooldowns = new Set();

module.exports = {
  name: "lyrics",
  category: "music",
  description: "Search song lyrics using Artist - Title",
  usage: "lyrics <artist> - <title>",
  run: async (client, message, args) => {
    if (cooldowns.has(message.author.id)) {
      const embed = createEmbed({
        title: configs.cooldown,
        description: `${emojis.Detail} Please wait \`5 seconds\` before using this command again.`,
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [embed] }).then((msg) => {
        setTimeout(() => msg.delete().catch(() => {}), 15000);
      });
    }

    cooldowns.add(message.author.id);
    setTimeout(() => cooldowns.delete(message.author.id), 5000);

    const input = args.join(" ").trim();
    const [artist, title] = input.split(/\s*-\s*/);

    if (!artist || !title) {
      const embed = createEmbed({
        title: configs.err_title_music,
        description: `Usage: \`${configs.prefix}lyrics <artist> - <title>\``,
        color: colors.info,
        user: message.author,
      });
      return message.reply({ embeds: [embed] });
    }

    try {
      const data = await fetchJson(
        `https://api.lyrics.ovh/v1/${encodeURIComponent(artist)}/${encodeURIComponent(title)}`
      );
      const text = data?.lyrics?.trim();
      if (!text) throw new Error("Lyrics not found");

      const truncated = text.length > 3800 ? `${text.slice(0, 3800)}...` : text;
      const embed = createEmbed({
        title: `Lyrics — ${title} by ${artist}`,
        description: `\`\`\`${truncated}\`\`\``,
        color: colors.info,
        user: message.author,
      });

      return message.reply({ embeds: [embed] });
    } catch {
      const errEmbed = createEmbed({
        title: "Lyrics Not Found",
        description: `No lyrics found for \`${title}\` by \`${artist}\`.`,
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [errEmbed] });
    }
  },
};
