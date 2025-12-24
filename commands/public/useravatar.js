const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
    data: new SlashCommandBuilder()
        .setName('useravatar')
        .setDescription('Get user avatar')
        .addUserOption(option => option.setName('user').setDescription('Select a user')),
    
    async execute(interaction) {
        const user = interaction.options.getUser('user') || interaction.user;
        const embed = new EmbedBuilder()
            .setTitle(`${user.username}'s Avatar`)
            .setImage(user.displayAvatarURL({ dynamic: true, size: 512 }))
            .setColor('#FF69B4');
        
        await interaction.reply({ embeds: [embed] });
    },
};
