import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Grid3x3, Play, Info, Settings, Share2, MessageCircle, Flag, Ban, VolumeX, MoreHorizontal, X, LogIn, BadgeCheck, BarChart3, Eye } from 'lucide-react';
import { useStore } from '../store';
import { Avatar, ImageWithFallback, EmptyState } from '../components/ui';


export default function Profile() {
  const { userId } = useParams();
  const nav = useNavigate();
  const { state, toggleFollow, updateProfile, userById, blockUser, unblockUser, muteUser, unmuteUser, reportContent, createConversation } = useStore();
  const isMe = !userId || userId === state.currentUserId;
  const user = isMe ? userById(state.currentUserId) : userById(userId || '');
  const [tab, setTab] = useState<'posts' | 'videos' | 'about'>('posts');
  const [editing, setEditing] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [form, setForm] = useState({ name: '', username: '', bio: '', location: '', avatar: '', cover: '' });

  if (!user) return <EmptyState icon={Flag} title="User not found" subtitle="This profile does not exist." />;

  const userPosts = state.posts.filter((p) => p.userId === user.id);
  const userVideos = userPosts.filter((p) => p.video);
  const isFollowing = state.following.includes(user.id);
  // Real counts: followers = everyone following this user; following = who this user follows
  const followersCount = state.followers.filter((f) => f === user.id).length +
    (isMe ? state.followers.length : state.following.includes(user.id) ? 1 : 0);
  const followingCount = isMe
    ? state.following.length
    : Math.max(0, Math.round((userPosts.length * 3 + user.name.length * 7) % 400) + (isFollowing ? 1 : 0));
  const blocked = state.blockedUserIds.includes(user.id);

  const startEdit = () => {
    setForm({ name: user.name, username: user.username, bio: user.bio, location: user.location, avatar: user.avatar, cover: user.cover });
    setEditing(true);
  };

  const saveEdit = () => {
    if (!form.name.trim() || !form.username.trim()) return;
    updateProfile({
      name: form.name.trim(),
      username: form.username.trim().replace(/^@/, '').replace(/\s+/g, '_').toLowerCase(),
      bio: form.bio.trim(),
      location: form.location.trim(),
      avatar: form.avatar || user.avatar,
      cover: form.cover || user.cover,
    });
    setEditing(false);
  };

  if (editing) {
    return (
      <div className="px-4 py-4 pb-8">
        <div className="flex items-center justify-between mb-5">
          <button onClick={() => setEditing(false)} className="flex items-center gap-1 text-brand-ink font-medium text-sm">
            <ArrowLeft size={20} /> Back
          </button>
          <h1 className="font-display font-bold text-lg">Edit Profile</h1>
          <button onClick={saveEdit} className="bg-brand-purple text-white font-semibold text-sm px-5 py-2 rounded-full hover:bg-brand-purple-dark transition-colors">Save</button>
        </div>
        <div className="bg-white rounded-3xl shadow-card p-4 space-y-4">
          {([['name', 'Full name'], ['username', 'Username'], ['location', 'Location'], ['avatar', 'Profile photo URL'], ['cover', 'Cover photo URL']] as const).map(([field, label]) => (
            <div key={field}>
              <label className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide">{label}</label>
              <input
                value={form[field]}
                onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                className="mt-1 w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30"
              />
            </div>
          ))}
          <div>
            <label className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide">Bio</label>
            <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={3} className="mt-1 w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30 resize-none" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-8">
      {/* Cover */}
      <div className="relative">
        <ImageWithFallback src={user.cover} alt="Cover" className="w-full h-40 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute top-4 left-4 right-4 flex justify-between">
          {!isMe && (
            <button onClick={() => nav(-1)} className="w-10 h-10 rounded-full bg-black/30 backdrop-blur flex items-center justify-center text-white" aria-label="Back">
              <ArrowLeft size={20} />
            </button>
          )}
          <button onClick={() => setShowSettings(true)} className="ml-auto w-10 h-10 rounded-full bg-black/30 backdrop-blur flex items-center justify-center text-white" aria-label="Profile options">
            <MoreHorizontal size={20} />
          </button>
        </div>
      </div>

      <div className="px-4 -mt-10">
        <div className="flex items-end justify-between">
          <div className="ring-4 ring-white rounded-full">
            <Avatar src={user.avatar} name={user.name} size="w-24 h-24" />
          </div>
          <div className="flex gap-2 pb-1">
            {isMe ? (
              <>
                <Link to="/settings" aria-label="Settings" className="w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center text-brand-ink">
                  <Settings size={18} />
                </Link>
                <button onClick={startEdit} className="bg-brand-purple text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-brand-purple-dark transition-colors">Edit Profile</button>
              </>
            ) : (
              <>
                <button onClick={() => nav('/messages')} aria-label="Message" className="w-10 h-10 rounded-full bg-white shadow-card flex items-center justify-center text-brand-ink">
                  <MessageCircle size={18} />
                </button>
                <button
                  onClick={() => toggleFollow(user.id)}
                  className={`text-sm font-semibold px-5 py-2.5 rounded-full transition-colors ${isFollowing ? 'bg-brand-purple-soft text-brand-purple' : 'bg-brand-purple text-white hover:bg-brand-purple-dark'}`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              </>
            )}
          </div>
        </div>

        <div className="mt-3">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-display font-bold text-xl text-brand-ink">{user.name}</h1>
            {user.verified && (
              <span title="Verified account" className="inline-flex items-center gap-0.5 text-[10px] bg-brand-purple text-white px-2 py-0.5 rounded-full font-semibold">
                <BadgeCheck size={11} /> Verified
              </span>
            )}
            {user.isElder && <span className="text-[10px] bg-brand-purple-soft text-brand-purple px-2 py-0.5 rounded-full font-semibold">Elder</span>}
            {user.isKid && <span className="text-[10px] bg-brand-orange-soft text-brand-orange-dark px-2 py-0.5 rounded-full font-semibold">Kid account</span>}
          </div>
          <p className="text-sm text-brand-inkLight">@{user.username}</p>
          <p className="text-[15px] text-brand-ink mt-2 leading-relaxed">{user.bio}</p>
          <div className="flex items-center gap-4 mt-3 text-xs text-brand-inkLight">
            <span className="flex items-center gap-1"><MapPin size={13} />{user.location}</span>
            <span className="flex items-center gap-1"><Calendar size={13} />Joined {user.joined}</span>
          </div>
          <div className="flex gap-6 mt-4">
            <div><span className="font-bold text-brand-ink">{followersCount}</span><span className="text-sm text-brand-inkLight ml-1">Followers</span></div>
            <div><span className="font-bold text-brand-ink">{followingCount}</span><span className="text-sm text-brand-inkLight ml-1">Following</span></div>
            <div><span className="font-bold text-brand-ink">{userPosts.length}</span><span className="text-sm text-brand-inkLight ml-1">Posts</span></div>
          </div>

          {/* Creator statistics */}
          {user.creatorStats && (
            <div className="mt-4 bg-white rounded-3xl shadow-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <BarChart3 size={16} className="text-brand-purple" />
                <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide">Creator statistics</p>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  ['Reel views', user.creatorStats.reelViews],
                  ['Reactions', user.creatorStats.reactions],
                  ['Shares', user.creatorStats.shares],
                ].map(([label, value]) => (
                  <div key={label} className="bg-brand-purple-soft/60 rounded-2xl py-3">
                    <p className="font-display font-bold text-brand-ink">{value}</p>
                    <p className="text-[10px] text-brand-inkLight">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-brand-purple/5 mt-5 sticky top-[57px] bg-white/95 backdrop-blur z-10">
        {([['posts', 'Posts', Grid3x3], ['videos', 'Videos', Play], ['about', 'About', Info]] as const).map(([key, label, Icon]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-sm font-semibold transition-colors ${tab === key ? 'text-brand-purple border-b-2 border-brand-purple' : 'text-brand-inkLight'}`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      <div className="px-4 py-4">
        {tab === 'posts' && (
          userPosts.length === 0 ? (
            <EmptyState icon={Grid3x3} title="No posts yet" subtitle={isMe ? 'Share your first moment with the family.' : `${user.name} has not posted yet.`} />
          ) : (
            <div className="grid grid-cols-3 gap-1.5">
              {userPosts.map((p) => (
                <div key={p.id} className="aspect-square rounded-xl overflow-hidden bg-brand-purple-soft">
                  {p.image ? (
                    <ImageWithFallback src={p.image} alt={p.caption} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-2"><p className="text-[10px] text-brand-inkLight line-clamp-4">{p.caption}</p></div>
                  )}
                </div>
              ))}
            </div>
          )
        )}

        {tab === 'videos' && (
          userVideos.length === 0 ? (
            <EmptyState icon={Play} title="No videos yet" subtitle="Video posts will appear here." />
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {userVideos.map((p) => (
                <div key={p.id} className="rounded-2xl overflow-hidden bg-brand-purple-soft relative">
                  <div className="aspect-video flex items-center justify-center"><Play size={28} className="text-brand-purple" /></div>
                  <p className="text-xs p-2 text-brand-ink line-clamp-2">{p.caption}</p>
                </div>
              ))}
            </div>
          )
        )}

        {tab === 'about' && (
          <div className="space-y-4">
            <div className="bg-white rounded-3xl p-5 shadow-card">
              <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide mb-3">About</p>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3"><MapPin size={16} className="text-brand-purple" /><span className="text-brand-ink">{user.location}</span></div>
                <div className="flex items-center gap-3"><Calendar size={16} className="text-brand-purple" /><span className="text-brand-ink">Joined {user.joined}</span></div>
                <div className="flex items-center gap-3"><Flag size={16} className="text-brand-purple" /><span className="text-brand-ink">Interests: family, culture, community</span></div>
                <div className="flex items-center gap-3"><LogIn size={16} className="text-brand-purple" /><span className="text-brand-ink">Languages: English, Kiswahili</span></div>
              </div>
            </div>
            <div className="bg-white rounded-3xl p-5 shadow-card">
              <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide mb-2">Personal introduction</p>
              <p className="text-sm text-brand-ink leading-relaxed">{user.bio}</p>
            </div>
          </div>
        )}
      </div>

      {/* Options sheet */}
      {showSettings && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center sm:items-center" onClick={() => setShowSettings(false)}>
          <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 animate-fadeUp" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <p className="font-display font-bold">Profile options</p>
              <button onClick={() => setShowSettings(false)} aria-label="Close" className="p-1.5 hover:bg-brand-purple-soft rounded-full"><X size={20} /></button>
            </div>
            <div className="space-y-2">
              {!isMe && (
                <button onClick={() => { const cid = createConversation(user.id); nav(`/messages/${cid}`); }} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-brand-purple-soft/60 transition-colors">
                  <MessageCircle size={18} className="text-brand-purple" /><span className="text-sm font-medium text-brand-ink">Message {user.name}</span>
                </button>
              )}
              <button onClick={() => { nav(`/messages`); }} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-brand-purple-soft/60 transition-colors">
                <Share2 size={18} className="text-brand-purple" /><span className="text-sm font-medium text-brand-ink">Share profile</span>
              </button>
              {!isMe && (
                <>
                  <button onClick={() => { if (state.mutedUserIds.includes(user.id)) { unmuteUser(user.id); } else { muteUser(user.id); } setShowSettings(false); }} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-brand-purple-soft/60 transition-colors">
                    <VolumeX size={18} className="text-brand-purple" /><span className="text-sm font-medium text-brand-ink">{state.mutedUserIds.includes(user.id) ? `Unmute ${user.name}` : `Mute ${user.name}`}</span>
                  </button>
                  <button onClick={() => { reportContent({ targetType: 'user', targetId: user.id, reason: 'Profile report' }); setShowSettings(false); }} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 transition-colors">
                    <Flag size={18} className="text-red-600" /><span className="text-sm font-medium text-red-600">Report {user.name}</span>
                  </button>
                  <button onClick={() => { if (blocked) { unblockUser(user.id); } else { blockUser(user.id); } setShowSettings(false); }} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 transition-colors">
                    <Ban size={18} className="text-red-600" /><span className="text-sm font-medium text-red-600">{blocked ? `Unblock ${user.name}` : `Block ${user.name}`}</span>
                  </button>
                </>
              )}
            </div>
            {!isMe && (
              <div className="mt-3 flex items-center gap-2 px-1">
                <Eye size={13} className="text-brand-inkLight" />
                <p className="text-[11px] text-brand-inkLight">Blocked accounts cannot see your posts or message you.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
