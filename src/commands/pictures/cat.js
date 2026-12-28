const configs = require("../../config/settings.json");
const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const { createEmbed } = require("../../core/embed");
const { fetchJson } = require("../../core/http");

const cooldowns = new Set();

module.exports = {
  name: "cat",
  category: "pictures",
  description: "Shows a random cat image",
  usage: "cat",
  run: async (client, message) => {
    if (message.author.bot) return;

    if (cooldowns.has(message.author.id)) {
      const embed = createEmbed({
        title: configs.cooldown,
        description: `${emojis.Detail} Please wait \`10 seconds\` before using this command again.`,
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [embed] }).then((msg) => {
        setTimeout(() => msg.delete().catch(() => {}), 15000);
      });
    }

    cooldowns.add(message.author.id);
    setTimeout(() => cooldowns.delete(message.author.id), 10000);

    try {
      const data = await fetchJson("https://api.thecatapi.com/v1/images/search");
      const url = data?.[0]?.url;
      if (!url) throw new Error("No image returned");

      const embed = createEmbed({
        title: "Random Cat",
        description: `[Open image](${url})`,
        color: colors.info,
        user: message.author,
      }).setImage(url);

      return message.reply({ embeds: [embed] });
    } catch {
      const errEmbed = createEmbed({
        title: "Error",
        description: "Could not fetch a cat image right now. Please try again later.",
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [errEmbed] });
    }
  },
};
