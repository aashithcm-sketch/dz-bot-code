const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits, Duration } = require('discord.js');

module.exports = {
    adminOnly: true,
    data: new SlashCommandBuilder()
        .setName('timeout')
        .setDescription('Timeout a member')
        .addUserOption(option => option.setName('target').setDescription('User to timeout').setRequired(true))
        .addIntegerOption(option => option.setName('minutes').setDescription('Minutes (1-43200)').setRequired(true).setMinValue(1).setMaxValue(43200))
        .addStringOption(option => option.setName('reason').setDescription('Reason')),
    
    async execute(interaction) {
        const target = interaction.options.getMember('target');
        const minutes = interaction.options.getInteger('minutes');
        const reason = interaction.options.getString('reason') || 'No reason provided';
        
        await target.timeout(minutes * 60 * 1000, reason);
        
        const embed = new EmbedBuilder()
            .setTitle('⏰ Member Timed Out')
            .addFields(
                { name: 'User', value: `${target}`, inline: true },
                { name: 'Duration', value: `${minutes} minutes`, inline: true },
                { name: 'Reason', value: reason }
            )
            .setColor('#F39C12');
        
        await interaction.reply({ embeds: [embed] });
    },
};
