const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    adminOnly: true,
    data: new SlashCommandBuilder()
        .setName('role')
        .setDescription('Add or remove role from user')
        .addUserOption(option => 
            option.setName('user')
                .setDescription('Target user')
                .setRequired(true))
        .addRoleOption(option => 
            option.setName('role')
                .setDescription('Role to add/remove')
                .setRequired(true))
        .addBooleanOption(option => 
            option.setName('add')
                .setDescription('Add role (false = remove)')
                .setRequired(true)),
    
    async execute(interaction) {
        const target = interaction.options.getMember('user');
        const role = interaction.options.getRole('role');
        const shouldAdd = interaction.options.getBoolean('add');
        
        if (shouldAdd) {
            await target.roles.add(role);
            action = 'added';
        } else {
            await target.roles.remove(role);
            action = 'removed';
        }
        
        const embed = new EmbedBuilder()
            .setTitle(`🎭 Role ${action === 'added' ? 'Added' : 'Removed'}`)
            .addFields(
                { name: 'User', value: `${target}`, inline: true },
                { name: 'Role', value: `${role}`, inline: true },
                { name: 'Action', value: action.toUpperCase(), inline: true }
            )
            .setColor(shouldAdd ? '#2ECC71' : '#E74C3C');
        
        await interaction.reply({ embeds: [embed] });
    },
};
