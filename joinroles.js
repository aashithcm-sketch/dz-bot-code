module.exports = (client) => {
    client.on('guildMemberAdd', async (member) => {
        // Human roles
        const memberRoleIds = [
            '1450515406715355236',
            '1449394665731264633'
        ];

        // Bot roles
        const botRoleIds = [
            '1450516446844162178',
            '1449393880314151012'
        ];

        try {
            if (member.user.bot) {
                for (const id of botRoleIds) {
                    const role = member.guild.roles.cache.get(id);
                    if (role) await member.roles.add(role);
                }
            } else {
                for (const id of memberRoleIds) {
                    const role = member.guild.roles.cache.get(id);
                    if (role) await member.roles.add(role);
                }
            }
        } catch (err) {
            console.error('Auto-role error:', err);
        }
    });
};
