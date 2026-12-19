

const { Client, GatewayIntentBits, ChannelType } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const categories = [
  {
    name: '📌 START HERE',
    channels: ['welcome', 'rules', 'announcements', 'get-roles', 'server-guide']
  },
  {
    name: '💬 COMMUNITY',
    channels: ['general-chat', 'memes', 'media-share', 'gaming-clips', 'bot-commands', 'suggestions']
  },
  {
    name: '🎮 GAMING HUB',
    channels: ['looking-for-game', 'roblox', 'minecraft', 'bgmi', 'valorant', 'free-fire', 'other-games']
  },
  {
    name: '🔊 VOICE LOUNGE',
    voice: ['Gaming VC 1', 'Gaming VC 2', 'Roblox VC', 'Minecraft VC', 'Chill VC', 'Music VC']
  },
  {
    name: '🏆 TOURNAMENTS',
    channels: ['tournament-news', 'registration', 'results', 'giveaways']
  },
  {
    name: '🎥 CREATOR ZONE',
    channels: ['youtube', 'shorts-reels', 'thumbnails', 'collaborations']
  },
  {
    name: '🛡️ STAFF HQ',
    private: true,
    channels: ['staff-chat', 'staff-logs', 'reports', 'mod-commands', 'staff-notes']
  }
];

client.once('ready', async () => {
  try {
    console.log(`REXXY online as ${client.user.tag}`);

    const guild = client.guilds.cache.find(
      g => g.name === 'R3xxY_playz'
    );

    if (!guild) {
      throw new Error('R3xxY_playz server not found!');
    }

    await guild.channels.fetch();

    for (const category of categories) {
      let parent = guild.channels.cache.find(
        c => c.name === category.name &&
        c.type === ChannelType.GuildCategory
      );

      if (!parent) {
        parent = await guild.channels.create({
          name: category.name,
          type: ChannelType.GuildCategory,
          ...(category.private ? {
            permissionOverwrites: [{
              id: guild.roles.everyone.id,
              deny: ['ViewChannel']
            }]
          } : {})
        });
      }

      for (const name of category.channels || []) {
        const exists = guild.channels.cache.find(
          c => c.name === name &&
          c.parentId === parent.id &&
          c.type === ChannelType.GuildText
        );

        if (!exists) {
          await guild.channels.create({
            name,
            type: ChannelType.GuildText,
            parent: parent.id
          });
        }
      }

      for (const name of category.voice || []) {
        const exists = guild.channels.cache.find(
          c => c.name === name &&
          c.parentId === parent.id &&
          c.type === ChannelType.GuildVoice
        );

        if (!exists) {
          await guild.channels.create({
            name,
            type: ChannelType.GuildVoice,
            parent: parent.id
          });
        }
      }
    }

    console.log('R3xxY_playz setup complete!');
  } catch (error) {
    console.error(error);
    process.exitCode = 1;
  } finally {
    client.destroy();
  }
});

client.login(process.env.DISCORD_TOKEN);
