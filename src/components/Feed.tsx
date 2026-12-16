import { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, MapPin, X, ChevronLeft, ChevronRight, Plus, Users, Sparkles, Clapperboard, Repeat2, BarChart3, Flag, Ban, VolumeX, BadgeCheck } from 'lucide-react';
import { useStore } from '../store';
import { timeAgo } from '../utils';
import type { Post } from '../types';
import { Avatar, ImageWithFallback, SectionTitle, EmptyState } from './ui';
import { Link } from 'react-router-dom';

const AUDIENCE_LABEL: Record<string, string> = {
  public: 'Public',
  followers: 'Followers',
  family: 'Family Only',
  private: 'Private',
};

function AudienceChip({ audience }: { audience: string }) {
  const isFamily = audience === 'family' || audience === 'private';
  return (
    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${isFamily ? 'bg-brand-purple-soft text-brand-purple' : 'bg-green-50 text-green-700'}`}>
      {isFamily ? <Users size={9} /> : null}
      {AUDIENCE_LABEL[audience] || audience}
    </span>
  );
}

function StoryViewer({ initialIndex, onClose }: { initialIndex: number; onClose: () => void }) {
  const { state, markStoryViewed } = useStore();
  const [idx, setIdx] = useState(initialIndex);
  const story = state.stories[idx];
  if (!story) return null;
  const user = state.users.find((u) => u.id === story.userId);
  const go = (d: number) => {
    markStoryViewed(story.id);
    const next = idx + d;
    if (next < 0 || next >= state.stories.length) {
      onClose();
    } else {
      setIdx(next);
    }
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex flex-col animate-fadeUp">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Avatar src={user?.avatar} name={user?.name || ''} size="w-10 h-10" />
          <div>
            <p className="text-white font-semibold text-sm">{user?.name}</p>
            <p className="text-white/60 text-xs">{timeAgo(story.createdAt)}</p>
          </div>
        </div>
        <button onClick={onClose} aria-label="Close story" className="p-2 text-white hover:bg-white/10 rounded-full transition-colors">
          <X size={26} />
        </button>
      </div>
      <div className="flex-1 relative flex items-center justify-center px-2">
        <button onClick={() => go(-1)} aria-label="Previous story" className="absolute left-2 z-10 w-11 h-11 rounded-full bg-white/15 backdrop-blur flex items-center justify-center text-white hover:bg-white/25 transition-colors">
          <ChevronLeft size={26} />
        </button>
        <div className="max-w-md w-full">
          <ImageWithFallback src={story.image} alt={story.caption} className="w-full aspect-[3/4] object-cover rounded-3xl" />
          <p className="text-white text-center mt-4 font-medium">{story.caption}</p>
        </div>
        <button onClick={() => go(1)} aria-label="Next story" className="absolute right-2 z-10 w-11 h-11 rounded-full bg-white/15 backdrop-blur flex items-center justify-center text-white hover:bg-white/25 transition-colors">
          <ChevronRight size={26} />
        </button>
      </div>
    </div>
  );
}

function ShareSheet({ post, onClose }: { post: Post; onClose: () => void }) {
  const shareText = `Check out this post from JAMII ONE: "${post.caption.slice(0, 60)}..."`;
  const options = [
    { label: 'My Family Eldoret', sub: 'Family Room' },
    { label: 'Kenyans Everywhere', sub: 'Community' },
  ];
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center sm:items-center" onClick={onClose}>
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 animate-fadeUp" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <p className="font-display font-bold">Share post</p>
          <button onClick={onClose} aria-label="Close" className="p-1.5 hover:bg-brand-purple-soft rounded-full transition-colors"><X size={20} /></button>
        </div>
        <div className="space-y-2">
          {options.map((o) => (
            <button key={o.label} onClick={onClose} className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-brand-purple-soft/60 transition-colors text-left">
              <div className="w-10 h-10 rounded-xl bg-brand-purple-soft flex items-center justify-center"><Users size={18} className="text-brand-purple" /></div>
              <div>
                <p className="font-semibold text-sm text-brand-ink">{o.label}</p>
                <p className="text-xs text-brand-inkLight">{o.sub}</p>
              </div>
            </button>
          ))}
          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noreferrer"
            className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-green-50 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center"><Send size={18} className="text-green-600" /></div>
            <div>
              <p className="font-semibold text-sm text-brand-ink">WhatsApp</p>
              <p className="text-xs text-brand-inkLight">Share outside JAMII ONE</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

function CommentPanel({ post, onClose }: { post: Post; onClose: () => void }) {
  const { addComment, userById } = useStore();
  const [text, setText] = useState('');
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center sm:items-center" onClick={onClose}>
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 animate-fadeUp flex flex-col max-h-[80vh]" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <p className="font-display font-bold">Comments ({post.comments.length})</p>
          <button onClick={onClose} aria-label="Close" className="p-1.5 hover:bg-brand-purple-soft rounded-full transition-colors"><X size={20} /></button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 min-h-[100px]">
          {post.comments.length === 0 ? (
            <EmptyState icon={MessageCircle} title="No comments yet" subtitle="Be the first to share a kind word." />
          ) : (
            post.comments.map((c) => {
              const u = userById(c.userId);
              return (
                <div key={c.id} className="flex gap-3 animate-fadeUp">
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
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!text.trim()) return;
            addComment(post.id, text.trim());
            setText('');
          }}
          className="flex gap-2"
        >
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a kind comment..."
            className="flex-1 bg-surface rounded-full px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30"
          />
          <button type="submit" className="bg-brand-orange text-white px-5 rounded-full font-semibold text-sm hover:bg-brand-orange-dark transition-colors">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

function PollBlock({ post }: { post: Post }) {
  const { votePoll } = useStore();
  const poll = post.poll;
  if (!poll) return null;
  const myVote = poll.options.find((o) => o.votedByMe);
  return (
    <div className="mx-4 mb-3 bg-brand-purple-soft/60 rounded-2xl p-4">
      <div className="flex items-center gap-1.5 mb-2">
        <BarChart3 size={14} className="text-brand-purple" />
        <p className="text-sm font-semibold text-brand-ink">{poll.question}</p>
      </div>
      <div className="space-y-2">
        {poll.options.map((o) => {
          const pct = poll.totalVotes > 0 ? Math.round((o.votes / poll.totalVotes) * 100) : 0;
          return (
            <button
              key={o.id}
              onClick={() => votePoll(post.id, o.id)}
              disabled={!!myVote}
              className={`relative w-full text-left px-4 py-2.5 rounded-xl overflow-hidden border-2 transition-colors ${
                o.votedByMe ? 'border-brand-purple bg-white' : myVote ? 'border-transparent bg-white/70' : 'border-transparent bg-white hover:border-brand-purple/30'
              }`}
            >
              {myVote && (
                <span className="absolute inset-y-0 left-0 bg-brand-purple/15" style={{ width: `${pct}%` }} />
              )}
              <span className="relative flex items-center justify-between text-sm">
                <span className={`font-medium ${o.votedByMe ? 'text-brand-purple' : 'text-brand-ink'}`}>
                  {o.label} {o.votedByMe && <BadgeCheck size={13} className="inline ml-1 -mt-0.5" />}
                </span>
                {myVote && <span className="font-bold text-brand-purple text-xs">{pct}%</span>}
              </span>
            </button>
          );
        })}
      </div>
      <p className="text-[11px] text-brand-inkLight mt-2">{poll.totalVotes} {myVote ? 'votes' : 'votes · tap an option to vote'}</p>
    </div>
  );
}

function ReportSheet({ targetType, targetId, title, onClose }: { targetType: 'post' | 'user' | 'message' | 'comment'; targetId: string; title: string; onClose: () => void }) {
  const { reportContent, blockUser, muteUser } = useStore();
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [done, setDone] = useState(false);
  const reasons = ['Spam or scam', 'Harassment or bullying', 'Inappropriate content', 'Hate speech', 'Misinformation', 'Something else'];
  if (done) {
    return (
      <div className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center sm:items-center" onClick={onClose}>
        <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-6 text-center animate-fadeUp" onClick={(e) => e.stopPropagation()}>
          <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-3">
            <BadgeCheck size={26} className="text-green-600" />
          </div>
          <p className="font-display font-bold text-brand-ink">Report received</p>
          <p className="text-sm text-brand-inkLight mt-1">Thank you. Our moderation team reviews every report.</p>
          <button onClick={onClose} className="mt-4 w-full bg-brand-purple text-white font-semibold py-3 rounded-2xl text-sm">Done</button>
        </div>
      </div>
    );
  }
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end justify-center sm:items-center" onClick={onClose}>
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl p-5 animate-fadeUp" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <p className="font-display font-bold">Report {title}</p>
          <button onClick={onClose} aria-label="Close" className="p-1.5 hover:bg-brand-purple-soft rounded-full"><X size={20} /></button>
        </div>
        <div className="space-y-2 mb-3">
          {reasons.map((r) => (
            <button key={r} onClick={() => setReason(r)} className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors ${reason === r ? 'bg-brand-purple text-white' : 'bg-surface text-brand-ink hover:bg-brand-purple-soft/60'}`}>
              {r}
            </button>
          ))}
        </div>
        <textarea value={details} onChange={(e) => setDetails(e.target.value)} placeholder="Add any details (optional)" rows={2} className="w-full bg-surface rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30 resize-none mb-3" />
        <div className="flex gap-2 mb-2">
          <button
            onClick={() => {
              if (!reason) return;
              reportContent({ targetType, targetId, reason, details: details.trim() || undefined });
              setDone(true);
            }}
            disabled={!reason}
            className="flex-1 bg-red-500 text-white font-semibold py-3 rounded-2xl text-sm disabled:opacity-40 hover:bg-red-600 transition-colors"
          >
            Submit report
          </button>
        </div>
        {targetType === 'user' && (
          <div className="flex gap-2">
            <button onClick={() => { muteUser(targetId); onClose(); }} className="flex-1 border border-brand-purple/20 text-brand-purple font-semibold py-3 rounded-2xl text-sm flex items-center justify-center gap-1.5">
              <VolumeX size={15} /> Mute
            </button>
            <button onClick={() => { blockUser(targetId); onClose(); }} className="flex-1 border border-red-200 text-red-600 font-semibold py-3 rounded-2xl text-sm flex items-center justify-center gap-1.5">
              <Ban size={15} /> Block
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function PostCard({ post }: { post: Post }) {
  const { state, toggleLike, toggleSave, userById, toggleFollow, repost, deletePost } = useStore();
  const [showComments, setShowComments] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [burst, setBurst] = useState(false);
  const author = userById(post.userId);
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

  return (
    <article className="bg-white rounded-3xl shadow-card overflow-hidden animate-fadeUp">
      <div className="flex items-center gap-3 p-4">
        <Link to={`/profile/${author.id}`}><Avatar src={author.avatar} name={author.name} size="w-11 h-11" /></Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Link to={`/profile/${author.id}`} className="font-semibold text-sm text-brand-ink hover:text-brand-purple transition-colors">{author.name}</Link>
            {author.verified && <BadgeCheck size={15} className="text-brand-purple" fill="currentColor" stroke="white" />}
            {author.isElder && <span className="text-[10px] bg-brand-purple-soft text-brand-purple px-2 py-0.5 rounded-full font-semibold">Elder</span>}
            {author.isKid && <span className="text-[10px] bg-brand-orange-soft text-brand-orange-dark px-2 py-0.5 rounded-full font-semibold">Kid</span>}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-brand-inkLight">
            <span>{timeAgo(post.createdAt)}</span>
            {post.location && (<><span>·</span><span className="flex items-center gap-0.5"><MapPin size={10} />{post.location}</span></>)}
            <span>·</span>
            <AudienceChip audience={post.audience} />
          </div>
        </div>
        {!isMe && (
          <button
            onClick={() => toggleFollow(author.id)}
            className={`text-xs font-semibold px-4 py-2 rounded-full transition-colors ${isFollowing ? 'bg-brand-purple-soft text-brand-purple' : 'bg-brand-purple text-white hover:bg-brand-purple-dark'}`}
          >
            {isFollowing ? 'Following' : 'Follow'}
          </button>
        )}
        <div className="relative">
          <button onClick={() => setShowMenu(!showMenu)} aria-label="Post options" className="p-2 text-brand-inkLight hover:bg-brand-purple-soft rounded-full transition-colors">
            <MoreHorizontal size={20} />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-10 bg-white rounded-2xl shadow-card border border-brand-purple/5 py-2 w-48 z-20 animate-popIn">
              <button onClick={() => { toggleSave(post.id); setShowMenu(false); }} className="w-full text-left px-4 py-2.5 text-sm text-brand-ink hover:bg-brand-purple-soft/60 transition-colors">
                {post.saved ? 'Remove from saved' : 'Save post'}
              </button>
              <button onClick={() => { repost(post.id); setShowMenu(false); }} className="w-full text-left px-4 py-2.5 text-sm text-brand-ink hover:bg-brand-purple-soft/60 transition-colors">
                {post.repostedByMe ? 'Undo repost' : 'Repost to followers'}
              </button>
              {post.userId === state.currentUserId ? (
                <button onClick={() => { deletePost(post.id); setShowMenu(false); }} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors">
                  Delete post
                </button>
              ) : (
                <>
                  <button onClick={() => { setShowReport(true); setShowMenu(false); }} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2">
                    <Flag size={14} /> Report post
                  </button>
                  <button onClick={() => { setShowReport(true); setShowMenu(false); }} className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2">
                    <Ban size={14} /> Block {author.name.split(' ')[0]}
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {post.caption && <p className="px-4 pb-3 text-[15px] text-brand-ink leading-relaxed">{post.caption}</p>}

      {post.poll && <PollBlock post={post} />}

      {post.image && <ImageWithFallback src={post.image} alt={post.caption || 'Post image'} className="w-full aspect-[4/3] object-cover" />}

      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-5">
          <button onClick={handleLike} className={`flex items-center gap-1.5 transition-transform active:scale-110 ${post.likedByMe ? 'text-red-500' : 'text-brand-inkLight hover:text-red-500'}`}>
            <Heart size={22} fill={post.likedByMe ? 'currentColor' : 'none'} className={burst ? 'animate-heartBurst' : ''} />
            <span className="text-sm font-semibold">{post.likes}</span>
          </button>
          <button onClick={() => setShowComments(true)} className="flex items-center gap-1.5 text-brand-inkLight hover:text-brand-purple transition-colors">
            <MessageCircle size={21} />
            <span className="text-sm font-semibold">{post.comments.length}</span>
          </button>
          <button onClick={() => setShowShare(true)} aria-label="Share post" className="text-brand-inkLight hover:text-brand-purple transition-colors">
            <Send size={20} />
          </button>
          <button onClick={() => repost(post.id)} aria-label="Repost" className={`flex items-center gap-1.5 transition-transform active:scale-110 ${post.repostedByMe ? 'text-green-600' : 'text-brand-inkLight hover:text-green-600'}`}>
            <Repeat2 size={22} />
            <span className="text-sm font-semibold">{post.repostCount || 0}</span>
          </button>
        </div>
        <button onClick={() => toggleSave(post.id)} aria-label="Save post" className={post.saved ? 'text-brand-purple' : 'text-brand-inkLight hover:text-brand-purple transition-colors'}>
          <Bookmark size={20} fill={post.saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      {showComments && <CommentPanel post={post} onClose={() => setShowComments(false)} />}
      {showShare && <ShareSheet post={post} onClose={() => setShowShare(false)} />}
      {showReport && <ReportSheet targetType="post" targetId={post.id} title={`post by ${author.name}`} onClose={() => setShowReport(false)} />}
    </article>
  );
}

function Stories() {
  const { state, addStory } = useStore();
  const [viewerIdx, setViewerIdx] = useState<number | null>(null);
  const me = state.users.find((u) => u.id === state.currentUserId);

  const handleAddStory = () => {
    addStory({ image: IMG_STORY_PICK, caption: 'My new story' });
  };

  return (
    <div className="px-4 py-4">
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
        <button onClick={handleAddStory} className="flex flex-col items-center gap-1.5 shrink-0">
          <div className="relative w-16 h-16">
            <Avatar src={me?.avatar} name="You" size="w-16 h-16" />
            <div className="absolute -bottom-0.5 -right-0.5 w-6 h-6 bg-brand-orange rounded-full flex items-center justify-center border-2 border-white">
              <Plus size={14} className="text-white" strokeWidth={3} />
            </div>
          </div>
          <span className="text-[11px] text-brand-inkLight font-medium">Your Story</span>
        </button>
        {state.stories.map((s, i) => {
          const u = state.users.find((usr) => usr.id === s.userId);
          if (!u) return null;
          return (
            <button key={s.id} onClick={() => setViewerIdx(i)} className="flex flex-col items-center gap-1.5 shrink-0">
              <div className={`w-16 h-16 rounded-full p-[3px] ${s.viewed ? 'bg-gray-200' : 'bg-gradient-to-tr from-brand-orange via-brand-orange-light to-brand-purple'}`}>
                <div className="w-full h-full rounded-full p-[2.5px] bg-white">
                  <Avatar src={u.avatar} name={u.name} size="w-full h-full" />
                </div>
              </div>
              <span className="text-[11px] text-brand-inkLight font-medium max-w-[64px] truncate">{u.name.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
      {viewerIdx !== null && <StoryViewer initialIndex={viewerIdx} onClose={() => setViewerIdx(null)} />}
    </div>
  );
}

const IMG_STORY_PICK = 'https://images.pexels.com/photos/11811982/pexels-photo-11811982.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

function ReelsShortcut() {
  const { state } = useStore();
  const covers = state.posts.slice(0, 3).map((p) => p.image).filter(Boolean);
  return (
    <Link to="/entertainment" className="block mx-4 mb-4 rounded-3xl overflow-hidden relative shadow-story">
      <div className="flex h-24">
        {covers.map((c, i) => (
          <div key={i} className="flex-1 relative">
            <ImageWithFallback src={c || ''} alt="Reel" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-brand-purple/85 to-brand-purple/40 flex items-center justify-between px-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center">
            <Clapperboard size={20} className="text-white" />
          </div>
          <div>
            <p className="text-white font-display font-bold">Reels & Live</p>
            <p className="text-white/70 text-[11px]">Dance, culture and family moments</p>
          </div>
        </div>
        <ChevronRight size={20} className="text-white" />
      </div>
    </Link>
  );
}

function DailyQuestion() {
  const questions = [
    'What is your favourite childhood memory?',
    'Which Kenyan tradition should never disappear?',
    'What advice would you give your younger self?',
    'Who in the family makes you laugh the most?',
    'What song always reminds you of home?',
  ];
  const q = questions[new Date().getDate() % questions.length];
  return (
    <div className="mx-4 mb-4 bg-gradient-to-br from-brand-purple to-brand-purple-dark rounded-3xl p-5 text-white">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles size={16} className="text-brand-orange-light" />
        <span className="text-xs font-semibold uppercase tracking-wide text-white/70">Daily Family Question</span>
      </div>
      <p className="font-display font-bold text-lg leading-snug">{q}</p>
      <p className="text-xs text-white/60 mt-2">Share your answer in the Family Room and keep the family streak alive.</p>
    </div>
  );
}

function SuggestedPeople() {
  const { state, toggleFollow } = useStore();
  const suggestions = state.users.filter((u) => u.id !== state.currentUserId && !state.following.includes(u.id));
  if (suggestions.length === 0) return null;
  return (
    <div className="px-4 py-4">
      <SectionTitle>Suggested for you</SectionTitle>
      <div className="flex gap-3 overflow-x-auto no-scrollbar mt-3 pb-2">
        {suggestions.map((u) => (
          <div key={u.id} className="bg-white rounded-2xl p-4 w-36 shrink-0 flex flex-col items-center text-center shadow-card">
            <Avatar src={u.avatar} name={u.name} size="w-14 h-14" />
            <p className="text-sm font-semibold mt-2 truncate w-full">{u.name}</p>
            <p className="text-[11px] text-brand-inkLight truncate w-full">@{u.username}</p>
            <button
              onClick={() => toggleFollow(u.id)}
              className="mt-3 w-full bg-brand-purple text-white text-xs font-semibold py-2 rounded-full hover:bg-brand-purple-dark transition-colors"
            >
              Follow
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Feed() {
  const { state } = useStore();
  const [tab, setTab] = useState<'forYou' | 'recommended'>('forYou');

  const visiblePosts =
    tab === 'forYou'
      ? state.posts
      : [...state.posts].sort((a, b) => b.likes - a.likes);

  return (
    <div className="pb-8">
      <Stories />
      <ReelsShortcut />
      <DailyQuestion />

      <div className="px-4 flex gap-2 mb-4">
        {(['forYou', 'recommended'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${tab === t ? 'bg-brand-purple text-white' : 'bg-white text-brand-inkLight hover:bg-brand-purple-soft'}`}
          >
            {t === 'forYou' ? 'For You' : 'Recommended'}
          </button>
        ))}
      </div>

      {visiblePosts.length === 0 ? (
        <EmptyState icon={Users} title="No posts yet" subtitle="Follow people or create your first post to see it here." />
      ) : (
        <div className="space-y-4 px-4">
          {visiblePosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <SuggestedPeople />
    </div>
  );
}
