const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    cooldown: 5,
    data: new SlashCommandBuilder()
        .setName('coinflip')
        .setDescription('Flip a coin!')
        .addIntegerOption(option =>
            option.setName('bet')
                .setDescription('Amount to bet (optional)')
                .setMinValue(1)
                .setMaxValue(1000)),
    
    async execute(interaction) {
        const bet = interaction.options.getInteger('bet') || 0;
        const result = Math.random() < 0.5 ? '🪙 Heads' : '🎰 Tails';
        
        const embed = new EmbedBuilder()
            .setTitle('🪙 Coin Flip!')
            .setDescription(`**${result}** ${bet ? `| Bet: ${bet}` : ''}`)
            .setColor(result.includes('Heads') ? '#FFD700' : '#FF6B6B')
            .setFooter({ text: `Flipped by ${interaction.user.username}` });
        
        await interaction.reply({ embeds: [embed] });
    },
};
