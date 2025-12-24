module.exports = (client) => {
    console.log('📊 Stats module loaded');
    
    let index = 0;
    const activityNames = [
        'under developing',
        'deeranz', 
        '/help',
        'watching all of you'
    ];
    
    setInterval(() => {
        // Safe server count - use client.guilds.cache.size only after ready
        const serverCount = client.guilds.cache.size || 0;
        const currentActivity = activityNames[index % activityNames.length];
        
        client.user?.setActivity(currentActivity, { type: 0 });
        index++;
    }, 10000);
};
