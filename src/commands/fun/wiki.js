const colors = require("../../config/colors.json");
const { createEmbed } = require("../../core/embed");
const { fetchJson } = require("../../core/http");

module.exports = {
  name: "wiki",
  category: "fun",
  description: "Fetch a Wikipedia summary by query or at random",
  usage: "wiki [query]",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    const query = args.join(" ").trim();
    try {
      const endpoint = query
        ? `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`
        : "https://en.wikipedia.org/api/rest_v1/page/random/summary";

      const data = await fetchJson(endpoint);
      const description =
        data.extract?.length > 1950
          ? `${data.extract.slice(0, 1950)}...`
          : data.extract || "No summary available.";

      const embed = createEmbed({
        title: data.title,
        description,
        color: colors.success,
        user: message.author,
      });

      if (data.content_urls?.desktop?.page) {
        embed.setURL(data.content_urls.desktop.page);
      }
      if (data.thumbnail?.source) {
        embed.setThumbnail(data.thumbnail.source);
      }

      return message.reply({ embeds: [embed] });
    } catch {
      const errEmbed = createEmbed({
        title: "Wikipedia Lookup Failed",
        description: query
          ? `No Wikipedia article found for \`${query}\`.`
          : "Could not fetch a random Wikipedia article right now.",
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [errEmbed] });
    }
  },
};
