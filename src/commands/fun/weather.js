const configs = require("../../config/settings.json");
const colors = require("../../config/colors.json");
const emojis = require("../../config/emojis.json");
const { createEmbed } = require("../../core/embed");
const { fetchJson } = require("../../core/http");

module.exports = {
  name: "weather",
  category: "fun",
  description: "Search for current weather in a city",
  usage: "weather <city>",
  run: async (client, message, args) => {
    if (message.author.bot) return;

    const query = args.join(" ").trim();
    if (!query) {
      const errEmbed = createEmbed({
        title: `${configs.missing_title_fun} ${emojis.Warning}`,
        description: "Please provide a valid city name.",
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [errEmbed] });
    }

    try {
      const geo = await fetchJson(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=en&format=json`
      );
      const place = geo?.results?.[0];
      if (!place) {
        const notFound = createEmbed({
          title: `${configs.missing_title_fun} ${emojis.Warning}`,
          description: `Could not find location \`${query}\`.`,
          color: colors.error,
          user: message.author,
        });
        return message.reply({ embeds: [notFound] });
      }

      const weather = await fetchJson(
        `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m&timezone=auto`
      );
      const current = weather.current;
      const tempF = ((current.temperature_2m * 9) / 5 + 32).toFixed(1);
      const feelsF = ((current.apparent_temperature * 9) / 5 + 32).toFixed(1);

      const embed = createEmbed({
        title: `${emojis.Cloud} Weather — ${place.name}, ${place.country}`,
        color: colors.info,
        user: message.author,
      }).addFields(
        { name: "Temperature", value: `\`\`\`${current.temperature_2m}°C / ${tempF}°F\`\`\``, inline: true },
        { name: "Feels Like", value: `\`\`\`${current.apparent_temperature}°C / ${feelsF}°F\`\`\``, inline: true },
        { name: "Humidity", value: `\`\`\`${current.relative_humidity_2m}%\`\`\``, inline: true },
        { name: "Wind Speed", value: `\`\`\`${current.wind_speed_10m} km/h\`\`\``, inline: true },
        { name: "Timezone", value: `\`\`\`${weather.timezone}\`\`\``, inline: true }
      );

      return message.reply({ embeds: [embed] });
    } catch {
      const errEmbed = createEmbed({
        title: "Weather Error",
        description: "Could not retrieve weather data right now. Please try again later.",
        color: colors.error,
        user: message.author,
      });
      return message.reply({ embeds: [errEmbed] });
    }
  },
};
