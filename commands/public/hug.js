const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const hugs = ['https://media.giphy.com/media/3o6ZtaO9BZHcOjmErm/giphy.gif', 'https://media.giphy.com/media/l0HlRnAWXxn0MhKLK/giphy.gif'];

module.exports = {
    cooldown: 5,
    data: new SlashCommandBuilder()
        .setName('hug')
        .setDescription('Hug someone!')
        .addUserOption(option => option.setName('user').setDescription('Who to hug')),
    
    async execute(interaction) {
        const user = interaction.options.getUser('user') || interaction.client.user;
        const hug = hugs[Math.floor(Math.random() * hugs.length)];
        
        const embed = new EmbedBuilder()
            .setTitle(`${interaction.user.username} hugs ${user.username}! 🤗`)
            .setImage(hug)
            .setColor('#E91E63');
        
        await interaction.reply({ embeds: [embed] });
    },
};
