const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    adminOnly: true, // Samin-only check
    data: new SlashCommandBuilder()
        .setName('embed-say')
        .setDescription('Send rich embed anonymously (Samin only)')
        .addStringOption(option => 
            option.setName('title')
                .setDescription('Embed title')
                .setRequired(true))
        .addStringOption(option => 
            option.setName('description')
                .setDescription('Embed description')
                .setRequired(true))
        .addStringOption(option => 
            option.setName('thumbnail')
                .setDescription('Thumbnail URL (optional)'))
        .addStringOption(option => 
            option.setName('image')
                .setDescription('Image URL (optional)'))
        .addStringOption(option => 
            option.setName('color')
                .setDescription('Color: green, red, blue, purple, gold')
                .addChoices(
                    { name: '🟢 Green', value: '#00FF00' },
                    { name: '🔴 Red', value: '#FF0000' },
                    { name: '🔵 Blue', value: '#0000FF' },
                    { name: '🟣 Purple', value: '#9B59B6' },
                    { name: '🟡 Gold', value: '#F1C40F' },
                    { name: 'Random', value: 'random' }
                )),
    
    async execute(interaction) {
        // ONLY SAMIN SEES confirmation
        await interaction.deferReply({ ephemeral: true });
        
        const title = interaction.options.getString('title');
        const description = interaction.options.getString('description');
        const thumbnail = interaction.options.getString('thumbnail');
        const image = interaction.options.getString('image');
        const colorChoice = interaction.options.getString('color') || 'blue';
        
        // Perfect colors
        const colors = {
            green: '#00FF00',
            red: '#FF0000', 
            blue: '#0000FF',
            purple: '#9B59B6',
            gold: '#F1C40F',
            random: Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')
        };
        
        const embed = new EmbedBuilder()
            .setTitle(title)
            .setDescription(description)
            .setColor(colors[colorChoice] || colors.blue)
            .setTimestamp();
        
        // Add thumbnail if provided
        if (thumbnail) embed.setThumbnail(thumbnail);
        
        // Add image if provided
        if (image) embed.setImage(image);
        
        // SEND EMBED - NO AUTHOR, PERFECTLY ANONYMOUS
        await interaction.channel.send({ embeds: [embed] });
        
        // SAMIN ONLY SEES THIS
        await interaction.editReply({ 
            content: `✅ **Samin:** Rich embed sent anonymously!\n\n` +
                    `📝 **Title:** ${title}\n` +
                    `📄 **Description:** ${description.substring(0, 50)}...\n` +
                    `🎨 **Color:** ${colorChoice}\n` +
                    `🖼️ **Image:** ${image ? '✅' : '❌'}\n` +
                    `📍 **Channel:** ${interaction.channel}`
        });
    },
};
