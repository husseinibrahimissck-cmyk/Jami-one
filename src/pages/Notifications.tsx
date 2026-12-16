import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Heart, MessageCircle, UserPlus, AtSign, Users, CalendarDays, Mail, CheckCheck, Megaphone, Repeat2, BarChart3, ShieldCheck } from 'lucide-react';
import { useStore } from '../store';
import { timeAgo } from '../utils';
import { Avatar, EmptyState } from '../components/ui';

const ICONS: Record<string, typeof Bell> = {
  follow: UserPlus,
  like: Heart,
  comment: MessageCircle,
  mention: AtSign,
  invite: Users,
  message: Mail,
  community: Megaphone,
  event: CalendarDays,
  repost: Repeat2,
  poll: BarChart3,
  moderation: ShieldCheck,
};

const COLORS: Record<string, string> = {
  follow: 'text-brand-purple bg-brand-purple-soft',
  like: 'text-red-500 bg-red-50',
  comment: 'text-blue-500 bg-blue-50',
  mention: 'text-brand-orange bg-brand-orange-soft',
  invite: 'text-brand-purple bg-brand-purple-soft',
  message: 'text-green-600 bg-green-50',
  community: 'text-brand-orange bg-brand-orange-soft',
  event: 'text-brand-purple bg-brand-purple-soft',
  repost: 'text-green-600 bg-green-50',
  poll: 'text-brand-purple bg-brand-purple-soft',
  moderation: 'text-brand-orange bg-brand-orange-soft',
};

export default function Notifications() {
  const { state, markAllNotificationsRead, markNotificationRead, userById } = useStore();
  const nav = useNavigate();
  const sorted = [...state.notifications].sort((a, b) => b.createdAt - a.createdAt);
  const unread = sorted.filter((n) => !n.read).length;

  return (
    <div className="px-4 py-4 pb-8">
      <div className="flex items-center justify-between mb-5">
        <button onClick={() => nav(-1)} className="p-2 -ml-2 text-brand-ink" aria-label="Back"><ArrowLeft size={22} /></button>
        <h1 className="font-display font-bold text-lg">Notifications</h1>
        <button
          onClick={markAllNotificationsRead}
          disabled={unread === 0}
          className="flex items-center gap-1.5 text-xs font-semibold text-brand-purple disabled:text-brand-inkLight/40 px-3 py-2 rounded-full hover:bg-brand-purple-soft transition-colors"
        >
          <CheckCheck size={16} /> Mark all read
        </button>
      </div>

      {sorted.length === 0 ? (
        <EmptyState icon={Bell} title="No notifications" subtitle="When family and friends interact with you, it shows up here." />
      ) : (
        <div className="space-y-2">
          {sorted.map((n) => {
            const Icon = ICONS[n.type] || Bell;
            const u = n.userId ? userById(n.userId) : undefined;
            return (
              <button
                key={n.id}
                onClick={() => markNotificationRead(n.id)}
                className={`w-full flex items-start gap-3 p-4 rounded-3xl text-left transition-colors ${n.read ? 'bg-white/60' : 'bg-white shadow-card border border-brand-orange/20'}`}
              >
                {u ? <Avatar src={u.avatar} name={u.name} size="w-11 h-11" /> : (
                  <div className="w-11 h-11 rounded-full bg-brand-purple-soft flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-brand-purple" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-brand-ink leading-snug">{n.text}</p>
                  <p className="text-[11px] text-brand-inkLight mt-1">{timeAgo(n.createdAt)}</p>
                </div>
                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${COLORS[n.type]}`}>
                  <Icon size={15} />
                </div>
                {!n.read && <span className="w-2.5 h-2.5 bg-brand-orange rounded-full shrink-0 mt-1.5" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
