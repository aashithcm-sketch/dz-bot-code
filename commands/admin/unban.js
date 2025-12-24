const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    adminOnly: true,
    data: new SlashCommandBuilder()
        .setName('unban')
        .setDescription('Unban a user')
        .addStringOption(option => option.setName('id').setDescription('User ID').setRequired(true))
        .addStringOption(option => option.setName('reason').setDescription('Reason')),
    
    async execute(interaction) {
        const userId = interaction.options.getString('id');
        const reason = interaction.options.getString('reason') || 'No reason provided';
        
        await interaction.guild.bans.remove(userId, reason);
        
        const embed = new EmbedBuilder()
            .setTitle('🔓 User Unbanned')
            .addFields(
                { name: 'User ID', value: userId, inline: true },
                { name: 'Moderator', value: `${interaction.user}`, inline: true },
                { name: 'Reason', value: reason }
            )
            .setColor('#2ECC71');
        
        await interaction.reply({ embeds: [embed] });
    },
};
