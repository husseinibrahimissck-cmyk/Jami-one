import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, MessageCircle, Send, Bookmark, Music2, Play, Pause, Film, Users, X, Radio, Camera, Eye, MoreHorizontal } from 'lucide-react';
import { useStore } from '../store';
import { timeAgo, formatCount } from '../utils';
import { Avatar, ImageWithFallback, EmptyState, DemoBadge } from '../components/ui';
import type { Post } from '../types';

const REEL_SOUNDS = ['Traditional Mugithi Mix', 'Benga Classics', 'Gospel Hits Kenya', 'Ohangla Vibes', 'Chakacha Rhythm', 'Taarab Nights'];

// Poster art for demo reels. Real video files slot in with the storage backend.
const REEL_MEDIA = [
  'https://images.pexels.com/photos/30803489/pexels-photo-30803489.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/37548705/pexels-photo-37548705.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/27953752/pexels-photo-27953752.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/34309308/pexels-photo-34309308.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/17453658/pexels-photo-17453658.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  'https://images.pexels.com/photos/35199542/pexels-photo-35199542.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
];

function LiveSection() {
  const { state, userById } = useStore();
  const [goingLive, setGoingLive] = useState(false);
  const [viewers, setViewers] = useState(128);
  const [comments, setComments] = useState<{ id: string; user: string; text: string; avatar?: string }[]>([
    { id: 'l1', user: 'Grandma Mary', text: 'We can see you clearly!', avatar: state.users.find((u) => u.id === 'u2')?.avatar },
    { id: 'l2', user: 'Uncle Kevin', text: 'The sound is perfect from London!', avatar: state.users.find((u) => u.id === 'u3')?.avatar },
  ]);
  const [comment, setComment] = useState('');
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const me = userById(state.currentUserId);

  useEffect(() => {
    if (!goingLive) return;
    const t = setInterval(() => setViewers((v) => v + Math.floor(Math.random() * 7)), 3000);
    return () => clearInterval(t);
  }, [goingLive]);

  if (goingLive) {
    return (
      <div className="fixed inset-0 z-[60] bg-black flex flex-col">
        <div className="flex-1 relative overflow-hidden">
          <ImageWithFallback
            src="https://images.pexels.com/photos/4262170/pexels-photo-4262170.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt="Live"
            className="absolute inset-0 w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />

          <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-10">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 bg-red-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> LIVE
              </span>
              <span className="flex items-center gap-1 bg-black/40 backdrop-blur text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">
                <Eye size={11} /> {formatCount(viewers)}
              </span>
            </div>
            <button onClick={() => setGoingLive(false)} aria-label="Close live" className="w-9 h-9 bg-black/40 backdrop-blur rounded-full flex items-center justify-center text-white">
              <X size={18} />
            </button>
          </div>

          <div className="absolute top-16 left-4 z-10 flex items-center gap-2.5">
            <Avatar src={me?.avatar} name={me?.name || ''} size="w-11 h-11" ring />
            <div>
              <p className="text-white font-semibold text-sm drop-shadow">{me?.name}</p>
              <p className="text-white/70 text-[11px]">Hosting · Family Sunday Live</p>
            </div>
          </div>

          <div className="absolute top-16 right-4 z-10 w-24 h-32 rounded-2xl overflow-hidden border border-white/20 bg-gray-800">
            <ImageWithFallback src={state.users.find((u) => u.id === 'u2')?.avatar || ''} alt="Guest" className="w-full h-full object-cover" />
            <span className="absolute bottom-1 left-1 text-[9px] text-white bg-black/50 px-1.5 rounded">Grandma Mary</span>
          </div>

          <div className="absolute bottom-24 left-4 right-16 z-10 space-y-2 max-h-40 overflow-y-auto no-scrollbar">
            {comments.map((c) => (
              <div key={c.id} className="flex items-start gap-2 animate-fadeUp">
                {c.avatar ? <Avatar src={c.avatar} name={c.user} size="w-7 h-7" /> : <div className="w-7 h-7 rounded-full bg-white/20" />}
                <div className="bg-black/40 backdrop-blur rounded-2xl px-3 py-1.5">
                  <p className="text-[11px] font-semibold text-white/70">{c.user}</p>
                  <p className="text-sm text-white">{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 z-10" style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!comment.trim()) return;
                setComments((cs) => [...cs, { id: `lc-${Date.now()}`, user: me?.name || 'You', text: comment.trim(), avatar: me?.avatar }]);
                setComment('');
              }}
              className="flex gap-2 mb-3"
            >
              <input
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Say something nice..."
                className="flex-1 bg-black/40 backdrop-blur text-white placeholder:text-white/50 rounded-full px-4 py-2.5 text-sm outline-none border border-white/20"
              />
              <button type="submit" className="w-11 h-11 bg-brand-orange rounded-full flex items-center justify-center text-white" aria-label="Send live comment">
                <Send size={17} />
              </button>
            </form>
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setMicOn(!micOn)}
                aria-label={micOn ? 'Mute microphone' : 'Unmute microphone'}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${micOn ? 'bg-white/20 text-white' : 'bg-red-500 text-white'}`}
              >
                <Radio size={19} />
              </button>
              <button
                onClick={() => setCamOn(!camOn)}
                aria-label={camOn ? 'Turn camera off' : 'Turn camera on'}
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${camOn ? 'bg-white/20 text-white' : 'bg-red-500 text-white'}`}
              >
                <Camera size={19} />
              </button>
              <button onClick={() => setGoingLive(false)} className="px-6 py-3 bg-red-500 text-white font-bold rounded-full text-sm flex items-center gap-2">
                <X size={16} /> End Live
              </button>
            </div>
          </div>
        </div>
        <p className="text-white/40 text-[11px] text-center py-2 bg-black">Demo live room — real streaming needs a configured provider.</p>
      </div>
    );
  }

  return (
    <div className="px-4 pt-4">
      <div className="bg-gradient-to-br from-red-500 via-brand-orange to-brand-orange-dark rounded-3xl p-5 text-white relative overflow-hidden">
        <div className="absolute -right-6 -top-6 w-28 h-28 bg-white/10 rounded-full" />
        <div className="absolute -right-2 -bottom-8 w-20 h-20 bg-white/10 rounded-full" />
        <div className="flex items-center gap-2 mb-2 relative z-10">
          <Radio size={18} />
          <span className="text-xs font-bold uppercase tracking-wide">JAMII Live</span>
          <DemoBadge />
        </div>
        <h2 className="font-display font-bold text-xl relative z-10">Go live with the family</h2>
        <p className="text-xs text-white/85 mt-1 max-w-[240px] relative z-10">Share moments as they happen — Sunday dinner, a celebration, a visit home.</p>
        <button
          onClick={() => { setGoingLive(true); setViewers(128); }}
          className="mt-4 bg-white text-red-600 font-bold px-6 py-3 rounded-full text-sm flex items-center gap-2 hover:scale-[1.03] transition-transform relative z-10"
        >
          <Camera size={17} /> Go Live Now
        </button>
      </div>

      <p className="text-xs font-semibold text-brand-inkLight uppercase tracking-wide mt-5 mb-2 px-1">Live on Jamii</p>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
        {state.users.slice(1, 6).map((u) => (
          <div key={u.id} className="shrink-0 w-28">
            <div className="relative rounded-2xl overflow-hidden">
              <ImageWithFallback src={u.cover} alt={u.name} className="w-full aspect-[3/4] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <span className="absolute top-2 left-2 flex items-center gap-1 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                <span className="w-1 h-1 bg-white rounded-full animate-pulse" /> LIVE
              </span>
              <span className="absolute bottom-2 left-2 text-white text-[10px] font-semibold flex items-center gap-1"><Eye size={10} />{formatCount(200 + u.name.length * 37)}</span>
              <p className="absolute bottom-8 left-2 right-2 text-white text-xs font-semibold truncate">{u.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Reel({ post, sound, onComment }: { post: Post; sound: string; onComment: (p: Post) => void }) {
  const { state, toggleLike, toggleSave, userById, toggleFollow } = useStore();
  const [burst, setBurst] = useState(false);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const [bigHeart, setBigHeart] = useState(false);
  const lastTapRef = useRef(0);
  const singleTapRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const author = userById(post.userId);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setProgress((p) => (p >= 100 ? 0 : p + 0.5)), 60);
    return () => clearInterval(t);
  }, [paused]);

  useEffect(() => () => { if (singleTapRef.current) clearTimeout(singleTapRef.current); }, []);

  if (!author) return null;

  const isFollowing = state.following.includes(author.id);
  const isMe = author.id === state.currentUserId;

  const handleLike = () => {
    toggleLike(post.id);
    if (!post.likedByMe) {
      setBurst(true);
      setTimeout(() => setBurst(false), 400);
    }
  };

  const handleTapLayer = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 280) {
      // Double tap: like with big heart burst
      lastTapRef.current = 0;
      if (singleTapRef.current) clearTimeout(singleTapRef.current);
      if (!post.likedByMe) toggleLike(post.id);
      setBigHeart(true);
      setBurst(true);
      setTimeout(() => { setBigHeart(false); setBurst(false); }, 600);
    } else {
      lastTapRef.current = now;
      singleTapRef.current = setTimeout(() => setPaused((p) => !p), 290);
    }
  };

  return (
    <section className="relative h-full w-full overflow-hidden snap-start snap-always bg-black">
      <ImageWithFallback src={post.image || ''} alt={post.caption} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

      <div className="absolute inset-0 z-[5]" onClick={handleTapLayer} />

      {paused && (
        <div className="absolute inset-0 z-[6] flex items-center justify-center pointer-events-none">
          <span className="w-16 h-16 rounded-full bg-black/40 backdrop-blur flex items-center justify-center animate-popIn">
            <Pause size={26} className="text-white" fill="currentColor" />
          </span>
        </div>
      )}

      {bigHeart && (
        <div className="absolute inset-0 z-[7] flex items-center justify-center pointer-events-none">
          <Heart size={110} className="text-red-500 fill-red-500 animate-heartBurst drop-shadow-2xl" />
        </div>
      )}

      <div className="absolute top-0 left-0 right-0 h-[3px] bg-white/15 z-[8]">
        <div className="h-full bg-white transition-[width] duration-100 ease-linear" style={{ width: `${progress}%` }} />
      </div>

      <div className="absolute right-3 bottom-24 flex flex-col items-center gap-5 z-10">
        <button onClick={handleLike} className="flex flex-col items-center gap-1" aria-label="Like reel">
          <Heart size={30} className={`text-white drop-shadow-lg ${post.likedByMe ? 'text-red-500 fill-red-500' : ''} ${burst ? 'animate-heartBurst' : ''}`} fill={post.likedByMe ? 'currentColor' : 'none'} />
          <span className="text-white text-xs font-bold drop-shadow">{formatCount(post.likes)}</span>
        </button>
        <button onClick={() => onComment(post)} className="flex flex-col items-center gap-1" aria-label="Comments">
          <MessageCircle size={28} className="text-white drop-shadow-lg" />
          <span className="text-white text-xs font-bold drop-shadow">{post.comments.length}</span>
        </button>
        <Link to="/messages" className="flex flex-col items-center gap-1" aria-label="Share reel">
          <Send size={26} className="text-white drop-shadow-lg" />
        </Link>
        <button onClick={() => toggleSave(post.id)} aria-label="Save reel" className="flex flex-col items-center gap-1">
          <Bookmark size={26} className={`text-white drop-shadow-lg ${post.saved ? 'fill-white' : ''}`} fill={post.saved ? 'currentColor' : 'none'} />
        </button>
        <button aria-label="More options" className="text-white drop-shadow-lg">
          <MoreHorizontal size={24} />
        </button>
      </div>

      <div className="absolute left-4 right-20 bottom-6 z-10">
        <div className="flex items-center gap-2.5 mb-2">
          <Link to={`/profile/${author.id}`}><Avatar src={author.avatar} name={author.name} size="w-10 h-10" ring /></Link>
          <div className="flex-1 min-w-0">
            <p className="text-white font-semibold text-sm drop-shadow truncate">{author.name}</p>
            <p className="text-white/70 text-[11px] drop-shadow">{timeAgo(post.createdAt)} · {post.location || 'Kenya'}</p>
          </div>
          {!isMe && (
            <button
              onClick={() => toggleFollow(author.id)}
              className={`text-[11px] font-bold px-3.5 py-1.5 rounded-full transition-colors ${isFollowing ? 'bg-white/20 text-white' : 'bg-brand-orange text-white'}`}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </button>
          )}
        </div>
        <p className="text-white text-sm leading-snug drop-shadow line-clamp-2">{post.caption}</p>
        <div className="flex items-center gap-1.5 mt-2 text-white/90">
          <Music2 size={13} />
          <span className="text-[11px] truncate">{sound} · Original audio</span>
        </div>
        {post.tags?.length ? (
          <div className="flex gap-1.5 mt-2">
            {post.tags.slice(0, 2).map((t) => (
              <span key={t} className="text-[10px] font-semibold text-white bg-white/15 backdrop-blur px-2 py-0.5 rounded-full">#{t}</span>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function ReelComments({ post, onClose }: { post: Post; onClose: () => void }) {
  const { addComment, userById } = useStore();
  const [text, setText] = useState('');
  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end" onClick={onClose}>
      <div className="bg-white w-full rounded-t-3xl p-5 max-h-[65vh] flex flex-col animate-fadeUp" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <p className="font-display font-bold">Comments ({post.comments.length})</p>
          <button onClick={onClose} aria-label="Close comments" className="p-1.5 hover:bg-brand-purple-soft rounded-full text-brand-ink">
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {post.comments.length === 0 ? (
            <EmptyState icon={MessageCircle} title="No comments yet" subtitle="Be the first to hype this reel." />
          ) : (
            post.comments.map((c) => {
              const u = userById(c.userId);
              return (
                <div key={c.id} className="flex gap-3">
                  <Avatar src={u?.avatar} name={u?.name || ''} size="w-8 h-8" />
                  <div className="flex-1">
                    <div className="bg-brand-purple-soft/70 rounded-2xl px-4 py-2.5">
                      <p className="text-xs font-semibold text-brand-purple">{u?.name}</p>
                      <p className="text-sm text-brand-ink">{c.text}</p>
                    </div>
                    <p className="text-[10px] text-brand-inkLight mt-1 ml-1">{timeAgo(c.createdAt)}</p>
                  </div>
                </div>
              );
            })
          )}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); if (text.trim()) { addComment(post.id, text.trim()); setText(''); } }} className="flex gap-2">
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment..." className="flex-1 bg-surface rounded-full px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30" />
          <button type="submit" className="bg-brand-orange text-white px-5 rounded-full font-semibold text-sm">Send</button>
        </form>
      </div>
    </div>
  );
}

export default function Entertainment() {
  const { state } = useStore();
  const nav = useNavigate();
  const [commentFor, setCommentFor] = useState<Post | null>(null);
  const [activeTab, setActiveTab] = useState<'reels' | 'videos'>('reels');

  const videoPosts = state.posts.filter((p) => p.video);
  const culturePosts = state.posts.filter((p) => !p.video && (p.tags?.includes('DanceLife') || p.tags?.includes('YoungTalent') || p.tags?.includes('AfricanFashion') || p.tags?.includes('KenyanCulture')));
  const tray = [...videoPosts, ...culturePosts];
  const reels: (Post & { sound?: string })[] = tray.length >= 3
    ? tray.map((p, i) => ({ ...p, sound: REEL_SOUNDS[i % REEL_SOUNDS.length] }))
    : state.posts.slice(0, 6).map((p, i) => ({ ...p, image: REEL_MEDIA[i % REEL_MEDIA.length], sound: REEL_SOUNDS[i % REEL_SOUNDS.length] }));
  const videos = state.posts.filter((p) => p.image);

  const scrollTop = useCallback(() => {
    document.getElementById('reels-scroller')?.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="fixed inset-0 z-30 bg-black" style={{ height: '100dvh' }}>
      {activeTab === 'reels' ? (
        <>
          <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 pt-3 pb-6 bg-gradient-to-b from-black/70 to-transparent pointer-events-none">
            <div className="flex items-center gap-2 pointer-events-auto">
              <button onClick={() => nav('/')} aria-label="Back to home" className="w-9 h-9 bg-black/40 backdrop-blur rounded-full flex items-center justify-center text-white">
                <X size={18} />
              </button>
              <h1 className="font-display font-bold text-xl text-white">Reels</h1>
            </div>
            <div className="flex bg-white/15 backdrop-blur rounded-full p-0.5 pointer-events-auto">
              {(['reels', 'videos'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => { setActiveTab(t); scrollTop(); }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors ${activeTab === t ? 'bg-white text-brand-purple' : 'text-white/80'}`}
                >
                  {t === 'reels' ? 'Reels' : 'Videos'}
                </button>
              ))}
            </div>
          </div>

          <div id="reels-scroller" className="h-full w-full overflow-y-scroll no-scrollbar snap-y snap-mandatory">
            {reels.length === 0 ? (
              <EmptyState icon={Film} title="No reels yet" subtitle="Create a post with a video to see it here." />
            ) : (
              reels.map((r, i) => (
                <div key={`${r.id}-${i}`} className="h-full w-full snap-start snap-always">
                  <Reel post={r} sound={r.sound || REEL_SOUNDS[i % REEL_SOUNDS.length]} onComment={setCommentFor} />
                </div>
              ))
            )}
          </div>
        </>
      ) : (
        <div className="h-full overflow-y-auto no-scrollbar bg-surface">
          <div className="sticky top-0 z-20 bg-white/95 backdrop-blur px-4 py-3 flex items-center justify-between border-b border-brand-purple/5">
            <div className="flex items-center gap-2">
              <button onClick={() => nav('/')} aria-label="Back to home" className="p-1.5 -ml-1 text-brand-ink">
                <X size={22} />
              </button>
              <h1 className="font-display font-bold text-lg">Entertainment</h1>
            </div>
            <div className="flex bg-surface rounded-full p-0.5">
              {(['reels', 'videos'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => { setActiveTab(t); scrollTop(); }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors ${activeTab === t ? 'bg-brand-purple text-white' : 'text-brand-inkLight'}`}
                >
                  {t === 'reels' ? 'Reels' : 'Videos'}
                </button>
              ))}
            </div>
          </div>

          <LiveSection />

          <div className="px-4 pt-5 pb-8 space-y-4">
            <div className="bg-gradient-to-br from-brand-purple to-brand-purple-dark rounded-3xl p-5 text-white">
              <Film size={24} className="mb-2" />
              <h2 className="font-display font-bold text-lg">Videos from the family</h2>
              <p className="text-xs text-white/70 mt-1">Dance, culture, cooking and everyday joy — all in one place.</p>
            </div>
            {videos.map((p) => {
              const u = state.users.find((usr) => usr.id === p.userId);
              return (
                <div key={p.id} className="bg-white rounded-3xl shadow-card overflow-hidden">
                  <Link to={`/profile/${p.userId}`} className="flex items-center gap-3 p-4">
                    <Avatar src={u?.avatar} name={u?.name || ''} size="w-10 h-10" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-brand-ink">{u?.name}</p>
                      <p className="text-[11px] text-brand-inkLight">{timeAgo(p.createdAt)} · {p.location || 'Kenya'}</p>
                    </div>
                    <span className="text-[10px] font-bold bg-brand-orange-soft text-brand-orange-dark px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Play size={9} fill="currentColor" /> Reel
                    </span>
                  </Link>
                  <ImageWithFallback src={p.image || ''} alt={p.caption} className="w-full aspect-video object-cover" />
                  <div className="p-4">
                    <p className="text-sm text-brand-ink">{p.caption}</p>
                    <div className="flex items-center gap-4 mt-3 text-brand-inkLight">
                      <span className="flex items-center gap-1 text-xs font-semibold"><Heart size={14} /> {formatCount(p.likes)}</span>
                      <span className="flex items-center gap-1 text-xs font-semibold"><MessageCircle size={14} /> {p.comments.length}</span>
                      <span className="flex items-center gap-1 text-xs font-semibold"><Users size={14} /> Watch together</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {commentFor && <ReelComments post={commentFor} onClose={() => setCommentFor(null)} />}
    </div>
  );
}
