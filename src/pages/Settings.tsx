import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft, User, Shield, Bell, Lock, Ban, HelpCircle, Info, LogOut, RotateCcw,
  ChevronRight, ShieldCheck,
} from 'lucide-react';
import { useStore } from '../store';
import { timeAgo } from '../utils';
import { Avatar, DemoBadge } from '../components/ui';

function Toggle({ on, onChange, label }: { on: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button onClick={() => onChange(!on)} className="flex items-center justify-between w-full py-1" aria-label={label}>
      <span className="text-sm text-brand-ink">{label}</span>
      <span className={`w-11 h-6 rounded-full p-0.5 transition-colors ${on ? 'bg-brand-purple' : 'bg-gray-200'}`}>
        <span className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-5' : ''}`} />
      </span>
    </button>
  );
}

export default function Settings() {
  const { state, currentUser, updateProfile, resetDemo, unblockUser, userById } = useStore();
  const nav = useNavigate();
  const [section, setSection] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [about, setAbout] = useState(false);

  const privacy = currentUser.privacy || { privateAccount: false, hideFromKids: false, allowMentions: true, allowMessagesFrom: 'everyone' as const };
  const setPrivacy = (patch: Partial<typeof privacy>) => updateProfile({ privacy: { ...privacy, ...patch } });

  const [pw, setPw] = useState({ current: '', next: '', confirm: '' });
  const [pwMsg, setPwMsg] = useState('');

  const back = () => setSection(null);

  if (section === 'account') {
    return (
      <div className="px-4 py-4 pb-8">
        <SectionHeader title="Edit Account" onBack={back} />
        <div className="bg-white rounded-3xl shadow-card p-4 space-y-4">
          <div className="flex items-center gap-4">
            <Avatar src={currentUser.avatar} name={currentUser.name} size="w-16 h-16" />
            <div>
              <p className="font-semibold text-brand-ink">{currentUser.name}</p>
              <p className="text-xs text-brand-inkLight">@{currentUser.username}</p>
            </div>
          </div>
          <button onClick={() => nav('/profile')} className="w-full bg-brand-purple text-white font-semibold py-3 rounded-2xl text-sm hover:bg-brand-purple-dark transition-colors">
            Edit name, bio, photos and location
          </button>
          <p className="text-[11px] text-brand-inkLight">Full profile editing lives on your profile page.</p>
        </div>
      </div>
    );
  }

  if (section === 'privacy') {
    return (
      <div className="px-4 py-4 pb-8">
        <SectionHeader title="Privacy Settings" onBack={back} />
        <div className="bg-white rounded-3xl shadow-card p-5 space-y-4">
          <Toggle on={privacy.privateAccount} onChange={(v) => setPrivacy({ privateAccount: v })} label="Private account" />
          <p className="text-[11px] text-brand-inkLight -mt-3">Only approved followers can see your posts.</p>
          <Toggle on={privacy.hideFromKids} onChange={(v) => setPrivacy({ hideFromKids: v })} label="Hide my content from child accounts" />
          <Toggle on={privacy.allowMentions} onChange={(v) => setPrivacy({ allowMentions: v })} label="Allow mentions from anyone" />
          <div className="pt-3 border-t border-brand-purple/5">
            <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide mb-2">Who can message you</p>
            <div className="flex bg-surface rounded-full p-1">
              {(['everyone', 'following'] as const).map((opt) => (
                <button
                  key={opt}
                  onClick={() => setPrivacy({ allowMessagesFrom: opt })}
                  className={`flex-1 py-2 rounded-full text-xs font-semibold capitalize transition-colors ${privacy.allowMessagesFrom === opt ? 'bg-brand-purple text-white' : 'text-brand-inkLight'}`}
                >
                  {opt === 'everyone' ? 'Anyone' : 'Only people I follow back'}
                </button>
              ))}
            </div>
          </div>
          <div className="pt-3 border-t border-brand-purple/5">
            <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide mb-2">Age-appropriate controls</p>
            <p className="text-sm text-brand-ink">Kid accounts are always private-by-default, see Family Only audiences first, and cannot be found in public search. These protections cannot be switched off on a child account.</p>
          </div>
          <p className="text-[11px] text-brand-inkLight">These preferences are saved to your profile and enforced across the app.</p>
        </div>
      </div>
    );
  }

  if (section === 'notif') {
    return (
      <div className="px-4 py-4 pb-8">
        <SectionHeader title="Notification Settings" onBack={back} />
        <div className="bg-white rounded-3xl shadow-card p-5 space-y-4">
          <p className="text-sm text-brand-ink">In-app notifications are always on for messages, likes, comments, follows and family invitations. Push notifications to your phone arrive with the mobile release.</p>
        </div>
      </div>
    );
  }

  if (section === 'password') {
    return (
      <div className="px-4 py-4 pb-8">
        <SectionHeader title="Change Password" onBack={back} />
        <div className="bg-white rounded-3xl shadow-card p-5 space-y-4">
          {(['current', 'next', 'confirm'] as const).map((f) => (
            <div key={f}>
              <label className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide">
                {f === 'current' ? 'Current password' : f === 'next' ? 'New password' : 'Confirm new password'}
              </label>
              <input
                type="password"
                value={pw[f]}
                onChange={(e) => setPw({ ...pw, [f]: e.target.value })}
                className="mt-1 w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30"
              />
            </div>
          ))}
          {pwMsg && <p className={`text-sm px-4 py-2.5 rounded-xl ${pwMsg.startsWith('Password') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{pwMsg}</p>}
          <button
            onClick={() => {
              if (!pw.current || !pw.next) { setPwMsg('Fill in all fields.'); return; }
              if (pw.next.length < 6) { setPwMsg('New password must be at least 6 characters.'); return; }
              if (pw.next !== pw.confirm) { setPwMsg('Passwords do not match.'); return; }
              setPwMsg('Password updated (demo). In production this is handled by secure authentication.');
              setPw({ current: '', next: '', confirm: '' });
            }}
            className="w-full bg-brand-purple text-white font-semibold py-3 rounded-2xl text-sm hover:bg-brand-purple-dark transition-colors"
          >
            Update Password
          </button>
        </div>
      </div>
    );
  }

  if (section === 'blocked') {
    return (
      <div className="px-4 py-4 pb-8">
        <SectionHeader title="Blocked Accounts" onBack={back} />
        <div className="bg-white rounded-3xl shadow-card p-5">
          {state.blockedUserIds.length === 0 ? (
            <p className="text-sm text-brand-inkLight py-2">You have not blocked anyone. Block accounts from any profile or post menu.</p>
          ) : (
            state.blockedUserIds.map((id) => {
              const u = userById(id);
              return (
                <div key={id} className="flex items-center justify-between py-3 border-b border-brand-purple/5 last:border-0">
                  <div className="flex items-center gap-3">
                    <Avatar src={u?.avatar} name={u?.name || 'Unknown'} size="w-10 h-10" />
                    <div>
                      <p className="text-sm font-semibold text-brand-ink">{u?.name || 'Unknown account'}</p>
                      <p className="text-[11px] text-brand-inkLight">{u ? `@${u.username} · Blocked` : 'Blocked'}</p>
                    </div>
                  </div>
                  <button onClick={() => unblockUser(id)} className="text-xs font-semibold text-brand-purple px-3 py-1.5 rounded-full bg-brand-purple-soft">Unblock</button>
                </div>
              );
            })
          )}
          <p className="text-[11px] text-brand-inkLight mt-3">Blocked accounts cannot see your posts, message you, or find you in search.</p>
        </div>
      </div>
    );
  }

  if (section === 'reports') {
    return (
      <div className="px-4 py-4 pb-8">
        <SectionHeader title="My Reports" onBack={back} />
        <div className="bg-white rounded-3xl shadow-card p-5">
          {state.reports.length === 0 ? (
            <p className="text-sm text-brand-inkLight py-2">You have not reported any content. Reports you file appear here with their review status.</p>
          ) : (
            <div className="space-y-3">
              {state.reports.map((r) => (
                <div key={r.id} className="bg-surface rounded-2xl p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-brand-ink">{r.reason}</p>
                    <span className="text-[10px] font-semibold bg-brand-orange-soft text-brand-orange-dark px-2 py-0.5 rounded-full capitalize">{r.status}</span>
                  </div>
                  <p className="text-[11px] text-brand-inkLight mt-1 capitalize">{r.targetType} · reported {timeAgo(r.createdAt)}</p>
                  {r.details && <p className="text-xs text-brand-inkLight mt-1">{r.details}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (section === 'help') {
    return (
      <div className="px-4 py-4 pb-8">
        <SectionHeader title="Help Centre" onBack={back} />
        <div className="space-y-3">
          {[
            { q: 'How do I add family members to a Family Room?', a: 'Open any Family Room and tap the members count. From there you can invite family members by username.' },
            { q: 'Are my children safe on JAMII ONE?', a: 'Child accounts have private-by-default profiles, restricted audiences, and cannot be found in public search. See Privacy Settings.' },
            { q: 'How does Send Love work?', a: 'Send Love is currently a demonstration. No money moves and no bank details are collected.' },
            { q: 'How do I change the app language?', a: 'JAMII ONE supports English and Kiswahili. Language settings arrive with the next release.' },
          ].map((f) => <FaqItem key={f.q} q={f.q} a={f.a} />)}
        </div>
      </div>
    );
  }

  if (about) {
    return (
      <div className="px-4 py-4 pb-8">
        <SectionHeader title="About JAMII ONE" onBack={() => setAbout(false)} />
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-brand-purple to-brand-purple-dark rounded-3xl p-6 text-white text-center">
            <p className="font-display font-extrabold text-3xl">JAMII ONE</p>
            <p className="text-sm text-white/80 mt-2 italic">One App For All Ages. One Family Across The World.</p>
          </div>
          <div className="bg-white rounded-3xl shadow-card p-5">
            <p className="text-sm text-brand-ink leading-relaxed">
              JAMII ONE connects children, parents, grandparents, extended families, friends, and Africans living in the diaspora in one safe digital space.
            </p>
            <p className="text-sm text-brand-ink leading-relaxed mt-3">
              It is a digital home where a grandmother in Eldoret can share a story with her grandson in London, where a family celebrates across continents, and where African culture is preserved for the next generation.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              {[['One App', 'All ages'], ['One Family', 'Across the world'], ['One World', 'United']].map(([a, b]) => (
                <div key={a} className="bg-brand-purple-soft rounded-2xl p-3">
                  <p className="text-xs font-bold text-brand-purple">{a}</p>
                  <p className="text-[10px] text-brand-inkLight">{b}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-3xl shadow-card p-5">
            <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide mb-2">Version</p>
            <p className="text-sm text-brand-ink">JAMII ONE 1.0.0 · Demo build</p>
            <div className="mt-3 flex items-center gap-2">
              <DemoBadge />
              <p className="text-[11px] text-brand-inkLight">This build stores data on this device only.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-4 pb-8">
      <button onClick={() => nav(-1)} className="p-2 -ml-2 text-brand-ink mb-3" aria-label="Back"><ArrowLeft size={22} /></button>
      <h1 className="font-display font-bold text-xl mb-4">Settings</h1>

      <div className="bg-white rounded-3xl shadow-card overflow-hidden mb-4">
        {[
          { icon: User, label: 'Edit Account', action: () => setSection('account') },
          { icon: Shield, label: 'Privacy Settings', action: () => setSection('privacy') },
          { icon: Bell, label: 'Notification Settings', action: () => setSection('notif') },
          { icon: Lock, label: 'Change Password', action: () => setSection('password') },
          { icon: Ban, label: 'Blocked Accounts', action: () => setSection('blocked') },
          { icon: ShieldCheck, label: 'My Reports & Moderation', action: () => setSection('reports') },
          { icon: HelpCircle, label: 'Help Centre', action: () => setSection('help') },
          { icon: Info, label: 'About JAMII ONE', action: () => setAbout(true) },
        ].map(({ icon: Icon, label, action }, i, arr) => (
          <button key={label} onClick={action} className={`w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-brand-purple-soft/50 transition-colors ${i < arr.length - 1 ? 'border-b border-brand-purple/5' : ''}`}>
            <Icon size={19} className="text-brand-purple" />
            <span className="flex-1 text-sm font-medium text-brand-ink">{label}</span>
            <ChevronRight size={17} className="text-brand-inkLight" />
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-card p-5 mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-brand-ink">Reset demo data</p>
            <p className="text-[11px] text-brand-inkLight mt-0.5">Restores the original demo posts, messages and profiles on this device.</p>
          </div>
          <button onClick={() => setConfirmReset(true)} aria-label="Reset demo data" className="p-2.5 rounded-full bg-brand-orange-soft text-brand-orange-dark">
            <RotateCcw size={18} />
          </button>
        </div>
      </div>

      <button onClick={() => setConfirmLogout(true)} className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 font-semibold py-3.5 rounded-2xl text-sm hover:bg-red-100 transition-colors">
        <LogOut size={17} /> Log Out
      </button>

      {confirmReset && (
        <ConfirmSheet
          title="Reset demo data?"
          body="All your demo posts, messages, likes and profile edits on this device will be replaced with the original demo content."
          confirmLabel="Reset"
          onCancel={() => setConfirmReset(false)}
          onConfirm={() => { resetDemo(); setConfirmReset(false); nav('/'); }}
        />
      )}
      {confirmLogout && (
        <ConfirmSheet
          title="Log out?"
          body="In this demo build your session stays on this device. Signing in with an account arrives with the live backend."
          confirmLabel="Log Out"
          onCancel={() => setConfirmLogout(false)}
          onConfirm={() => { setConfirmLogout(false); nav('/'); }}
        />
      )}
    </div>
  );
}

function SectionHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <button onClick={onBack} className="p-2 -ml-2 text-brand-ink" aria-label="Back"><ArrowLeft size={22} /></button>
      <h1 className="font-display font-bold text-lg">{title}</h1>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-white rounded-3xl shadow-card overflow-hidden">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-4 text-left">
        <span className="text-sm font-semibold text-brand-ink pr-3">{q}</span>
        <ChevronRight size={17} className={`text-brand-inkLight transition-transform ${open ? 'rotate-90' : ''}`} />
      </button>
      {open && <p className="px-4 pb-4 text-sm text-brand-inkLight leading-relaxed">{a}</p>}
    </div>
  );
}

function ConfirmSheet({ title, body, confirmLabel, onCancel, onConfirm }: { title: string; body: string; confirmLabel: string; onCancel: () => void; onConfirm: () => void }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-6" onClick={onCancel}>
      <div className="bg-white rounded-3xl p-5 max-w-xs w-full animate-popIn" onClick={(e) => e.stopPropagation()}>
        <p className="font-display font-bold text-lg text-brand-ink">{title}</p>
        <p className="text-sm text-brand-inkLight mt-2 leading-relaxed">{body}</p>
        <div className="flex gap-3 mt-5">
          <button onClick={onCancel} className="flex-1 py-3 rounded-xl bg-surface text-sm font-semibold text-brand-ink">Cancel</button>
          <button onClick={onConfirm} className="flex-1 py-3 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors">{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}
