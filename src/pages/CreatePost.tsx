import { useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, ImageIcon, Video, MapPin, Users, UserCheck, Lock, Globe, ChevronDown, Tag,
  Sparkles, Check, BarChart3, Plus, X, Radio, Type, Camera,
} from 'lucide-react';
import { useStore } from '../store';
import type { Audience, PollOption } from '../types';
import { ImageWithFallback } from '../components/ui';

const AUDIENCES: { value: Audience; label: string; icon: typeof Globe; desc: string }[] = [
  { value: 'public', label: 'Public', icon: Globe, desc: 'Anyone on JAMII ONE' },
  { value: 'followers', label: 'Followers', icon: UserCheck, desc: 'Only people who follow you' },
  { value: 'family', label: 'Family Only', icon: Users, desc: 'Only your family members' },
  { value: 'private', label: 'Private', icon: Lock, desc: 'Only you can see this' },
];

type ComposerKind = 'post' | 'story' | 'poll' | 'live';

export default function CreatePost() {
  const { addPost, addStory, currentUser, pushNotification } = useStore();
  const nav = useNavigate();
  const fileRef = useRef<HTMLInputElement>(null);
  const videoFileRef = useRef<HTMLInputElement>(null);

  const [kind, setKind] = useState<ComposerKind>('post');
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState<string | undefined>();
  const [imageName, setImageName] = useState('');
  const [video, setVideo] = useState<string | undefined>();
  const [videoName, setVideoName] = useState('');
  const [location, setLocation] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [audience, setAudience] = useState<Audience>(currentUser.isKid ? 'family' : 'public');
  const [showAudience, setShowAudience] = useState(false);
  const [error, setError] = useState('');
  const [posted, setPosted] = useState(false);
  const [busy, setBusy] = useState(false);

  // Poll builder
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState(['', '']);

  const onPickImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith('image/')) { setError('That file is not an image.'); return; }
    if (f.size > 25 * 1024 * 1024) { setError('Images must be under 25 MB.'); return; }
    setImage(URL.createObjectURL(f));
    setImageName(f.name);
    setVideo(undefined);
    setError('');
  };

  const onPickVideo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    if (!f.type.startsWith('video/')) { setError('That file is not a video.'); return; }
    if (f.size > 80 * 1024 * 1024) { setError('Videos must be under 80 MB in this build.'); return; }
    setVideo(URL.createObjectURL(f));
    setVideoName(f.name);
    setImage(undefined);
    setError('');
  };

  const handlePost = () => {
    if (kind === 'story') {
      if (!image) { setError('Pick a photo for your story first.'); return; }
      addStory({ image, caption: caption.trim() || 'My story' });
      setPosted(true);
      setTimeout(() => nav('/'), 1100);
      return;
    }
    if (kind === 'poll') {
      const opts = pollOptions.map((o) => o.trim()).filter(Boolean);
      if (!pollQuestion.trim() || opts.length < 2) {
        setError('A poll needs a question and at least two options.');
        return;
      }
      const options: PollOption[] = opts.map((label, i) => ({ id: `po-${i}`, label, votes: 0, votedByMe: false }));
      addPost({ caption: caption.trim(), poll: { question: pollQuestion.trim(), options, totalVotes: 0 }, audience, tags });
      setPosted(true);
      setTimeout(() => nav('/'), 1100);
      return;
    }
    if (!caption.trim() && !image && !video) {
      setError('Add a caption, photo or video before posting.');
      return;
    }
    setBusy(true);
    addPost({
      caption: caption.trim(),
      image,
      video,
      videoName: video ? videoName : undefined,
      location: location.trim() || undefined,
      audience,
      tags,
    });
    setBusy(false);
    setPosted(true);
    setTimeout(() => nav('/'), 1100);
  };

  const startLive = () => {
    pushNotification({ type: 'event', text: 'You are live! Family members were notified to join your broadcast.' });
    nav('/entertainment');
  };

  if (posted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center animate-fadeUp">
        <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-4">
          <Check size={36} className="text-green-600" strokeWidth={3} />
        </div>
        <h2 className="font-display font-bold text-xl text-brand-ink">{kind === 'story' ? 'Story shared!' : 'Post published!'}</h2>
        <p className="text-sm text-brand-inkLight mt-1">{kind === 'story' ? 'Your story is live for 24 hours.' : 'Your post is now live on the Home Feed.'}</p>
      </div>
    );
  }

  const KINDS: { id: ComposerKind; label: string; icon: typeof Type }[] = [
    { id: 'post', label: 'Post', icon: Type },
    { id: 'story', label: 'Story', icon: Camera },
    { id: 'poll', label: 'Poll', icon: BarChart3 },
    { id: 'live', label: 'Live', icon: Radio },
  ];

  return (
    <div className="px-4 py-4 pb-8 max-w-full overflow-x-hidden">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => nav(-1)} className="flex items-center gap-1 text-brand-ink font-medium text-sm hover:text-brand-purple transition-colors">
          <ArrowLeft size={20} /> Back
        </button>
        <h1 className="font-display font-bold text-lg">Create</h1>
        {kind !== 'live' && (
          <button onClick={handlePost} disabled={busy} className="bg-brand-orange text-white font-semibold text-sm px-5 py-2 rounded-full hover:bg-brand-orange-dark transition-colors disabled:opacity-50">
            {kind === 'story' ? 'Share' : 'Post'}
          </button>
        )}
        {kind === 'live' && <span className="w-14" />}
      </div>

      {/* Composer type selector */}
      <div className="flex gap-2 mb-4">
        {KINDS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => { setKind(id); setError(''); }}
            className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-2xl border-2 transition-colors ${
              kind === id ? 'border-brand-purple bg-brand-purple-soft text-brand-purple' : 'border-brand-purple/10 bg-white text-brand-inkLight hover:border-brand-purple/30'
            }`}
          >
            <Icon size={19} />
            <span className="text-[11px] font-bold">{label}</span>
          </button>
        ))}
      </div>

      {kind === 'live' ? (
        <div className="bg-gradient-to-br from-red-500 via-brand-orange to-brand-orange-dark rounded-3xl p-6 text-white text-center">
          <Radio size={40} className="mx-auto mb-3" />
          <h2 className="font-display font-bold text-xl">Go live to the family</h2>
          <p className="text-sm text-white/85 mt-2">Broadcast Sunday dinner, a celebration or a visit home. Family members get notified instantly.</p>
          <button onClick={startLive} className="mt-5 bg-white text-red-600 font-bold px-8 py-3.5 rounded-full text-sm hover:scale-[1.03] transition-transform mx-auto flex items-center gap-2">
            <Camera size={17} /> Go Live Now
          </button>
          <p className="text-[11px] text-white/70 mt-4">Opening the JAMII Live studio…</p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-card p-4 space-y-4">
          {kind !== 'poll' && (
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder={kind === 'story' ? 'Add a caption to your story...' : 'What is happening in your world today?'}
              rows={3}
              className="w-full bg-surface rounded-2xl px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-brand-purple/30 resize-none placeholder:text-brand-inkLight/60"
            />
          )}

          {kind === 'poll' && (
            <>
              <input
                value={pollQuestion}
                onChange={(e) => setPollQuestion(e.target.value)}
                placeholder="Ask the family a question..."
                className="w-full bg-surface rounded-2xl px-4 py-3 text-[15px] font-medium outline-none focus:ring-2 focus:ring-brand-purple/30"
              />
              <div className="space-y-2">
                {pollOptions.map((opt, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      value={opt}
                      onChange={(e) => setPollOptions(pollOptions.map((o, j) => (j === i ? e.target.value : o)))}
                      placeholder={`Option ${i + 1}`}
                      className="flex-1 bg-surface rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-purple/30"
                    />
                    {pollOptions.length > 2 && (
                      <button onClick={() => setPollOptions(pollOptions.filter((_, j) => j !== i))} aria-label={`Remove option ${i + 1}`} className="p-2 text-brand-inkLight hover:text-red-500">
                        <X size={16} />
                      </button>
                    )}
                  </div>
                ))}
                {pollOptions.length < 5 && (
                  <button onClick={() => setPollOptions([...pollOptions, ''])} className="flex items-center gap-1 text-xs font-semibold text-brand-purple px-2 py-1.5">
                    <Plus size={14} /> Add option
                  </button>
                )}
              </div>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Add context for your poll (optional)"
                rows={2}
                className="w-full bg-surface rounded-2xl px-4 py-3 text-[15px] outline-none focus:ring-2 focus:ring-brand-purple/30 resize-none"
              />
            </>
          )}

          {kind !== 'poll' && (
            <div className="flex gap-3">
              <button
                onClick={() => fileRef.current?.click()}
                className={`flex-1 flex flex-col items-center gap-1 py-4 rounded-2xl border-2 transition-colors ${image ? 'border-brand-purple bg-brand-purple-soft' : 'border-brand-purple/10 hover:border-brand-purple/30'}`}
              >
                <ImageIcon size={22} className={image ? 'text-brand-purple' : 'text-brand-inkLight'} />
                <span className={`text-xs font-semibold ${image ? 'text-brand-purple' : 'text-brand-inkLight'}`}>{image ? 'Photo attached' : 'Photo'}</span>
              </button>
              <button
                onClick={() => videoFileRef.current?.click()}
                className={`flex-1 flex flex-col items-center gap-1 py-4 rounded-2xl border-2 transition-colors ${video ? 'border-brand-purple bg-brand-purple-soft' : 'border-brand-purple/10 hover:border-brand-purple/30'}`}
              >
                <Video size={22} className={video ? 'text-brand-purple' : 'text-brand-inkLight'} />
                <span className={`text-xs font-semibold ${video ? 'text-brand-purple' : 'text-brand-inkLight'}`}>{video ? 'Video attached' : 'Video'}</span>
              </button>
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPickImage} />
              <input ref={videoFileRef} type="file" accept="video/*" className="hidden" onChange={onPickVideo} />
            </div>
          )}

          {image && (
            <div className="relative rounded-2xl overflow-hidden animate-popIn">
              <ImageWithFallback src={image} alt="Selected for post" className="w-full aspect-video object-cover" />
              <button onClick={() => { setImage(undefined); setImageName(''); }} aria-label="Remove photo" className="absolute top-2 right-2 w-8 h-8 bg-black/50 backdrop-blur rounded-full flex items-center justify-center text-white">
                <X size={16} />
              </button>
              <span className="absolute bottom-2 left-2 text-[10px] text-white bg-black/50 backdrop-blur px-2 py-1 rounded-full max-w-[70%] truncate">{imageName}</span>
            </div>
          )}
          {video && (
            <div className="relative rounded-2xl overflow-hidden animate-popIn bg-black">
              <video src={video} controls className="w-full aspect-video object-contain" preload="metadata" />
              <button onClick={() => { setVideo(undefined); setVideoName(''); }} aria-label="Remove video" className="absolute top-2 right-2 w-8 h-8 bg-black/60 backdrop-blur rounded-full flex items-center justify-center text-white">
                <X size={16} />
              </button>
            </div>
          )}

          {kind === 'post' && (
            <>
              <div className="flex items-center gap-2 bg-surface rounded-2xl px-4 py-3">
                <MapPin size={18} className="text-brand-inkLight shrink-0" />
                <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Add location" className="flex-1 bg-transparent text-sm outline-none" />
              </div>

              <div className="flex items-center gap-2 bg-surface rounded-2xl px-4 py-3">
                <Tag size={18} className="text-brand-inkLight shrink-0" />
                <input
                  value={tags.map((t) => `#${t}`).join(' ')}
                  onChange={(e) => setTags(e.target.value.split('#').map((t) => t.trim()).filter(Boolean))}
                  placeholder="Tag people or add hashtags"
                  className="flex-1 bg-transparent text-sm outline-none"
                />
              </div>
            </>
          )}

          <button onClick={() => setShowAudience(!showAudience)} className="w-full flex items-center justify-between bg-surface rounded-2xl px-4 py-3.5">
            <span className="flex items-center gap-2 text-sm font-medium text-brand-ink">
              {kind === 'story' ? <><Camera size={16} className="text-brand-purple" /> Story visible to: {AUDIENCES.find((a) => a.value === audience)?.label}</> : <>Audience: {AUDIENCES.find((a) => a.value === audience)?.label}</>}
            </span>
            <ChevronDown size={18} className={`text-brand-inkLight transition-transform ${showAudience ? 'rotate-180' : ''}`} />
          </button>
          {showAudience && (
            <div className="space-y-1 animate-fadeUp">
              {AUDIENCES.map(({ value, label, icon: Icon, desc }) => (
                <button
                  key={value}
                  onClick={() => { setAudience(value); setShowAudience(false); }}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-colors ${audience === value ? 'bg-brand-purple-soft' : 'hover:bg-brand-purple-soft/60'}`}
                >
                  <Icon size={18} className="text-brand-purple" />
                  <div className="flex-1 text-left">
                    <p className="text-sm font-semibold text-brand-ink">{label}</p>
                    <p className="text-[11px] text-brand-inkLight">{desc}</p>
                  </div>
                  {audience === value && <Check size={16} className="text-brand-purple" />}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {error && (
        <div className="mt-4 bg-red-50 text-red-700 text-sm px-4 py-3 rounded-xl flex items-center justify-between">
          <span>{error}</span>
          <button onClick={() => setError('')} aria-label="Dismiss error"><X size={16} /></button>
        </div>
      )}

      {kind !== 'live' && (
        <div className="mt-4 flex items-start gap-2 bg-brand-orange-soft rounded-2xl p-4">
          <Sparkles size={18} className="text-brand-orange shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-brand-ink">
              {currentUser.isKid ? 'Kid account safety' : 'Your uploads stay on this device'}
            </p>
            <p className="text-xs text-brand-inkLight mt-0.5">
              {currentUser.isKid
                ? 'Posts from kid accounts are shared with Family Only by default to keep children safe.'
                : 'Photos and videos you pick are shown in the app and saved on this device. When cloud storage is connected they upload securely instead. '}
              <Link to="/settings" className="underline font-medium">Learn more</Link>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
