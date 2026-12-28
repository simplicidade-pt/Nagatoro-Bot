/**
 * Lightweight music queue interface.
 * Audio streaming dependencies (discord-player v5 / ytdl-core) were removed
 * to eliminate critical security vulnerabilities and maintain discord.js v14 compatibility.
 * Wire a modern voice engine (e.g., Lavalink/Shoukaku) here when enabling live playback.
 */
class MusicManager {
  constructor() {
    this.queues = new Map();
  }

  getQueue(guildId) {
    return this.queues.get(guildId) || null;
  }

  createQueue() {
    throw new Error(
      "Voice playback is currently unavailable until a v14-compatible audio backend is configured."
    );
  }
}

module.exports = new MusicManager();
