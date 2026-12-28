const configs = require("../../config/settings.json");
const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const { createEmbed } = require("../../core/embed");
const { fetchRandomRedditImage } = require("../../core/http");

const cooldowns = new Set();
const SUBREDDITS = ["memes", "cleanmemes", "wholesomememes", "MemeEconomy"];

module.exports = {
  name: "meme",
  category: "pictures",
  description: "Shows a random meme",
  usage: "meme",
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
      const post = await fetchRandomRedditImage(SUBREDDITS);
      if (!post) throw new Error("No meme found");

      const embed = createEmbed({
        title: post.title.slice(0, 256),
        description: `[Open image](${post.url}) • ${post.subreddit}`,
        color: colors.info,
        user: message.author,
      }).setImage(post.url);

      return message.reply({ embeds: [embed] });
    } catch {
      const errEmbed = createEmbed({
        title: "Error",
        description: "Could not fetch a meme right now. Please try again later.",
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [errEmbed] });
    }
  },
};
