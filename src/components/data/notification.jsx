

export const notifications = [
    {
        src: 'unlock.png',
        source: 'System Ui',
        title: 'Phone Restarted',
        info: 'Unlock your phone to get app notifications.',
        time:'2m ago',
        onClick: (context) => {
            context.setShowNotification(false)
            context.setShowQuickPanel(false)
            context.setShowPass(true)
        },
        show: (context) => context.unlocked === false
    }
]