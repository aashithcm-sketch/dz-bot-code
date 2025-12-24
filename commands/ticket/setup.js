const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits } = require('discord.js');

module.exports = {
    adminOnly: true,
    data: new SlashCommandBuilder()
        .setName('setupticket')
        .setDescription('Setup ticket system')
        .addStringOption(option => option.setName('name').setDescription('Ticket name').setRequired(true))
        .addChannelOption(option => option.setName('channel').setDescription('Channel to send panel').setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    
    async execute(interaction) {
        const name = interaction.options.getString('name');
        const channel = interaction.options.getChannel('channel');
        
        const embed = new EmbedBuilder()
            .setTitle(`🎫 ${name} Tickets`)
            .setDescription('Click the button below to create a ticket!')
            .setColor('#5865F2');
        
        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId(`ticket_${name.toLowerCase()}`)
                    .setLabel('Create Ticket')
                    .setStyle(ButtonStyle.Primary)
            );
        
        await channel.send({ embeds: [embed], components: [row] });
        await interaction.reply({ content: `✅ Ticket panel sent to ${channel}!`, ephemeral: true });
    },
};
