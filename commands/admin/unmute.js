const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    adminOnly: true,
    data: new SlashCommandBuilder()
        .setName('unmute')
        .setDescription('Voice unmute a member')
        .addUserOption(option => option.setName('target').setDescription('User to unmute').setRequired(true)),
    
    async execute(interaction) {
        const target = interaction.options.getMember('target');
        
        await target.voice.setMute(false);
        
        const embed = new EmbedBuilder()
            .setTitle('🔊 Voice Unmuted')
            .setDescription(`${target} has been voice unmuted`)
            .setColor('#27AE60');
        
        await interaction.reply({ embeds: [embed] });
    },
};
