const mongoose = require("mongoose");
const Guild = require("../models/guild");

function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}

async function connectDatabase() {
  const mongoUrl = process.env.MONGO_URL;
  if (!mongoUrl) {
    console.warn("MONGO_URL is not set. Database features are disabled.");
    return false;
  }

  mongoose.connection.on("connected", () => {
    console.log("MongoDB connected.");
  });

  mongoose.connection.on("error", (err) => {
    console.error("MongoDB connection error:", err.message);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected.");
  });

  await mongoose.connect(mongoUrl, {
    serverSelectionTimeoutMS: 10000,
    family: 4,
  });

  return true;
}

async function sendModLog(guild, embed) {
  if (!isDatabaseConnected()) return;

  try {
    const settings = await Guild.findOne({ guildID: guild.id });
    if (!settings?.logchannelId) return;

    const logChannel = guild.channels.cache.get(settings.logchannelId);
    if (!logChannel) return;

    await logChannel.send({ embeds: [embed] }).catch(() => {});
  } catch (err) {
    console.error(`Failed to send mod log for guild ${guild.id}:`, err.message);
  }
}

module.exports = { connectDatabase, isDatabaseConnected, sendModLog };
