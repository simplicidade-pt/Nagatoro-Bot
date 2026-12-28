const { EmbedBuilder } = require("discord.js");
const colors = require("../config/colors.json");

function createEmbed({ title, description, color = colors.info, user, footer } = {}) {
  const embed = new EmbedBuilder().setColor(color).setTimestamp();

  if (title) embed.setTitle(title);
  if (description) embed.setDescription(description);
  if (footer) {
    embed.setFooter({ text: footer });
  } else if (user) {
    embed.setFooter({ text: `Requested by ${user.tag || user.username}` });
  }

  return embed;
}

module.exports = { createEmbed };
