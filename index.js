const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');

const TOKEN = 'MTQ1MzMxMzMxMDg2NTc1NjMwNA.GnDZ0W.HZv_3FFMmIuVgYVLJjD_SjlgWQutWTtkht9uZg';
const CLIENT_ID = '1453313310865756304';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildModeration
    ]
});

client.commands = new Collection();
client.cooldowns = new Collection();

// ✅ FIXED loadCommands with error handling
function loadCommands() {
    const commandsPath = path.join(__dirname, 'commands');
    
    if (!fs.existsSync(commandsPath)) {
        console.log('⚠️ Commands folder not found');
        return;
    }
    
    const commandFolders = fs.readdirSync(commandsPath);
    let loadedCount = 0;
    
    for (const folder of commandFolders) {
        const folderPath = path.join(commandsPath, folder);
        
        try {
            if (!fs.statSync(folderPath).isDirectory()) continue;
            
            const commandFiles = fs.readdirSync(folderPath).filter(file => file.endsWith('.js'));
            
            for (const file of commandFiles) {
                try {
                    const filePath = path.join(folderPath, file);
                    const command = require(filePath);
                    
                    if ('data' in command && 'execute' in command) {
                        client.commands.set(command.data.name, command);
                        loadedCount++;
                    }
                } catch (error) {
                    console.log(`⚠️ Skip ${file}: ${error.message}`);
                }
            }
        } catch (error) {
            console.log(`⚠️ Skip folder ${folder}: ${error.message}`);
        }
    }
    console.log(`✅ Loaded ${loadedCount} commands`);
}

// ✅ FIXED deployCommands with error handling
async function deployCommands() {
    const { REST, Routes } = require('discord.js');
    const rest = new REST().setToken(TOKEN);
    
    try {
        console.log('🔄 Deploying global commands...');
        const commands = [];
        const commandsPath = path.join(__dirname, 'commands');
        
        if (!fs.existsSync(commandsPath)) {
            console.log('⚠️ No commands folder, skipping deployment');
            return;
        }
        
        const commandFolders = fs.readdirSync(commandsPath);
        
        for (const folder of commandFolders) {
            const folderPath = path.join(commandsPath, folder);
            
            if (!fs.statSync(folderPath).isDirectory()) continue;
            
            const commandFiles = fs.readdirSync(folderPath).filter(file => file.endsWith('.js'));
            
            for (const file of commandFiles) {
                try {
                    const filePath = path.join(folderPath, file);
                    const command = require(filePath);
                    
                    if (command.data) {
                        commands.push(command.data.toJSON());
                    }
                } catch (error) {
                    console.log(`⚠️ Skip deploy ${file}: ${error.message}`);
                }
            }
        }
        
        await rest.put(Routes.applicationCommands(CLIENT_ID), { body: commands });
        console.log(`✅ Deployed ${commands.length} commands`);
    } catch (error) {
        console.error('❌ Deploy failed:', error);
    }
}

client.once('clientReady', async () => {  // ✅ Fixed deprecation
    console.log(`✅ ${client.user.tag} is online!`);
    console.log(`📊 Serving ${client.guilds.cache.size} guilds`);
    
    await deployCommands();  // ✅ Safe deployment
    
    require('./stats')(client);
    require('./joinroles')(client);
});

// ✅ Interaction handler (unchanged - good)
client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;
    
    const command = client.commands.get(interaction.commandName);
    if (!command) return;
    
    if (command.adminOnly && !interaction.member.permissions.has('Administrator')) {
        return interaction.reply({ content: '❌ You need Administrator permission!', ephemeral: true });
    }
    
    const { cooldowns } = client;
    if (!cooldowns.has(command.data.name)) {
        cooldowns.set(command.data.name, new Collection());
    }
    
    const now = Date.now();
    const timestamps = cooldowns.get(command.data.name);
    const defaultCooldownDuration = 3;
    const cooldownAmount = (command.cooldown ?? defaultCooldownDuration) * 1000;
    
    if (timestamps.has(interaction.user.id)) {
        const expirationTime = timestamps.get(interaction.user.id) + cooldownAmount;
        if (now < expirationTime) {
            const expiredTimestamp = Math.round(expirationTime / 1000);
            return interaction.reply({ 
                content: `⏰ Please wait ${expiredTimestamp - Math.round(now / 1000)} more second(s) before reusing the \`${command.data.name}\` command.`,
                ephemeral: true 
            });
        }
    }
    
    timestamps.set(interaction.user.id, now);
    setTimeout(() => timestamps.delete(interaction.user.id), cooldownAmount);
    
    try {
        await command.execute(interaction);
    } catch (error) {
        console.error(error);
        const reply = { content: '❌ An error occurred while executing this command!', ephemeral: true };
        if (interaction.replied || interaction.deferred) {
            await interaction.followUp(reply);
        } else {
            await interaction.reply(reply);
        }
    }
});

// Start bot
loadCommands();
client.login(TOKEN);
