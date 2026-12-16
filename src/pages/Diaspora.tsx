import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Video, Heart, GraduationCap, ChevronRight, Globe, Check, Mic, MicOff, Camera, VideoOff, Phone, Send, Search as SearchIcon, BadgeCheck, UserPlus, MessageCircle } from 'lucide-react';
import { useStore } from '../store';
import { Avatar, ImageWithFallback, DemoBadge } from '../components/ui';
import type { Course } from '../types';

type View = 'home' | 'community' | 'live' | 'send' | 'school';

export default function Diaspora() {
  const nav = useNavigate();
  const { state, userById, toggleCommunityMembership, likeCommunityPost, addCommunityPost, createConversation, toggleFollow } = useStore();
  const [view, setView] = useState<View>('home');
  const [activeCommunity, setActiveCommunity] = useState<string | null>(null);
  const [postText, setPostText] = useState('');
  const [sent, setSent] = useState(false);

  // Send Love form
  const [recipient, setRecipient] = useState('');
  const [country, setCountry] = useState('Kenya');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('KES');
  const [message, setMessage] = useState('');
  const [sendError, setSendError] = useState('');

  // Home Live demo state
  const [inCall, setInCall] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [course, setCourse] = useState<Course | null>(null);
  const [memberQuery, setMemberQuery] = useState('');

  const community = state.communities.find((c) => c.id === activeCommunity);

  const sendLove = () => {
    if (!recipient.trim() || !amount || Number(amount) <= 0) {
      setSendError('Please enter a recipient name and an amount greater than zero.');
      return;
    }
    setSendError('');
    setSent(true);
  };

  const back = () => {
    if (course) { setCourse(null); return; }
    if (view === 'community') { setView('home'); setActiveCommunity(null); return; }
    setView('home');
  };

  if (view === 'live') {
    return (
      <div className="pb-8">
        <div className="flex items-center gap-3 px-4 py-4">
          <button onClick={() => setView('home')} className="p-2 -ml-2 text-brand-ink" aria-label="Back"><ArrowLeft size={22} /></button>
          <h1 className="font-display font-bold text-lg">Home Live</h1>
          <DemoBadge />
        </div>
        {!inCall ? (
          <div className="px-4">
            <div className="bg-gradient-to-br from-brand-purple to-brand-purple-dark rounded-3xl p-6 text-white text-center">
              <Video size={40} className="mx-auto mb-3" />
              <h2 className="font-display font-bold text-xl">Feel closer to home</h2>
              <p className="text-sm text-white/70 mt-2">Join a live video room with your family back home. See their faces, hear their voices, share the moment.</p>
              <button onClick={() => setInCall(true)} className="mt-5 bg-brand-orange text-white font-bold px-8 py-3.5 rounded-full text-sm hover:bg-brand-orange-dark transition-colors">Join Live Room</button>
            </div>
            <div className="mt-4 bg-white rounded-3xl p-4 shadow-card">
              <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide mb-2">How it works</p>
              <p className="text-sm text-brand-ink leading-relaxed">When connected to our live backend, JAMII ONE uses a secure video provider for real calls. This demo shows the interface with simulated participants.</p>
            </div>
          </div>
        ) : (
          <div className="px-4">
            <div className="bg-brand-ink rounded-3xl overflow-hidden">
              <div className="aspect-[3/4] relative bg-gradient-to-br from-gray-800 to-black">
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="flex items-center gap-1.5 bg-red-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> LIVE
                  </span>
                  <span className="text-white/70 text-[11px]">Family call · 04:32</span>
                </div>
                {/* Remote participants */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <Avatar src={userById('u2')?.avatar} name="Grandma Mary" size="w-28 h-28" ring />
                  <p className="text-white font-semibold mt-3">Grandma Mary</p>
                  <p className="text-white/60 text-xs">Eldoret, Kenya</p>
                  {camOn && <div className="mt-3 w-20 h-14 bg-brand-purple/40 rounded-lg flex items-center justify-center"><Camera size={18} className="text-white/60" /></div>}
                </div>
                {/* Self view */}
                <div className="absolute bottom-4 right-4 w-24 h-32 bg-gray-700 rounded-2xl flex flex-col items-center justify-center border-2 border-white/20">
                  <Avatar src={userById('u1')?.avatar} name="You" size="w-12 h-12" />
                  <p className="text-white text-[10px] mt-1">You</p>
                  {!camOn && <Camera size={16} className="text-white/50 mt-1" />}
                </div>
                <div className="absolute top-4 right-4 flex -space-x-2">
                  {['u5', 'u7'].map((id) => {
                    const u = userById(id);
                    return u ? <Avatar key={id} src={u.avatar} name={u.name} size="w-8 h-8" /> : null;
                  })}
                </div>
              </div>
              <div className="flex items-center justify-center gap-4 py-5 bg-black">
                <button onClick={() => setMicOn(!micOn)} aria-label={micOn ? 'Mute microphone' : 'Unmute microphone'} className={`w-13 h-13 p-3.5 rounded-full flex items-center justify-center transition-colors ${micOn ? 'bg-white/15 text-white' : 'bg-red-500 text-white'}`}>
                  {micOn ? <Mic size={22} /> : <MicOff size={22} />}
                </button>
                <button onClick={() => setCamOn(!camOn)} aria-label={camOn ? 'Turn camera off' : 'Turn camera on'} className={`p-3.5 rounded-full flex items-center justify-center transition-colors ${camOn ? 'bg-white/15 text-white' : 'bg-red-500 text-white'}`}>
                  {camOn ? <Video size={22} /> : <VideoOff size={22} />}
                </button>
                <button onClick={() => setInCall(false)} aria-label="Leave call" className="p-3.5 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors">
                  <Phone size={22} className="rotate-[135deg]" />
                </button>
              </div>
            </div>
            <p className="text-[11px] text-brand-inkLight text-center mt-3 px-6">Demo call with simulated participants. Real video calling requires a configured video provider.</p>
          </div>
        )}
      </div>
    );
  }

  if (view === 'send' && !sent) {
    return (
      <div className="pb-8">
        <div className="flex items-center gap-3 px-4 py-4">
          <button onClick={() => setView('home')} className="p-2 -ml-2 text-brand-ink" aria-label="Back"><ArrowLeft size={22} /></button>
          <h1 className="font-display font-bold text-lg">Send Love</h1>
          <DemoBadge />
        </div>
        <div className="px-4 space-y-4">
          <div className="bg-gradient-to-br from-brand-orange to-brand-orange-dark rounded-3xl p-5 text-white">
            <Heart size={28} className="mb-2" />
            <h2 className="font-display font-bold text-xl">Support the ones you love</h2>
            <p className="text-xs text-white/80 mt-1">This is a demonstration. No real money moves and no bank details are collected.</p>
          </div>
          <div className="bg-white rounded-3xl shadow-card p-4 space-y-4">
            <div>
              <label className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide">Recipient</label>
              <input value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="e.g. Grandma Mary" className="mt-1 w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
            </div>
            <div>
              <label className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide">Country</label>
              <select value={country} onChange={(e) => setCountry(e.target.value)} className="mt-1 w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none">
                {['Kenya', 'Uganda', 'Tanzania', 'Nigeria', 'Ghana'].map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide">Amount</label>
                <input type="number" min="1" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="0.00" className="mt-1 w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
              </div>
              <div className="w-28">
                <label className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide">Currency</label>
                <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="mt-1 w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none">
                  {['KES', 'USD', 'GBP', 'EUR', 'AED'].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide">Personal message</label>
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={2} placeholder="This is for Sunday dinner. I love you all!" className="mt-1 w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30 resize-none" />
            </div>
            {sendError && <p className="text-sm text-red-600 bg-red-50 px-4 py-2.5 rounded-xl">{sendError}</p>}
            <button onClick={sendLove} className="w-full bg-brand-orange text-white font-semibold py-3.5 rounded-2xl hover:bg-brand-orange-dark transition-colors">Send Love</button>
          </div>
          <p className="text-[11px] text-brand-inkLight text-center px-6">Architecture note: when a payment provider is connected, this form hands off to a secure checkout and never touches card details directly.</p>
        </div>
      </div>
    );
  }

  if (view === 'send' && sent) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-6 text-center animate-fadeUp">
        <div className="w-20 h-20 rounded-full bg-brand-orange-soft flex items-center justify-center mb-4">
          <Heart size={36} className="text-brand-orange" fill="currentColor" />
        </div>
        <h2 className="font-display font-bold text-2xl text-brand-ink">Love sent!</h2>
        <p className="text-sm text-brand-inkLight mt-2 max-w-xs">
          {recipient} in {country} will receive {currency} {amount}. {message && `"${message}"`}
        </p>
        <div className="mt-4 bg-brand-purple-soft rounded-2xl px-5 py-3">
          <p className="text-xs text-brand-purple font-medium">Demo transaction — no real money was transferred.</p>
        </div>
        <button onClick={() => { setSent(false); setView('home'); }} className="mt-6 bg-brand-purple text-white font-semibold px-8 py-3 rounded-full text-sm hover:bg-brand-purple-dark transition-colors">Done</button>
      </div>
    );
  }

  if (view === 'school') {
    if (course) {
      return (
        <div className="pb-8">
          <div className="flex items-center gap-3 px-4 py-4">
            <button onClick={() => setCourse(null)} className="p-2 -ml-2 text-brand-ink" aria-label="Back"><ArrowLeft size={22} /></button>
            <h1 className="font-display font-bold text-lg truncate">{course.title}</h1>
          </div>
          <div className="px-4 space-y-4">
            <ImageWithFallback src={course.image} alt={course.title} className="w-full h-40 object-cover rounded-3xl" />
            <div className="bg-white rounded-3xl shadow-card p-4">
              <p className="text-sm text-brand-ink leading-relaxed">{course.description}</p>
              <p className="text-xs text-brand-inkLight mt-2">Taught by {course.instructor}</p>
              <div className="mt-3">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-brand-inkLight">Progress</span>
                  <span className="font-semibold text-brand-purple">{course.progress}%</span>
                </div>
                <div className="h-2 bg-brand-purple-soft rounded-full overflow-hidden">
                  <div className="h-full bg-brand-orange transition-all duration-500" style={{ width: `${course.progress}%` }} />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-3xl shadow-card p-4">
              <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide mb-3">Lessons</p>
              <div className="space-y-2">
                {course.lessons.map((lesson, i) => {
                  const done = (i + 1) / course.lessons.length * 100 <= course.progress;
                  return (
                    <button
                      key={lesson}
                      onClick={() => {
                        const newState = state.courses.find((c) => c.id === course.id);
                        if (!newState) return;
                        const per = 100 / newState.lessons.length;
                        const newProgress = done ? Math.max(0, i * per) : Math.min(100, (i + 1) * per);
                        setCourse({ ...course, progress: newProgress });
                      }}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-brand-purple-soft/60 transition-colors text-left"
                    >
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${done ? 'bg-green-100 text-green-700' : 'bg-brand-purple-soft text-brand-purple'}`}>{done ? <Check size={13} /> : i + 1}</span>
                      <span className="flex-1 text-sm text-brand-ink font-medium">{lesson}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      );
    }
    return (
      <div className="pb-8">
        <div className="flex items-center gap-3 px-4 py-4">
          <button onClick={() => setView('home')} className="p-2 -ml-2 text-brand-ink" aria-label="Back"><ArrowLeft size={22} /></button>
          <h1 className="font-display font-bold text-lg">Culture School</h1>
        </div>
        <div className="px-4 space-y-3">
          <p className="text-sm text-brand-inkLight">Learn from elders and experts. Language, history, cooking, and the wisdom of our people.</p>
          {state.courses.map((c) => (
            <div key={c.id} className="bg-white rounded-3xl shadow-card overflow-hidden">
              <div className="flex gap-4 p-4">
                <ImageWithFallback src={c.image} alt={c.title} className="w-24 h-24 rounded-2xl object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-brand-ink">{c.title}</p>
                  <p className="text-xs text-brand-inkLight line-clamp-2 mt-0.5">{c.description}</p>
                  <p className="text-[11px] text-brand-purple font-medium mt-1">{c.instructor} · {c.lessons.length} lessons</p>
                  <div className="mt-2">
                    <div className="h-1.5 bg-brand-purple-soft rounded-full overflow-hidden">
                      <div className="h-full bg-brand-orange" style={{ width: `${c.progress}%` }} />
                    </div>
                  </div>
                </div>
              </div>
              <button onClick={() => setCourse(c)} className="w-full bg-brand-purple-soft text-brand-purple font-semibold py-3 text-sm hover:bg-brand-purple hover:text-white transition-colors">
                {c.progress > 0 ? 'Continue Learning' : 'Start Learning'}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (view === 'community' && community) {
    const isJoined = state.joinedCommunities.includes(community.id);
    const communityMembers = state.users
      .filter((u) => u.id !== state.currentUserId && !state.blockedUserIds.includes(u.id))
      .filter((u) => !memberQuery.trim() || u.name.toLowerCase().includes(memberQuery.toLowerCase()) || u.location.toLowerCase().includes(memberQuery.toLowerCase()));
    return (
      <div className="pb-8">
        <div className="relative">
          <ImageWithFallback src={community.image} alt={community.name} className="w-full h-36 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
          <button onClick={back} className="absolute top-4 left-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur flex items-center justify-center text-white" aria-label="Back">
            <ArrowLeft size={20} />
          </button>
          <div className="absolute bottom-3 left-4 right-4">
            <h1 className="font-display font-bold text-xl text-white">{community.name}</h1>
            <p className="text-xs text-white/70 flex items-center gap-1"><Users size={11} />{community.members.toLocaleString()} members</p>
          </div>
        </div>

        <div className="px-4 pt-4 space-y-4">
          <button
            onClick={() => toggleCommunityMembership(community.id)}
            className={`w-full font-semibold py-3 rounded-2xl text-sm transition-colors ${isJoined ? 'bg-green-50 text-green-700' : 'bg-brand-purple text-white hover:bg-brand-purple-dark'}`}
          >
            {isJoined ? 'Joined' : 'Join Community'}
          </button>

          {/* Global member directory for this community */}
          <div className="bg-white rounded-3xl shadow-card p-4">
            <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide mb-3">Members worldwide</p>
            <div className="flex items-center gap-2 bg-surface rounded-full px-4 py-2.5 mb-3">
              <SearchIcon size={15} className="text-brand-inkLight" />
              <input value={memberQuery} onChange={(e) => setMemberQuery(e.target.value)} placeholder="Search members by name or city..." className="flex-1 bg-transparent text-sm outline-none" />
            </div>
            {communityMembers.length === 0 ? (
              <p className="text-sm text-brand-inkLight py-2">No members match your search.</p>
            ) : (
              <div className="space-y-1 max-h-72 overflow-y-auto">
                {communityMembers.slice(0, 8).map((u) => (
                  <div key={u.id} className="flex items-center gap-3 p-2 rounded-xl hover:bg-brand-purple-soft/50 transition-colors">
                    <Link to={`/profile/${u.id}`}><Avatar src={u.avatar} name={u.name} size="w-10 h-10" /></Link>
                    <div className="flex-1 min-w-0">
                      <Link to={`/profile/${u.id}`} className="flex items-center gap-1">
                        <p className="text-sm font-semibold text-brand-ink truncate">{u.name}</p>
                        {u.verified && <BadgeCheck size={13} className="text-brand-purple shrink-0" />}
                      </Link>
                      <p className="text-[11px] text-brand-inkLight truncate">{u.location}</p>
                    </div>
                    <button
                      onClick={() => toggleFollow(u.id)}
                      aria-label={state.following.includes(u.id) ? `Unfollow ${u.name}` : `Follow ${u.name}`}
                      className={`p-2 rounded-full transition-colors ${state.following.includes(u.id) ? 'text-brand-purple bg-brand-purple-soft' : 'text-brand-inkLight hover:bg-brand-purple-soft/60'}`}
                    >
                      <UserPlus size={16} />
                    </button>
                    <button
                      onClick={() => { const cid = createConversation(u.id); nav(`/messages/${cid}`); }}
                      aria-label={`Message ${u.name}`}
                      className="p-2 rounded-full text-brand-inkLight hover:bg-brand-purple-soft/60 transition-colors"
                    >
                      <MessageCircle size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {community.announcements.length > 0 && (
            <div className="bg-brand-orange-soft rounded-3xl p-4">
              <p className="text-xs font-semibold text-brand-orange-dark uppercase tracking-wide mb-2">Announcements</p>
              {community.announcements.map((a) => (
                <p key={a} className="text-sm text-brand-ink py-1 flex items-start gap-2"><span className="text-brand-orange mt-0.5">•</span>{a}</p>
              ))}
            </div>
          )}

          <div className="bg-white rounded-3xl shadow-card p-4">
            <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide mb-3">Community Chat</p>
            <div className="space-y-3 mb-4">
              {community.posts.map((p) => {
                const u = userById(p.userId);
                return (
                  <div key={p.id} className="flex gap-3">
                    <Avatar src={u?.avatar} name={u?.name || ''} size="w-9 h-9" />
                    <div className="flex-1">
                      <div className="bg-surface rounded-2xl px-4 py-2.5">
                        <p className="text-xs font-semibold text-brand-purple">{u?.name}</p>
                        <p className="text-sm text-brand-ink">{p.text}</p>
                      </div>
                      <div className="flex items-center gap-3 mt-1 ml-1">
                        <button onClick={() => likeCommunityPost(community.id, p.id)} className={`flex items-center gap-1 text-xs ${p.likedByMe ? 'text-red-500' : 'text-brand-inkLight'}`}>
                          <Heart size={13} fill={p.likedByMe ? 'currentColor' : 'none'} /> {p.likes}
                        </button>
                        <span className="text-[10px] text-brand-inkLight">{new Date(p.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {isJoined && (
              <form onSubmit={(e) => { e.preventDefault(); if (postText.trim()) { addCommunityPost(community.id, postText.trim()); setPostText(''); } }} className="flex gap-2">
                <input value={postText} onChange={(e) => setPostText(e.target.value)} placeholder="Share with the community..." className="flex-1 bg-surface rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
                <button type="submit" className="bg-brand-purple text-white px-4 rounded-full"><Send size={16} /></button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-8">
      <div className="flex items-center gap-3 px-4 py-4">
        {view !== 'home' && <button onClick={back} className="p-2 -ml-2 text-brand-ink" aria-label="Back"><ArrowLeft size={22} /></button>}
        <div className="flex-1">
          <h1 className="font-display font-bold text-xl">Diaspora Village</h1>
          <p className="text-xs text-brand-inkLight italic">No matter where life takes you, home is always one click away.</p>
        </div>
        <Globe size={26} className="text-brand-purple" />
      </div>

      <div className="px-4 space-y-4">
        {/* Feature cards */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Video, label: 'Home Live', desc: 'Video call home', action: () => setView('live'), color: 'from-brand-purple to-brand-purple-dark' },
            { icon: Heart, label: 'Send Love', desc: 'Demo transfers', action: () => { setView('send'); setSent(false); }, color: 'from-brand-orange to-brand-orange-dark' },
            { icon: GraduationCap, label: 'Culture School', desc: 'Learn & preserve', action: () => setView('school'), color: 'from-brand-purple-light to-brand-purple' },
          ].map(({ icon: Icon, label, desc, action, color }) => (
            <button key={label} onClick={action} className={`bg-gradient-to-br ${color} rounded-3xl p-4 text-white text-left hover:scale-[1.02] transition-transform`}>
              <Icon size={24} className="mb-2" />
              <p className="font-semibold text-sm">{label}</p>
              <p className="text-[11px] text-white/70">{desc}</p>
            </button>
          ))}
        </div>

        {/* Community rooms */}
        <div>
          <h2 className="font-display font-bold text-lg text-brand-ink mb-3">Community Rooms</h2>
          <div className="space-y-3">
            {state.communities.map((c) => {
              const isJoined = state.joinedCommunities.includes(c.id);
              return (
                <button key={c.id} onClick={() => { setActiveCommunity(c.id); setView('community'); }} className="w-full bg-white rounded-3xl shadow-card overflow-hidden text-left hover:shadow-soft transition-shadow">
                  <div className="flex items-center gap-4 p-4">
                    <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0">
                      <ImageWithFallback src={c.image} alt={c.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-brand-ink">{c.name}</p>
                      <p className="text-xs text-brand-inkLight truncate">{c.description}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] text-brand-inkLight">{c.members.toLocaleString()} members</span>
                        {isJoined && (
                          <span className="text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-semibold flex items-center gap-0.5">
                            <Check size={9} /> Joined
                          </span>
                        )}
                      </div>
                    </div>
                    <ChevronRight size={18} className="text-brand-inkLight shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2 px-1 pt-2">
          <DemoBadge />
          <p className="text-[11px] text-brand-inkLight">Community chats sync live when connected to the backend.</p>
        </div>
      </div>
    </div>
  );
}
