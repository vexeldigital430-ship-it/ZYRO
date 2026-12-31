"use client";

import { useState } from "react";
import { Search, Plus, Home, Compass, Users, UserRound, Heart, MessageCircle, Share2, Bookmark, Volume2, Play, Sparkles, Flame, Menu } from "lucide-react";

const clips = [
  { id: 1, creator: "nour.creates", name: "نور", caption: "تفاصيل صغيرة بتصنع يوم مختلف ✨", tags: "#يوميات #إبداع", likes: "24.8K", comments: "1,204", tone: "sand", initials: "ن" },
  { id: 2, creator: "omar.motion", name: "عمر", caption: "لما الفكرة تتحول لحاجة حقيقية… 🚀", tags: "#تصميم #تقنية", likes: "18.2K", comments: "862", tone: "slate", initials: "ع" },
  { id: 3, creator: "laila.frames", name: "ليلى", caption: "خد نفس، وابدأ من جديد.", tags: "#إلهام #حياة", likes: "9,641", comments: "417", tone: "cloud", initials: "ل" },
];

export default function HomePage() {
  const [tab, setTab] = useState("لك");
  const [liked, setLiked] = useState<number[]>([]);
  const [saved, setSaved] = useState<number[]>([]);
  const [following, setFollowing] = useState<number[]>([]);
  const toggle = (id: number, list: number[], setter: (v: number[]) => void) =>
    setter(list.includes(id) ? list.filter(x => x !== id) : [...list, id]);

  return <main className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark">Z</span><span>ZYRO<small>THE NEXT SOCIAL GENERATION</small></span></a>
      <div className="side-label">القائمة الرئيسية</div>
      <nav className="side-nav">
        <a className="nav-item active" href="#"><Home size={19}/> الرئيسية</a>
        <a className="nav-item" href="#discover"><Compass size={19}/> استكشف</a>
        <a className="nav-item" href="#following"><Users size={19}/> المتابَعون</a>
        <a className="nav-item" href="#profile"><UserRound size={19}/> ملفي الشخصي</a>
      </nav>
      <div className="sidebar-bottom">
        <div className="side-label">مساحتك</div>
        <div className="creator-card"><div className="creator-icon"><Sparkles size={18}/></div><strong>جاهز تكون صانع محتوى؟</strong><p>شارك أول فيديو ليك وابدأ رحلتك.</p><button className="outline-btn"><Plus size={16}/> إنشاء فيديو</button></div>
        <p className="legal">حول ZYRO · إرشادات المجتمع · الخصوصية<br/>© 2026 ZYRO</p>
      </div>
    </aside>
    <section className="main-area">
      <header className="topbar"><button className="mobile-menu" aria-label="القائمة"><Menu/></button><div className="mobile-brand">ZYRO<span>.</span></div><div className="search-wrap"><Search size={18}/><input placeholder="ابحث عن فيديوهات، أشخاص، أو هاشتاجات..." /></div><div className="top-actions"><button className="icon-btn" aria-label="الإشعارات"><Heart size={19}/></button><button className="upload-btn"><Plus size={18}/> <span>إنشاء</span></button><div className="avatar">ز</div></div></header>
      <div className="content-wrap">
        <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> عالمك، على مزاجك</div><h1>اكتشف <span>اللي جاي.</span></h1><p>محتوى جديد، أفكار ملهمة، ومجتمع بيكبر كل يوم.</p></div><div className="trend-chip"><Flame size={16}/> تريند اليوم</div></div>
        <div className="feed-tabs">{["لك","المتابَعون","الأحدث"].map(x=><button key={x} onClick={()=>setTab(x)} className={tab===x?"selected":""}>{x}</button>)}</div>
        <div className="feed-layout">
          <div className="clips-column">{clips.map((clip,i)=><article className="clip-card" key={clip.id}>
            <div className={`video-stage ${clip.tone}`}><div className="stage-grain"/><div className="stage-center"><div className="play-orb"><Play fill="currentColor" size={24}/></div><span>معاينة الفيديو</span><small>أضف فيديوهاتك لتظهر هنا</small></div><div className="stage-top"><span className="quality-pill">ZYRO ORIGINAL</span><span className="sound"><Volume2 size={16}/></span></div><div className="stage-bottom"><span>0:0{i+8}</span><span className="progress"><i/></span><span>0:2{i+4}</span></div></div>
            <div className="clip-info"><div className="clip-author"><div className="author-avatar">{clip.initials}</div><div><strong>{clip.name}</strong><span>@{clip.creator}</span></div><button className={`follow-btn ${following.includes(clip.id)?"following":""}`} onClick={()=>toggle(clip.id,following,setFollowing)}>{following.includes(clip.id)?"تتابعه":"متابعة"}</button></div><p className="caption">{clip.caption}</p><p className="tags">{clip.tags}</p><div className="clip-actions">
              <button className={liked.includes(clip.id)?"is-liked":""} onClick={()=>toggle(clip.id,liked,setLiked)}><Heart size={19} fill={liked.includes(clip.id)?"currentColor":"none"}/><span>{clip.likes}</span></button>
              <button><MessageCircle size={19}/><span>{clip.comments}</span></button>
              <button onClick={()=>toggle(clip.id,saved,setSaved)} className={saved.includes(clip.id)?"is-saved":""}><Bookmark size={19} fill={saved.includes(clip.id)?"currentColor":"none"}/><span>حفظ</span></button>
              <button><Share2 size={19}/><span>مشاركة</span></button>
            </div></div>
          </article>)}</div>
          <aside className="right-rail"><div className="rail-card"><div className="rail-heading"><strong>مواضيع رائجة</strong><a href="#trends">عرض الكل</a></div>{["#تصميم_إبداعي","#يوميات_مصرية","#تقنية_المستقبل","#تعلم_مع_زيـرو"].map((tag,i)=><div className="trend-item" key={tag}><span className="trend-number">0{i+1}</span><div><strong>{tag}</strong><small>{12-i*2}.4K مشاهدة</small></div><Flame size={15}/></div>)}</div>
          <div className="rail-card community-card"><div className="community-mark">Z</div><strong>المستقبل بيتكتب هنا.</strong><p>انضم لمجتمع ZYRO وشارك لحظاتك مع العالم.</p><button className="dark-btn">اكتشف المجتمع <span>←</span></button></div><div className="rail-note"><Sparkles size={15}/> تجربة اجتماعية جديدة، من أول يوم.</div></aside>
        </div>
      </div>
      <footer className="mobile-nav"><a className="active"><Home size={20}/><span>الرئيسية</span></a><a><Compass size={20}/><span>استكشف</span></a><a><Plus size={22}/><span>إنشاء</span></a><a><Users size={20}/><span>المتابَعون</span></a><a><UserRound size={20}/><span>حسابي</span></a></footer>
    </section>
  </main>;
}
