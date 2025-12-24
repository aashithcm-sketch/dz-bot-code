const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('botinfo')
        .setDescription('Get bot information'),
    
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setTitle('🤖 Bot Information')
            .setThumbnail(interaction.client.user.displayAvatarURL())
            .addFields(
                { name: 'Servers', value: `${interaction.client.guilds.cache.size}`, inline: true },
                { name: 'Users', value: `${interaction.client.users.cache.size}`, inline: true },
                { name: 'Uptime', value: `<t:${Math.floor(interaction.client.readyTimestamp / 1000)}:R>`, inline: true }
            )
            .setColor('#5865F2');
        
        await interaction.reply({ embeds: [embed] });
    },
};
