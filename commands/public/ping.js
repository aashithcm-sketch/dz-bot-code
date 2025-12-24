const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    cooldown: 10,
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Check bot latency'),
    
    async execute(interaction) {
        const sent = await interaction.reply({ content: 'Pinging...', fetchReply: true });
        const embed = new EmbedBuilder()
            .setTitle('🏓 Pong!')
            .addFields(
                { name: 'Bot Latency', value: `${Math.round(interaction.client.ws.ping)}ms`, inline: true },
                { name: 'Message Latency', value: `${sent.createdTimestamp - interaction.createdTimestamp}ms`, inline: true }
            )
            .setColor('#00FF88');
        
        await interaction.editReply({ content: '', embeds: [embed] });
    },
};
