const configs = require("../../config/settings.json");
const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const { createEmbed } = require("../../core/embed");
const { fetchJson } = require("../../core/http");

const cooldowns = new Set();

module.exports = {
  name: "dog",
  category: "pictures",
  description: "Shows a random dog image",
  usage: "dog",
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
      const json = await fetchJson("https://random.dog/woof.json");
      if (!json?.url) throw new Error("No image returned");

      const embed = createEmbed({
        title: "Random Dog",
        description: `[Open image](${json.url})`,
        color: colors.info,
        user: message.author,
      }).setImage(json.url);

      return message.reply({ embeds: [embed] });
    } catch {
      const errEmbed = createEmbed({
        title: "Error",
        description: "Could not fetch a dog image right now. Please try again later.",
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [errEmbed] });
    }
  },
};
