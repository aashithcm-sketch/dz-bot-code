const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Show all commands'),
    
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setTitle('📚 Command List')
            .setDescription('**Public Commands:**\n`/coinflip` `/hug` `/userinfo` `/botinfo` `/ping` `/serverinfo` `/useravatar` `/help` `/8ball` `/roll`\n\n**Admin Commands:**\n`/kick` `/ban` `/unban` `/timeout` `/removetimeout` `/mute` `/unmute` `/warn` `/setupticket`')
            .setColor('#9B59B6');
        
        await interaction.reply({ embeds: [embed], ephemeral: true });
    },
};
