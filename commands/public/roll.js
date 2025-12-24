const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    cooldown: 4,
    data: new SlashCommandBuilder()
        .setName('roll')
        .setDescription('Roll a dice')
        .addIntegerOption(option => option.setName('sides').setDescription('Number of sides (2-100)').setMinValue(2).setMaxValue(100)),
    
    async execute(interaction) {
        const sides = interaction.options.getInteger('sides') || 6;
        const result = Math.floor(Math.random() * sides) + 1;
        
        const embed = new EmbedBuilder()
            .setTitle('🎲 Dice Roll')
            .setDescription(`**${result}/${sides}**`)
            .setColor('#E74C3C');
        
        await interaction.reply({ embeds: [embed] });
    },
};
 