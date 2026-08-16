import { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const initialEvents = [
  { id: 1, date: '08/15', day: '今天', weekday: '周六', person: '林晓', role: '主班', time: '09:00 - 18:00', color: 'coral', location: '一号值班室', synced: true },
  { id: 2, date: '08/16', day: '明天', weekday: '周日', person: '周宁', role: '主班', time: '09:00 - 18:00', color: 'gold', location: '一号值班室', synced: true },
  { id: 3, date: '08/17', day: '后天', weekday: '周一', person: '陈默', role: '备班', time: '18:00 - 次日09:00', color: 'teal', location: '远程值守', synced: true },
  { id: 4, date: '08/18', day: '周二', weekday: '周二', person: '林晓', role: '主班', time: '09:00 - 18:00', color: 'coral', location: '一号值班室', synced: true },
]

const navItems = [
  { id: 'overview', label: '今日', icon: 'home' },
  { id: 'calendar', label: '日历', icon: 'calendar' },
  { id: 'settings', label: '设置', icon: 'settings' },
]

function Icon({ name, size = 18 }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v10h14V9" /><path d="M9 19v-6h6v6" /></>,
    calendar: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 9h18" /></>,
    settings: <><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" /><path d="m19.4 15 .1.1a2 2 0 0 1-2.8 2.8l-.1-.1a2 2 0 0 0-3.4 1.4v.2a2 2 0 0 1-4 0v-.2a2 2 0 0 0-3.4-1.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A2 2 0 0 0 1.7 12H1.5a2 2 0 0 1 0-4h.2a2 2 0 0 0 1.4-3.4L3 4.5a2 2 0 1 1 2.8-2.8l.1.1A2 2 0 0 0 9.3.4V.2a2 2 0 0 1 4 0v.2a2 2 0 0 0 3.4 1.4l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A2 2 0 0 0 20.9 8h.2a2 2 0 0 1 0 4h-.2a2 2 0 0 0-1.5 3Z" /></>,
    sync: <><path d="M20 11a8.1 8.1 0 0 0-14.6-4L3 10" /><path d="M3 4v6h6" /><path d="M4 13a8.1 8.1 0 0 0 14.6 4L21 14" /><path d="M21 20v-6h-6" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    plus: <><path d="M12 5v14M5 12h14" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
    link: <><path d="M10 13a5 5 0 0 0 7.5.5l1.5-1.5a5 5 0 0 0-7-7l-.9.9" /><path d="M14 11a5 5 0 0 0-7.5-.5L5 12a5 5 0 0 0 7 7l.9-.9" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    cloud: <><path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4 4 0 1 1 0 8Z" /></>,
  }
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function SectionHeading({ eyebrow, title, action, onAction }) {
  return <div className="section-heading">
    <div><span className="section-eyebrow">{eyebrow}</span><h2>{title}</h2></div>
    {action && <button className="text-button" onClick={onAction}>{action}<Icon name="arrow" size={15} /></button>}
  </div>
}

function SyncButton({ syncing, onClick }) {
  return <button className={`sync-button ${syncing ? 'is-syncing' : ''}`} onClick={onClick} disabled={syncing}>
    <Icon name="sync" size={16} />{syncing ? '正在同步' : '立即同步'}
  </button>
}

function DutyHero({ event, reminderEnabled, reminderTime, onToggleReminder, onChangeTime }) {
  return <section className="duty-hero">
    <div className="hero-main">
      <div className="date-block"><span>8月</span><strong>15</strong><small>星期六</small></div>
      <div className="hero-copy"><span className="status-line"><span className="live-dot" />今天值班</span><h1>{event.person}<em> · {event.role}</em></h1><p><Icon name="clock" size={15} /> {event.time} <span className="dot-divider">·</span> {event.location}</p></div>
    </div>
    <div className="hero-footer">
      <div className="calendar-state"><span className="state-icon"><Icon name="check" size={15} /></span><span><strong>已加入手机日历</strong><small>最后同步于 08:42</small></span></div>
      <button className="outline-button" onClick={onToggleReminder}><Icon name="bell" size={15} />{reminderEnabled ? '提醒已开启' : '开启提醒'}</button>
    </div>
    <div className="reminder-strip">
      <div><Icon name="bell" size={16} /><span>每日值班提醒</span><small>每天在值班开始前提醒一次</small></div>
      <select value={reminderTime} onChange={(event) => onChangeTime(event.target.value)} aria-label="提醒时间">
        <option value="08:30">08:30</option><option value="08:45">08:45</option><option value="09:00">09:00</option>
      </select>
      <button className={`toggle ${reminderEnabled ? 'on' : ''}`} aria-label="切换每日提醒" aria-pressed={reminderEnabled} onClick={onToggleReminder}><span /></button>
    </div>
  </section>
}

function WeekStrip({ events, selectedDate, onSelect }) {
  const days = [
    { date: '08/13', num: '13', label: '周四' }, { date: '08/14', num: '14', label: '周五' }, { date: '08/15', num: '15', label: '周六' },
    { date: '08/16', num: '16', label: '周日' }, { date: '08/17', num: '17', label: '周一' }, { date: '08/18', num: '18', label: '周二' }, { date: '08/19', num: '19', label: '周三' },
  ]
  return <div className="week-strip">{days.map((day) => {
    const hasEvent = events.some((item) => item.date === day.date)
    return <button key={day.date} className={`day-cell ${selectedDate === day.date ? 'selected' : ''} ${day.date === '08/15' ? 'today' : ''}`} onClick={() => onSelect(day.date)}>
      <span>{day.label}</span><strong>{day.num}</strong>{hasEvent && <i />}
    </button>
  })}</div>
}

function UpcomingList({ events, onSelect }) {
  return <section className="upcoming-section"><SectionHeading eyebrow="接下来" title="值班安排" action="查看全部" onAction={() => onSelect('calendar')} />
    <div className="event-list">{events.slice(1).map((event) => <button className="event-row" key={event.id} onClick={() => onSelect(event.date)}>
      <div className={`event-color ${event.color}`} /><div className="event-date"><strong>{event.date.split('/')[1]}</strong><span>{event.weekday}</span></div>
      <div className="event-details"><strong>{event.person}<span>{event.role}</span></strong><small><Icon name="clock" size={13} />{event.time}</small></div><Icon name="chevron" size={17} />
    </button>)}</div>
  </section>
}

function SourceCard({ source, lastSynced, syncing, onSync, onSettings }) {
  return <section className="source-card"><div className="source-header"><div className="source-mark">文</div><div><strong>{source.name}</strong><span>在线文档 · 已连接</span></div><span className="connected-dot" /></div><div className="source-link"><Icon name="link" size={14} /><span>{source.url}</span></div><div className="source-footer"><span><Icon name="cloud" size={14} />上次同步 {lastSynced}</span><div><button className="tiny-button" onClick={onSettings}>管理</button><SyncButton syncing={syncing} onClick={onSync} /></div></div></section>
}

function CalendarView({ events, selectedDate, onSelectDate, onAdd }) {
  const selectedEvent = events.find((event) => event.date === selectedDate)
  return <div className="page-content calendar-page"><div className="page-title-row"><div><span className="section-eyebrow">2026年8月</span><h1>我的日历</h1></div><button className="primary-button" onClick={onAdd}><Icon name="plus" size={16} />新增值班</button></div><WeekStrip events={events} selectedDate={selectedDate} onSelect={onSelectDate} />
    <section className="calendar-day-detail"><SectionHeading eyebrow="选中日期" title={selectedDate === '08/15' ? '今天，8月15日' : `${selectedDate.replace('/', '月')}日`} /><div className="calendar-event-card">
      {selectedEvent ? <><div className={`event-color ${selectedEvent.color}`} /><div className="calendar-event-copy"><span>{selectedEvent.role}</span><strong>{selectedEvent.person}值班</strong><small><Icon name="clock" size={14} />{selectedEvent.time} · {selectedEvent.location}</small></div><span className="calendar-check"><Icon name="check" size={14} />已同步</span></> : <div className="empty-day"><strong>这天没有值班安排</strong><span>可以手动添加，或等待在线文档同步。</span></div>}
    </div></section><section className="calendar-note"><div className="note-icon"><Icon name="bell" size={17} /></div><div><strong>提醒会跟随日历事件更新</strong><span>在线文档调整值班后，下次同步会自动更新对应事件和提醒。</span></div></section>
  </div>
}

function SettingsView({ source, setSource, reminderEnabled, reminderTime, onToggleReminder, onChangeTime, onSync, syncing }) {
  const [draft, setDraft] = useState(source.url)
  const [saved, setSaved] = useState(false)
  const save = () => { setSource({ ...source, url: draft }); setSaved(true); setTimeout(() => setSaved(false), 1800) }
  return <div className="page-content settings-page"><div className="page-title-row"><div><span className="section-eyebrow">偏好设置</span><h1>设置</h1></div><div className="saved-state">{saved && <><Icon name="check" size={14} />已保存</>}</div></div>
    <section className="settings-section"><SectionHeading eyebrow="数据来源" title="在线文档" /><label className="field-label">文档类型<select defaultValue="feishu"><option value="feishu">飞书多维表格</option><option value="wechat">腾讯文档</option><option value="notion">Notion 数据库</option></select></label><label className="field-label">共享链接<input value={draft} onChange={(event) => setDraft(event.target.value)} /></label><button className="primary-button full-width" onClick={save}><Icon name="link" size={16} />保存文档连接</button><p className="form-help">需要确保文档对同步服务开放“可查看”权限。首次连接后会自动识别姓名、日期和班次列。</p></section>
    <section className="settings-section"><SectionHeading eyebrow="提醒规则" title="手机通知" /><div className="setting-row"><div><strong>每日值班提醒</strong><span>值班开始前提醒一次</span></div><button className={`toggle ${reminderEnabled ? 'on' : ''}`} aria-label="切换每日提醒" aria-pressed={reminderEnabled} onClick={onToggleReminder}><span /></button></div><div className="setting-row"><div><strong>提醒时间</strong><span>每天固定时间通知</span></div><select value={reminderTime} onChange={(event) => onChangeTime(event.target.value)}><option value="08:30">08:30</option><option value="08:45">08:45</option><option value="09:00">09:00</option></select></div></section>
    <section className="settings-section sync-settings"><SectionHeading eyebrow="同步状态" title="自动同步" /><div className="setting-row"><div><strong>后台自动同步</strong><span>每 30 分钟检查一次文档变化</span></div><span className="enabled-label"><span />运行中</span></div><div className="sync-action"><span>想马上检查最新安排？</span><button className="outline-button" onClick={onSync} disabled={syncing}><Icon name="sync" size={15} />{syncing ? '正在同步' : '立即同步'}</button></div></section>
  </div>
}

function AddDutyModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ date: '08/20', person: '', role: '主班', time: '09:00 - 18:00', location: '一号值班室' })
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><div><span className="section-eyebrow">手动添加</span><h2 id="modal-title">新增值班</h2></div><button className="icon-button" onClick={onClose} aria-label="关闭"><Icon name="close" size={18} /></button></div><div className="modal-grid"><label className="field-label">日期<input value={form.date} onChange={(event) => update('date', event.target.value)} placeholder="08/20" /></label><label className="field-label">值班人<input value={form.person} onChange={(event) => update('person', event.target.value)} placeholder="输入姓名" /></label><label className="field-label">班次<select value={form.role} onChange={(event) => update('role', event.target.value)}><option>主班</option><option>备班</option></select></label><label className="field-label">时间<select value={form.time} onChange={(event) => update('time', event.target.value)}><option>09:00 - 18:00</option><option>18:00 - 次日09:00</option></select></label><label className="field-label full-span">地点<input value={form.location} onChange={(event) => update('location', event.target.value)} /></label></div><div className="modal-actions"><button className="text-button" onClick={onClose}>取消</button><button className="primary-button" onClick={() => form.person.trim() && onAdd(form)}><Icon name="plus" size={16} />添加到日历</button></div></div></div>
}

function App() {
  const [activePage, setActivePage] = useState('overview')
  const [events, setEvents] = useState(initialEvents)
  const [source, setSource] = useState({ name: '值班登记表', url: 'feishu.cn/base/duty-roster-2026' })
  const [reminderEnabled, setReminderEnabled] = useState(true)
  const [reminderTime, setReminderTime] = useState('08:30')
  const [syncing, setSyncing] = useState(false)
  const [lastSynced, setLastSynced] = useState('今天 08:42')
  const [toast, setToast] = useState('')
  const [selectedDate, setSelectedDate] = useState('08/15')
  const [modalOpen, setModalOpen] = useState(false)
  const today = events[0]

  const showToast = (message) => { setToast(message); window.setTimeout(() => setToast(''), 2400) }
  const runSync = () => { if (syncing) return; setSyncing(true); window.setTimeout(() => { setSyncing(false); setLastSynced('刚刚'); showToast('值班安排已更新到手机日历') }, 1100) }
  const goCalendar = (date = selectedDate) => { setSelectedDate(date); setActivePage('calendar') }
  const addEvent = (form) => { setEvents((current) => [...current, { ...form, id: Date.now(), day: '待安排', weekday: '—', color: 'purple', synced: true }]); setModalOpen(false); showToast('值班已添加到日历') }
  const pageTitle = useMemo(() => navItems.find((item) => item.id === activePage)?.label || '今日', [activePage])

  return <div className="app-shell"><aside className="sidebar"><div className="brand"><div className="brand-mark"><span /></div><div><strong>值班日历</strong><small>Duty Calendar</small></div></div><nav className="side-nav" aria-label="主导航">{navItems.map((item) => <button key={item.id} className={activePage === item.id ? 'active' : ''} onClick={() => setActivePage(item.id)}><Icon name={item.icon} size={18} /><span>{item.label}</span>{item.id === 'overview' && <i className="nav-dot" />}</button>)}</nav><div className="sidebar-footer"><div className="profile-avatar">林</div><div><strong>林晓</strong><span>当前账号</span></div><button className="more-button" aria-label="更多选项">•••</button></div></aside>
    <main className="main-area"><header className="topbar"><div className="mobile-brand"><div className="brand-mark"><span /></div><strong>值班日历</strong></div><div className="breadcrumb"><span>工作台</span><Icon name="chevron" size={14} /><strong>{pageTitle}</strong></div><div className="topbar-actions"><span className="sync-indicator"><span className="live-dot" />自动同步中</span><button className="top-avatar">林</button></div></header>
      {activePage === 'overview' && <div className="page-content overview-page"><div className="page-title-row"><div><span className="section-eyebrow">星期六，2026年8月15日</span><h1>早上好，林晓</h1></div><SyncButton syncing={syncing} onClick={runSync} /></div><div className="sync-mobile-line"><Icon name="cloud" size={14} />{syncing ? '正在从在线文档获取最新安排' : `上次同步 ${lastSynced}`}<button onClick={runSync}>刷新</button></div><div className="overview-grid"><div><DutyHero event={today} reminderEnabled={reminderEnabled} reminderTime={reminderTime} onToggleReminder={() => { setReminderEnabled((value) => !value); showToast(reminderEnabled ? '每日提醒已关闭' : `每日提醒已开启，将于 ${reminderTime} 提醒`) }} onChangeTime={setReminderTime} /><div className="week-area"><SectionHeading eyebrow="本周" title="日历预览" action="打开日历" onAction={() => setActivePage('calendar')} /><WeekStrip events={events} selectedDate={selectedDate} onSelect={goCalendar} /></div><UpcomingList events={events} onSelect={(date) => date === 'calendar' ? setActivePage('calendar') : goCalendar(date)} /></div><div className="overview-side"><SourceCard source={source} lastSynced={lastSynced} syncing={syncing} onSync={runSync} onSettings={() => setActivePage('settings')} /><section className="how-card"><div className="how-icon"><Icon name="bell" size={18} /></div><div><strong>不再错过值班</strong><p>值班安排有变化时，日历和提醒会一起更新。</p><button className="text-button" onClick={() => setActivePage('settings')}>查看同步设置 <Icon name="arrow" size={14} /></button></div></section></div></div></div>}
      {activePage === 'calendar' && <CalendarView events={events} selectedDate={selectedDate} onSelectDate={setSelectedDate} onAdd={() => setModalOpen(true)} />}
      {activePage === 'settings' && <SettingsView source={source} setSource={setSource} reminderEnabled={reminderEnabled} reminderTime={reminderTime} onToggleReminder={() => setReminderEnabled((value) => !value)} onChangeTime={setReminderTime} onSync={runSync} syncing={syncing} />}
    </main><nav className="bottom-nav" aria-label="移动端导航">{navItems.map((item) => <button key={item.id} className={activePage === item.id ? 'active' : ''} onClick={() => setActivePage(item.id)}><Icon name={item.icon} size={19} /><span>{item.label}</span></button>)}</nav>
    {modalOpen && <AddDutyModal onClose={() => setModalOpen(false)} onAdd={addEvent} />}{toast && <div className="toast"><span><Icon name="check" size={15} /></span>{toast}</div>}
  </div>
}

createRoot(document.getElementById('root')).render(<App />)
