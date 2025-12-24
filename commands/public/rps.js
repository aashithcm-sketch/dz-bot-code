const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('rps')
        .setDescription('Play Rock Paper Scissors')
        .addStringOption(option =>
            option.setName('choice')
                .setDescription('Rock, Paper, or Scissors')
                .addChoices(
                    { name: '🪨 Rock', value: 'rock' },
                    { name: '📄 Paper', value: 'paper' },
                    { name: '✂️ Scissors', value: 'scissors' }
                )
                .setRequired(true)),
    
    async execute(interaction) {
        const choices = ['rock', 'paper', 'scissors'];
        const botChoice = choices[Math.floor(Math.random() * 3)];
        const userChoice = interaction.options.getString('choice');
        
        let result = '';
        if (userChoice === botChoice) result = 'It\'s a tie!';
        else if (
            (userChoice === 'rock' && botChoice === 'scissors') ||
            (userChoice === 'paper' && botChoice === 'rock') ||
            (userChoice === 'scissors' && botChoice === 'paper')
        ) result = 'You win!';
        else result = 'You lose!';
        
        const embed = new EmbedBuilder()
            .setTitle('✊✋✌️ Rock Paper Scissors')
            .addFields(
                { name: 'Your Choice', value: userChoice, inline: true },
                { name: 'Bot Choice', value: botChoice, inline: true },
                { name: 'Result', value: result, inline: false }
            )
            .setColor(result.includes('win') ? '#2ECC71' : result.includes('tie') ? '#F1C40F' : '#E74C3C');
        
        await interaction.reply({ embeds: [embed] });
    },
};
