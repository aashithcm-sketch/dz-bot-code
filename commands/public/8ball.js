const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

const responses = [
    'Yes', 'No', 'Maybe', 'Definitely', 'Ask again later', 'Cannot predict now',
    'Most likely', 'Unlikely', 'Outlook good', 'Very doubtful'
];

module.exports = {
    cooldown: 3,
    data: new SlashCommandBuilder()
        .setName('8ball')
        .setDescription('Ask the magic 8ball')
        .addStringOption(option => option.setName('question').setDescription('Your question').setRequired(true)),
    
    async execute(interaction) {
        const question = interaction.options.getString('question');
        const response = responses[Math.floor(Math.random() * responses.length)];
        
        const embed = new EmbedBuilder()
            .setTitle('🎱 8Ball')
            .addFields(
                { name: 'Question', value: question, inline: false },
                { name: 'Answer', value: response, inline: false }
            )
            .setColor('#34495E');
        
        await interaction.reply({ embeds: [embed] });
    },
};
