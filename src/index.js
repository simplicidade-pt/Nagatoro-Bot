const fs = require("fs");
const http = require("http");
const path = require("path");
const {
  ActivityType,
  Client,
  Collection,
  EmbedBuilder,
  GatewayIntentBits,
  PermissionsBitField,
} = require("discord.js");
const dotenv = require("dotenv");

dotenv.config({ path: path.join(__dirname, "..", ".env") });
dotenv.config({ path: path.join(__dirname, ".env") });

const configs = require("./config/settings.json");
const colors = require("./config/colors.json");
const emojis = require("./config/emojis.json");
const { connectDatabase } = require("./core/database");
const loadCommands = require("./handlers/command");
const onGuildDelete = require("./events/guildDelete");

const prefix = configs.prefix;

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildModeration,
    GatewayIntentBits.GuildVoiceStates,
    GatewayIntentBits.MessageContent,
  ],
  allowedMentions: { parse: ["users", "roles"], repliedUser: true },
});

client.commands = new Collection();
client.aliases = new Collection();
client.queue = new Map();

function loadLines(filename) {
  const filePath = path.join(__dirname, "files", filename);
  if (!fs.existsSync(filePath)) return [];
  return fs
    .readFileSync(filePath, "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

client.truths = loadLines("truths.txt");
client.dares = loadLines("dares.txt");

loadCommands(client);

const HELP_CATEGORIES = {
  entertainment: {
    title: "Utilities & Fun",
    description: "Everyone can use commands in this category.",
    commands: ["ask", "avatar", "emojify", "love", "rps", "smart", "wiki", "weather", "delete", "truth", "dare"],
  },
  miscellaneous: {
    title: "Miscellaneous",
    description: "Everyone can use commands in this category.",
    commands: ["ping", "userinfo", "serverinfo", "membercount", "covid"],
  },
  pictures: {
    title: "Pictures",
    description: "Everyone can use commands in this category.",
    commands: ["cat", "dog", "food", "meme"],
  },
  music: {
    title: "Music",
    description: "Lyrics lookup is active; live voice playback requires an external v14 audio backend.",
    commands: ["lyrics", "play", "pause", "resume", "skip", "queue", "nowplaying", "disconnect"],
  },
  emotes: {
    title: "Interactions",
    description: "Everyone can use commands in this category.",
    commands: ["hug", "kiss", "slap", "dance", "annoy", "pat"],
  },
  moderation: {
    title: "Moderation & Settings",
    description: `Requires corresponding Discord permissions. Use \`${prefix}modlog\` to configure a log channel.`,
    commands: ["ban", "unban", "kick", "purge", "removevc", "warn", "pin", "timeout", "modlog", "welcomelog", "overview"],
  },
};

function buildHelpEmbed(message) {
  return new EmbedBuilder()
    .setColor(colors.info)
    .setTitle(`${message.guild.name} ${emojis.Verified}`)
    .setThumbnail(client.user.displayAvatarURL())
    .setDescription(
      `${emojis.Notice} Beacon's prefix for this server is \`${prefix}\`\nModeration commands require the corresponding Discord permissions.`
    )
    .addFields(
      { name: "Utilities & Fun", value: `\`\`\`${prefix}cmds entertainment\`\`\``, inline: true },
      { name: "Miscellaneous", value: `\`\`\`${prefix}cmds miscellaneous\`\`\``, inline: true },
      { name: "Pictures", value: `\`\`\`${prefix}cmds pictures\`\`\``, inline: true },
      { name: "Activities", value: `\`\`\`${prefix}cmds activity\`\`\``, inline: true },
      { name: "Interactions", value: `\`\`\`${prefix}cmds emotes\`\`\``, inline: true },
      { name: "Music", value: `\`\`\`${prefix}cmds music\`\`\``, inline: true },
      { name: "Moderation", value: `\`\`\`${prefix}cmds moderation\`\`\``, inline: true }
    )
    .setFooter({ text: `Requested by ${message.author.tag}` })
    .setTimestamp();
}

function buildCategoryEmbed(message, key) {
  const category = HELP_CATEGORIES[key];
  if (!category) return null;

  return new EmbedBuilder()
    .setColor(colors.info)
    .setTitle(`${message.guild.name} ${emojis.Arrow} ${category.title}`)
    .setThumbnail(client.user.displayAvatarURL())
    .setDescription(`${emojis.Notice} ${category.description}`)
    .addFields(
      category.commands.map((name) => ({
        name: `${emojis.Tag} ${name.charAt(0).toUpperCase() + name.slice(1)}`,
        value: `\`\`\`${prefix}${name}\`\`\``,
        inline: true,
      }))
    )
    .setFooter({ text: `Requested by ${message.author.tag}` })
    .setTimestamp();
}

client.once("clientReady", () => {
  console.log(`Online as ${client.user.tag}`);

  const statuses = [
    `${prefix}help | Utility & Moderation`,
    `${client.guilds.cache.size} servers | ${prefix}help`,
    `server logs & tools | ${prefix}help`,
  ];

  let idx = 0;
  client.user.setPresence({
    activities: [{ name: statuses[0], type: ActivityType.Listening }],
    status: "online",
  });

  setInterval(() => {
    idx = (idx + 1) % statuses.length;
    client.user.setPresence({
      activities: [{ name: statuses[idx], type: ActivityType.Listening }],
      status: "online",
    });
  }, 30000);
});

client.on("guildDelete", (guild) => onGuildDelete(client, guild));

client.on("messageCreate", async (message) => {
  if (message.author.bot || !message.guild) return;
  if (!message.content.startsWith(prefix)) return;

  if (!message.member) {
    message.member = await message.guild.members
      .fetch(message.author.id)
      .catch(() => null);
  }
  if (!message.member) return;

  const args = message.content.slice(prefix.length).trim().split(/\s+/);
  const cmd = args.shift()?.toLowerCase();
  if (!cmd) return;

  const me = message.guild.members.me;
  if (me && !me.permissions.has(PermissionsBitField.Flags.EmbedLinks)) {
    return message
      .reply({
        content:
          'I require the "Embed Links" permission to function properly. Please contact a server administrator.',
      })
      .catch(() => {});
  }

  if (cmd === "help") {
    return message.reply({ embeds: [buildHelpEmbed(message)] }).catch(() => {});
  }

  if (cmd === "cmds") {
    const requested = args[0]?.toLowerCase();
    if (requested === "activity") {
      const embed = new EmbedBuilder()
        .setColor(colors.info)
        .setTitle(`${message.guild.name} ${emojis.Arrow} Activities`)
        .setThumbnail(client.user.displayAvatarURL())
        .setDescription(
          "Launch Discord Voice Activities directly in a voice channel."
        )
        .addFields(
          {
            name: "Usage",
            value: `1. Join a voice channel.\n2. Run \`${prefix}activity\` to list options.\n3. Run \`${prefix}activity <name>\` to generate an invite link.`,
          }
        )
        .setFooter({ text: `Requested by ${message.author.tag}` })
        .setTimestamp();
      return message.reply({ embeds: [embed] }).catch(() => {});
    }

    const embed = buildCategoryEmbed(message, requested);
    if (embed) return message.reply({ embeds: [embed] }).catch(() => {});
    return message.reply({ embeds: [buildHelpEmbed(message)] }).catch(() => {});
  }

  const command =
    client.commands.get(cmd) ||
    client.commands.get(client.aliases.get(cmd));

  if (!command) return;

  try {
    await command.run(client, message, args, { active: {} });
  } catch (err) {
    console.error(`Error executing command "${cmd}":`, err);
    const errEmbed = new EmbedBuilder()
      .setColor(colors.error)
      .setTitle("Command Error")
      .setDescription("An unexpected error occurred while running that command.")
      .setTimestamp();
    await message.reply({ embeds: [errEmbed] }).catch(() => {});
  }
});

let healthServer = null;
if (process.env.PORT) {
  healthServer = http
    .createServer((req, res) => {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "ok", uptime: process.uptime() }));
    })
    .listen(Number(process.env.PORT), () => {
      console.log(`Health server listening on port ${process.env.PORT}`);
    });
}

async function shutdown(signal) {
  console.log(`Received ${signal}, shutting down...`);
  if (healthServer) healthServer.close();
  await client.destroy();
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

async function bootstrap() {
  await connectDatabase();
  if (!process.env.token && !process.env.DISCORD_TOKEN) {
    console.error("Missing Discord token (set DISCORD_TOKEN or token in .env).");
    process.exit(1);
  }
  await client.login(process.env.DISCORD_TOKEN || process.env.token);
}

bootstrap().catch((err) => {
  console.error("Fatal startup error:", err);
  process.exit(1);
});

module.exports = client;
