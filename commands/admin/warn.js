const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    adminOnly: true,
    data: new SlashCommandBuilder()
        .setName('warn')
        .setDescription('Warn a member')
        .addUserOption(option => option.setName('target').setDescription('User to warn').setRequired(true))
        .addStringOption(option => option.setName('reason').setDescription('Reason').setRequired(true)),
    
    async execute(interaction) {
        const target = interaction.options.getMember('target');
        const reason = interaction.options.getString('reason');
        
        const embed = new EmbedBuilder()
            .setTitle('⚠️ Warning Issued')
            .addFields(
                { name: 'User', value: `${target}`, inline: true },
                { name: 'Moderator', value: `${interaction.user}`, inline: true },
                { name: 'Reason', value: reason }
            )
            .setColor('#F1C40F');
        
        await target.send({ embeds: [embed] }).catch(() => {});
        await interaction.reply({ embeds: [embed] });
    },
};
