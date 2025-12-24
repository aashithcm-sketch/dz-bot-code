const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    adminOnly: true,
    data: new SlashCommandBuilder()
        .setName('removetimeout')
        .setDescription('Remove timeout from member')
        .addUserOption(option => option.setName('target').setDescription('User to remove timeout').setRequired(true))
        .addStringOption(option => option.setName('reason').setDescription('Reason')),
    
    async execute(interaction) {
        const target = interaction.options.getMember('target');
        const reason = interaction.options.getString('reason') || 'No reason provided';
        
        await target.timeout(null);
        
        const embed = new EmbedBuilder()
            .setTitle('✅ Timeout Removed')
            .addFields(
                { name: 'User', value: `${target}`, inline: true },
                { name: 'Moderator', value: `${interaction.user}`, inline: true },
                { name: 'Reason', value: reason }
            )
            .setColor('#2ECC71');
        
        await interaction.reply({ embeds: [embed] });
    },
};
