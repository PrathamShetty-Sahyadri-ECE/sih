import { useNotifications } from '../../core/notifications/NotificationsContext'

export default function ToastViewport() {
  const { list } = useNotifications()
  if (list.length === 0) return null
  return (
    <div className="fixed bottom-4 right-4 space-y-2 z-50">
      {list.map(n => (
        <div key={n.id} className="bg-slate-900 text-white rounded-lg px-3 py-2 text-sm shadow-lg">
          <div className="font-medium">{n.title}</div>
          <div className="text-xs opacity-80">{n.time}</div>
        </div>
      ))}
    </div>
  )
}

