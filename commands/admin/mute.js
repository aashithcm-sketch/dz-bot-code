const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    adminOnly: true,
    data: new SlashCommandBuilder()
        .setName('mute')
        .setDescription('Voice mute a member')
        .addUserOption(option => option.setName('target').setDescription('User to mute').setRequired(true)),
    
    async execute(interaction) {
        const target = interaction.options.getMember('target');
        
        await target.voice.setMute(true);
        
        const embed = new EmbedBuilder()
            .setTitle('🔇 Voice Muted')
            .setDescription(`${target} has been voice muted`)
            .setColor('#E67E22');
        
        await interaction.reply({ embeds: [embed] });
    },
};
