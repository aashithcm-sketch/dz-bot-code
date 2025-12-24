const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    adminOnly: true, // Samin-only check in index.js
    data: new SlashCommandBuilder()
        .setName('say')
        .setDescription('Send anonymous plain text (Samin only)')
        .addStringOption(option => 
            option.setName('message')
                .setDescription('Message to send')
                .setRequired(true))
        .addChannelOption(option => 
            option.setName('channel')
                .setDescription('Target channel'))
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator), // Extra layer
    
    async execute(interaction) {
        // ONLY SAMIN SEES this confirmation
        await interaction.deferReply({ ephemeral: true });
        
        const message = interaction.options.getString('message');
        const targetChannel = interaction.options.getChannel('channel') || interaction.channel;
        
        // SEND PLAIN TEXT - NO EMBED, NO BOT BADGE, NO AUTHOR
        await targetChannel.send(message);
        
        // SAMIN ONLY SEES THIS (hidden from everyone else)
        await interaction.editReply({ 
            content: `✅ **Samin:** Message sent anonymously!\n📍 **Channel:** ${targetChannel}\n\n**Sent:**\n\`\`\`${message}\`\`\`` 
        });
    },
};

