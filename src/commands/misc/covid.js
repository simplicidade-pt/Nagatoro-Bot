const configs = require("../../config/settings.json");
const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const { createEmbed } = require("../../core/embed");
const { fetchJson } = require("../../core/http");

module.exports = {
  name: "covid",
  category: "misc",
  description: "Shows COVID-19 statistics for a country",
  usage: "covid <country>",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    const country = args.join(" ").trim();
    if (!country) {
      const errEmbed = createEmbed({
        title: `${configs.missing_title_fun} ${emojis.Warning}`,
        description: "Please provide a valid country name.",
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [errEmbed] });
    }

    try {
      const body = await fetchJson(
        `https://disease.sh/v3/covid-19/countries/${encodeURIComponent(country)}`
      );

      const embed = createEmbed({
        title: `COVID-19 Statistics — ${body.country}`,
        description: "Statistics shown may differ from other official sources.",
        color: colors.info,
        user: message.author,
      })
        .setThumbnail(body.countryInfo?.flag || null)
        .addFields(
          { name: "Cases", value: `\`\`\`${body.cases.toLocaleString()}\`\`\``, inline: true },
          { name: "Cases Today", value: `\`\`\`${body.todayCases.toLocaleString()}\`\`\``, inline: true },
          { name: "Critical", value: `\`\`\`${body.critical.toLocaleString()}\`\`\``, inline: true },
          { name: "Active", value: `\`\`\`${body.active.toLocaleString()}\`\`\``, inline: true },
          { name: "Deaths", value: `\`\`\`${body.deaths.toLocaleString()}\`\`\``, inline: true },
          { name: "Recovered", value: `\`\`\`${body.recovered.toLocaleString()}\`\`\``, inline: true }
        );

      return message.reply({ embeds: [embed] });
    } catch {
      const errEmbed = createEmbed({
        title: `${configs.missing_title_fun} ${emojis.Warning}`,
        description: `Could not find COVID-19 data for \`${country}\`.`,
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [errEmbed] });
    }
  },
};
