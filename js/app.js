// ============================================================
// BRAND CONFIG — 修改此处即可自定义品牌信息
// ============================================================
const BRAND_CONFIG = {
  title: '视创工坊',
  subtitle: '视频创作者工作台',
  logoText: '视创',
  logoAccent: '工坊',
  metaDescription: '视创工坊 - 视频创作者的一站式工作台，支持脚本创作、分镜规划、素材管理、字幕生成、发布排期和数据分析。',
};

// ============================================================
// SPLASH SCREEN
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const splash = document.getElementById('splashScreen');
    if (splash) splash.classList.add('hidden');
  }, 800);
});

// ============================================================
// DATA LAYER
// ============================================================
const APP_KEY = 'shichuang_workspace';

function getDefaultData() {
  return {
    scripts: [
      { id: 's1', title: '春日Vlog - 周末探店', type: 'vlog', scenes: [
        { title: '开场 - 街头漫步', content: '镜头跟随脚步，展示街道氛围。旁白："周末就是要出来走走"', duration: '15s', note: '手持跟拍，自然光' },
        { title: '发现小店', content: '看到一家有趣的店铺，推门而入。旁白："这家店看起来很不错"', duration: '10s', note: '从门外到门内转场' },
        { title: '店内环境', content: '展示店内装修和氛围，特写一些有意思的装饰', duration: '20s', note: '慢节奏，配轻音乐' },
        { title: '产品特写', content: '咖啡/甜点的特写镜头，展示细节', duration: '15s', note: '微距镜头，暖色调' },
        { title: '结尾彩蛋', content: '店主互动或小惊喜，对着镜头说再见', duration: '10s', note: '欢乐氛围' }
      ]},
      { id: 's2', title: '产品测评 - 新装备开箱', type: 'review', scenes: [
        { title: '开场钩子', content: '快速剪辑产品亮点，吸引注意力。"这个东西真的太香了！"', duration: '8s', note: '快节奏，卡点音乐' },
        { title: '开箱过程', content: '展示包装、开箱过程，第一印象', duration: '20s', note: '第一人称视角' },
        { title: '功能介绍', content: '逐项展示核心功能和使用场景', duration: '40s', note: '分屏展示前后对比' },
        { title: '真实体验', content: '实际使用中的感受和效果展示', duration: '30s', note: '实拍使用场景' },
        { title: '总结推荐', content: '优缺点总结，购买建议，呼吁点赞', duration: '15s', note: '总结卡片' }
      ]}
    ],
    storyboard: [
      { id: 'st1', desc: '远景展示环境', shotType: '远景', duration: '5s', camera: '固定机位', audio: '环境音', note: '交代场景' },
      { id: 'st2', desc: '人物中景入场', shotType: '中景', duration: '8s', camera: '跟拍', audio: '旁白', note: '主角出场' },
      { id: 'st3', desc: '特写手部动作', shotType: '特写', duration: '6s', camera: '微距', audio: '音效', note: '细节展示' },
      { id: 'st4', desc: '正反打对话', shotType: '近景', duration: '12s', camera: '过肩镜头', audio: '对话', note: '双人对话' },
      { id: 'st5', desc: '全景收尾', shotType: '全景', duration: '6s', camera: '无人机航拍', audio: '背景音乐', note: '结尾升华' }
    ],
    assets: [
      { id: 'a1', name: '片头动画.mp4', type: 'video', size: '45MB', note: '2024新版片头', createdAt: '2026-06-20' },
      { id: 'a2', name: '背景音乐-轻快.wav', type: 'audio', size: '8MB', note: '适合Vlog', createdAt: '2026-06-18' },
      { id: 'a3', name: 'Logo_透明底.png', type: 'image', size: '2MB', note: '水印用', createdAt: '2026-06-15' },
      { id: 'a4', name: '拍摄脚本模板.docx', type: 'document', size: '1.5MB', note: '标准脚本格式', createdAt: '2026-06-10' },
      { id: 'a5', name: '转场音效包.mp3', type: 'audio', size: '12MB', note: '包含12个转场音效', createdAt: '2026-06-08' },
      { id: 'a6', name: '采访素材_raw.mp4', type: 'video', size: '2.3GB', note: '未剪辑原始素材', createdAt: '2026-06-05' }
    ],
    timeline: [
      { id: 'p1', name: '前期筹备', icon: 'fa-list-check', color: '#4cc9f0', tasks: [
        { id: 't1', text: '确定选题与拍摄方案', done: true },
        { id: 't2', text: '撰写拍摄脚本', done: true },
        { id: 't3', text: '组建拍摄团队', done: false },
        { id: 't4', text: '准备设备清单', done: false }
      ]},
      { id: 'p2', name: '拍摄制作', icon: 'fa-camera', color: '#f72585', tasks: [
        { id: 't5', text: '场地勘景与布置', done: true },
        { id: 't6', text: '正式拍摄', done: false },
        { id: 't7', text: '补拍与素材检查', done: false }
      ]},
      { id: 'p3', name: '后期剪辑', icon: 'fa-scissors', color: '#ff9e00', tasks: [
        { id: 't8', text: '素材整理与粗剪', done: false },
        { id: 't9', text: '调色与特效', done: false },
        { id: 't10', text: '配乐与音效', done: false },
        { id: 't11', text: '字幕与包装', done: false }
      ]},
      { id: 'p4', name: '发布推广', icon: 'fa-rocket', color: '#06d6a0', tasks: [
        { id: 't12', text: '封面设计与标题优化', done: false },
        { id: 't13', text: '多平台发布', done: false },
        { id: 't14', text: '数据跟踪与互动回复', done: false }
      ]}
    ],
    subtitles: [
      { index: 1, start: '00:00:03,000', end: '00:00:08,000', text: '大家好，欢迎收看本期视频' },
      { index: 2, start: '00:00:08,500', end: '00:00:14,000', text: '今天带大家探索一家 hidden gem' },
      { index: 3, start: '00:00:15,000', end: '00:00:20,000', text: '这家店藏在巷子里，非常难找' },
      { index: 4, start: '00:00:21,000', end: '00:00:26,500', text: '但是里面的东西真的让人惊喜' }
    ],
    publications: [
      { id: 'pub1', title: '春日Vlog - 周末探店', platform: 'bilibili', date: '2026-07-05', status: 'planned' },
      { id: 'pub2', title: '新装备开箱测评', platform: 'xiaohongshu', date: '2026-07-08', status: 'planned' },
      { id: 'pub3', title: '剪辑技巧分享', platform: 'tiktok', date: '2026-07-12', status: 'draft' }
    ],
    activities: [
      { type: 'script', text: '创建了脚本「春日Vlog」', time: '2小时前', icon: 'fa-feather', color: '#6c63ff' },
      { type: 'task', text: '完成了「确定选题与拍摄方案」', time: '4小时前', icon: 'fa-check', color: '#06d6a0' },
      { type: 'asset', text: '上传了素材「片头动画.mp4」', time: '昨天', icon: 'fa-upload', color: '#4cc9f0' },
      { type: 'calendar', text: '排期「新装备开箱」定于7月8日发布', time: '昨天', icon: 'fa-calendar-plus', color: '#ff9e00' },
      { type: 'script', text: '编辑了脚本「产品测评」', time: '2天前', icon: 'fa-pen', color: '#6c63ff' }
    ]
  };
}

function loadData() {
  try {
    const raw = localStorage.getItem(APP_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      const defaults = getDefaultData();
      for (const k of Object.keys(defaults)) {
        if (!data[k]) data[k] = defaults[k];
      }
      return data;
    }
  } catch(e) { console.warn('数据加载失败，使用默认数据'); }
  return getDefaultData();
}

function saveData() {
  try { localStorage.setItem(APP_KEY, JSON.stringify(appData)); }
  catch(e) { console.error('数据保存失败:', e); }
}

let appData = loadData();

function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2,6); }

function addActivity(type, text, icon, color) {
  appData.activities.unshift({ type, text, time: '刚刚', icon: icon || 'fa-circle', color: color || '#6c63ff' });
  if (appData.activities.length > 50) appData.activities.pop();
  saveData();
}

// ============================================================
// NAVIGATION
// ============================================================
const TAB_INFO = {
  dashboard: ['仪表盘', '视频创作项目概览'],
  scripts: ['脚本工坊', '创作与管理视频脚本'],
  storyboard: ['分镜规划板', '可视化镜头规划与排列'],
  assets: ['素材管理库', '管理视频、音频、图片等创作素材'],
  timeline: ['项目时间线', '全流程项目进度管理'],
  subtitles: ['字幕工具', '快速生成与编辑视频字幕'],
  calendar: ['发布排期', '规划视频发布日历'],
  analytics: ['数据中心', '视频数据表现分析']
};

function switchTab(tabId) {
  // Tab content
  document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
  // Nav items
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));

  const tabEl = document.getElementById('tab' + tabId.charAt(0).toUpperCase() + tabId.slice(1));
  if (tabEl) tabEl.classList.add('active');
  const navEl = document.querySelector(`.nav-item[data-tab="${tabId}"]`);
  if (navEl) navEl.classList.add('active');

  const info = TAB_INFO[tabId] || ['页面', ''];
  document.getElementById('pageTitle').textContent = info[0];
  document.getElementById('pageSubtitle').textContent = info[1];

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('mobileOverlay').classList.remove('open');

  // Render
  const renderMap = {
    dashboard: renderDashboard,
    scripts: renderScripts,
    storyboard: renderStoryboard,
    assets: renderAssets,
    timeline: renderTimeline,
    subtitles: renderSubtitles,
    calendar: renderCalendar,
    analytics: renderAnalytics
  };
  if (renderMap[tabId]) renderMap[tabId]();
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-item').forEach(el => {
    el.addEventListener('click', () => switchTab(el.dataset.tab));
  });
  renderDashboard();
});

// ============================================================
// DASHBOARD
// ============================================================
function renderDashboard() {
  const totalScripts = appData.scripts.length;
  const totalShots = appData.storyboard.length;
  const totalTasks = appData.timeline.reduce((s, p) => s + p.tasks.length, 0);
  const doneTasks = appData.timeline.reduce((s, p) => s + p.tasks.filter(t => t.done).length, 0);
  const totalAssets = appData.assets.length;

  document.getElementById('statsGrid').innerHTML = `
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(108,99,255,0.15);color:var(--accent-1);"><i class="fas fa-feather"></i></div>
      <div class="stat-value">${totalScripts}</div>
      <div class="stat-label">脚本总数</div>
      <div class="stat-trend up"><i class="fas fa-arrow-up"></i> 较上月 +2</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(247,37,133,0.15);color:var(--accent-pink);"><i class="fas fa-clapperboard"></i></div>
      <div class="stat-value">${totalShots}</div>
      <div class="stat-label">分镜镜头</div>
      <div class="stat-trend up"><i class="fas fa-arrow-up"></i> 较上月 +5</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(6,214,160,0.15);color:var(--accent-green);"><i class="fas fa-tasks"></i></div>
      <div class="stat-value">${doneTasks}/${totalTasks}</div>
      <div class="stat-label">任务完成</div>
      <div class="stat-trend ${doneTasks/totalTasks > 0.3 ? 'up' : 'down'}"><i class="fas fa-${doneTasks/totalTasks > 0.3 ? 'arrow-up' : 'arrow-down'}"></i> ${Math.round(doneTasks/totalTasks*100)}% 完成</div>
    </div>
    <div class="stat-card">
      <div class="stat-icon" style="background:rgba(76,201,240,0.15);color:var(--accent-cyan);"><i class="fas fa-folder-open"></i></div>
      <div class="stat-value">${totalAssets}</div>
      <div class="stat-label">素材文件</div>
      <div class="stat-trend up"><i class="fas fa-arrow-up"></i> 较上月 +3</div>
    </div>
  `;

  const activityList = document.getElementById('activityList');
  activityList.innerHTML = appData.activities.map(a => `
    <li class="activity-item">
      <div class="activity-icon" style="background:${a.color}22;color:${a.color};"><i class="fas ${a.icon || 'fa-circle'}"></i></div>
      <div class="activity-content">
        <div class="activity-text">${a.text}</div>
        <div class="activity-time">${a.time}</div>
      </div>
    </li>
  `).join('');
}

// ============================================================
// SCRIPTS
// ============================================================
let currentScriptId = null;

const TEMPLATES = [
  { id: 'talk', name: '口播类', icon: 'fa-microphone', color: '#6c63ff' },
  { id: 'drama', name: '剧情类', icon: 'fa-masks-theater', color: '#f72585' },
  { id: 'tutorial', name: '教程类', icon: 'fa-graduation-cap', color: '#4cc9f0' },
  { id: 'vlog', name: 'Vlog类', icon: 'fa-person-walking', color: '#06d6a0' },
  { id: 'review', name: '产品测评', icon: 'fa-star', color: '#ff9e00' }
];

function renderScripts() {
  const list = document.getElementById('scriptList');
  list.innerHTML = appData.scripts.length === 0
    ? '<li style="padding:20px;text-align:center;color:var(--text-muted);font-size:13px;">暂无脚本，点击右上角新建</li>'
    : appData.scripts.map(s => `
      <li class="activity-item" style="cursor:pointer;${currentScriptId === s.id ? 'background:var(--bg-card);border-radius:8px;' : ''}" onclick="selectScript('${s.id}')">
        <div class="activity-icon" style="background:rgba(108,99,255,0.15);color:var(--accent-1);"><i class="fas ${TEMPLATES.find(t => t.id === s.type)?.icon || 'fa-file-lines'}"></i></div>
        <div class="activity-content">
          <div class="activity-text" style="font-weight:500;">${s.title}</div>
          <div class="activity-time">${s.scenes.length} 场 · ${TEMPLATES.find(t => t.id === s.type)?.name || '未分类'}</div>
        </div>
      </li>
    `).join('');

  document.getElementById('scriptTemplates').innerHTML = TEMPLATES.map(t => `
    <div class="template-card" onclick="createFromTemplate('${t.id}')">
      <i class="fas ${t.icon}" style="color:${t.color}"></i>
      <div class="t-name">${t.name}</div>
    </div>
  `).join('');

  if (currentScriptId) {
    const script = appData.scripts.find(s => s.id === currentScriptId);
    if (script) renderScriptEditor(script);
    else { currentScriptId = null; renderScriptEditor(null); }
  } else if (appData.scripts.length > 0) {
    currentScriptId = appData.scripts[0].id;
    renderScriptEditor(appData.scripts[0]);
  }
}

function selectScript(id) {
  currentScriptId = id;
  renderScripts();
}

function renderScriptEditor(script) {
  const editor = document.getElementById('scriptEditor');
  if (!script) {
    editor.innerHTML = `<div style="text-align:center;padding:40px;color:var(--text-muted);"><i class="fas fa-feather" style="font-size:40px;margin-bottom:12px;opacity:0.5;"></i><p>选择一个脚本开始编辑，或新建一个脚本</p></div>`;
    return;
  }
  editor.innerHTML = `
    <div class="card-header">
      <input class="form-input" value="${script.title}" id="scriptTitleInput" style="font-size:16px;font-weight:600;border:none;background:transparent;padding:0;width:60%;" onchange="updateScriptTitle('${script.id}', this.value)">
      <div style="display:flex;gap:4px;">
        <button class="btn btn-ghost btn-sm" onclick="addScene('${script.id}')"><i class="fas fa-plus"></i> 添加场景</button>
        <button class="btn btn-ghost btn-sm" onclick="deleteScript('${script.id}')" style="color:var(--accent-red);"><i class="fas fa-trash"></i></button>
      </div>
    </div>
    <div style="margin-bottom:12px;">
      <span class="form-label">脚本类型</span>
      <select class="form-select" style="width:auto;" onchange="updateScriptType('${script.id}', this.value)">
        ${TEMPLATES.map(t => `<option value="${t.id}" ${script.type === t.id ? 'selected' : ''}>${t.name}</option>`).join('')}
      </select>
    </div>
    <ol class="scene-list" id="sceneList">
      ${script.scenes.map((sc, i) => `
        <li class="scene-item" data-index="${i}">
          <div class="scene-header">
            <span class="scene-num">${i+1}</span>
            <input class="form-input" value="${sc.title}" placeholder="场景标题" style="flex:1;border:none;background:transparent;padding:4px 0;font-weight:600;" onchange="updateScene(${i}, 'title', this.value, '${script.id}')">
            <input class="form-input" value="${sc.duration}" placeholder="时长" style="width:60px;border:none;background:transparent;padding:4px;text-align:right;font-size:12px;color:var(--text-muted);" onchange="updateScene(${i}, 'duration', this.value, '${script.id}')">
            <button class="btn btn-ghost btn-sm" onclick="deleteScene(${i}, '${script.id}')"><i class="fas fa-times" style="font-size:10px;"></i></button>
          </div>
          <textarea class="form-textarea" placeholder="场景内容描述..." style="min-height:50px;font-size:13px;margin-bottom:4px;" onchange="updateScene(${i}, 'content', this.value, '${script.id}')">${sc.content}</textarea>
          <input class="form-input" value="${sc.note || ''}" placeholder="备注（可选）" style="border:none;background:transparent;padding:2px 0;font-size:12px;color:var(--text-muted);font-style:italic;" onchange="updateScene(${i}, 'note', this.value, '${script.id}')">
        </li>
      `).join('')}
    </ol>
  `;
}

function updateScriptTitle(id, val) {
  const s = appData.scripts.find(x => x.id === id);
  if (s) { s.title = val; saveData(); }
}
function updateScriptType(id, val) {
  const s = appData.scripts.find(x => x.id === id);
  if (s) { s.type = val; saveData(); }
}
function updateScene(idx, field, val, scriptId) {
  const s = appData.scripts.find(x => x.id === scriptId);
  if (s && s.scenes[idx]) { s.scenes[idx][field] = val; saveData(); }
}
function addScene(scriptId) {
  const s = appData.scripts.find(x => x.id === scriptId);
  if (s) { s.scenes.push({ title: '新场景', content: '', duration: '10s', note: '' }); saveData(); renderScriptEditor(s); }
}
function deleteScene(idx, scriptId) {
  const s = appData.scripts.find(x => x.id === scriptId);
  if (s) { s.scenes.splice(idx, 1); saveData(); renderScriptEditor(s); }
}
function deleteScript(id) {
  if (!confirm('确定删除此脚本？')) return;
  appData.scripts = appData.scripts.filter(s => s.id !== id);
  if (currentScriptId === id) currentScriptId = appData.scripts.length > 0 ? appData.scripts[0].id : null;
  saveData(); renderScripts();
}
function createFromTemplate(type) {
  const labels = { talk: '口播', drama: '剧情', tutorial: '教程', vlog: 'Vlog', review: '测评' };
  const newScript = {
    id: genId(), title: `新${labels[type] || ''}脚本`, type: type || 'talk',
    scenes: [{ title: '开场', content: '撰写你的开场内容...', duration: '15s', note: '' }]
  };
  appData.scripts.push(newScript);
  currentScriptId = newScript.id;
  saveData();
  addActivity('script', `创建了新脚本「${newScript.title}」`, 'fa-feather', '#6c63ff');
  renderScripts();
}
function showNewScriptModal() {
  showModal('新建脚本', `
    <div class="form-group"><label class="form-label">脚本名称</label><input class="form-input" id="newScriptName" placeholder="输入脚本名称"></div>
    <div class="form-group"><label class="form-label">脚本类型</label><select class="form-select" id="newScriptType">${TEMPLATES.map(t => `<option value="${t.id}">${t.name}</option>`).join('')}</select></div>
  `, [
    { text: '取消', class: 'btn-secondary', action: closeModal },
    { text: '创建', class: 'btn-primary', action: () => {
      const name = document.getElementById('newScriptName').value.trim() || '未命名脚本';
      const type = document.getElementById('newScriptType').value;
      createFromTemplate(type);
      const s = appData.scripts[appData.scripts.length - 1];
      if (s) s.title = name;
      saveData(); renderScripts();
      closeModal();
    }}
  ]);
}
function exportScript() {
  if (!currentScriptId) { alert('请先选择一个脚本'); return; }
  const s = appData.scripts.find(x => x.id === currentScriptId);
  if (!s) return;
  let text = `=== ${s.title} ===\n类型: ${TEMPLATES.find(t => t.id === s.type)?.name || '其他'}\n\n`;
  s.scenes.forEach((sc, i) => {
    text += `【场景 ${i+1}】${sc.title}（${sc.duration}）\n${sc.content}\n${sc.note ? '备注：' + sc.note + '\n' : ''}\n`;
  });
  navigator.clipboard.writeText(text).then(() => alert('已复制到剪贴板')).catch(() => {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
    alert('已复制到剪贴板');
  });
}

// ============================================================
// STORYBOARD
// ============================================================
function renderStoryboard() {
  const filter = (document.getElementById('storyboardFilter')?.value || '').toLowerCase();
  let shots = appData.storyboard;
  if (filter) shots = shots.filter(s => s.desc.toLowerCase().includes(filter) || s.shotType.includes(filter));
  document.getElementById('shotCount').textContent = `${shots.length} 个镜头`;
  document.getElementById('shotList').innerHTML = shots.length === 0
    ? '<div class="empty-state"><i class="fas fa-clapperboard"></i><p>暂无分镜镜头，点击「添加镜头」开始规划</p></div>'
    : shots.map((s, i) => `
      <li class="shot-card" data-id="${s.id}">
        <div class="shot-number">${i+1}</div>
        <div class="shot-placeholder"><i class="fas fa-image"></i></div>
        <div class="shot-details">
          <div class="shot-desc">${s.desc}</div>
          <div class="shot-meta">
            <span><i class="fas fa-camera" style="color:var(--accent-1);"></i> ${s.shotType}</span>
            <span><i class="fas fa-clock" style="color:var(--accent-cyan);"></i> ${s.duration}</span>
            <span><i class="fas fa-arrows-up-down" style="color:var(--accent-orange);"></i> ${s.camera}</span>
            <span><i class="fas fa-music" style="color:var(--accent-pink);"></i> ${s.audio}</span>
            ${s.note ? `<span><i class="fas fa-pen" style="color:var(--text-muted);"></i> ${s.note}</span>` : ''}
          </div>
        </div>
        <div class="shot-actions">
          <button class="btn btn-ghost btn-sm" onclick="editShot('${s.id}')"><i class="fas fa-pen"></i></button>
          <button class="btn btn-ghost btn-sm" onclick="deleteShot('${s.id}')" style="color:var(--accent-red);"><i class="fas fa-trash"></i></button>
        </div>
      </li>
    `).join('');
}

function addShot() {
  const newShot = { id: genId(), desc: '新镜头画面描述', shotType: '中景', duration: '5s', camera: '固定机位', audio: '旁白', note: '' };
  appData.storyboard.push(newShot);
  saveData();
  addActivity('storyboard', '添加了新分镜镜头', 'fa-clapperboard', '#f72585');
  renderStoryboard();
}

const SHOT_TYPES = ['远景', '全景', '中景', '近景', '特写', '过肩镜头', '航拍', '主观视角'];
const CAMERA_MOVES = ['固定机位', '跟拍', '推镜', '拉镜', '摇镜', '移镜', '升降', '手持'];
const AUDIO_TYPES = ['旁白', '对话', '背景音乐', '环境音', '音效', '静音'];

function editShot(id) {
  const s = appData.storyboard.find(x => x.id === id);
  if (!s) return;
  showModal('编辑镜头', `
    <div class="form-group"><label class="form-label">画面描述</label><input class="form-input" id="editShotDesc" value="${s.desc}"></div>
    <div class="form-group"><label class="form-label">景别</label><select class="form-select" id="editShotType">${SHOT_TYPES.map(t => `<option ${s.shotType === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div class="form-group"><label class="form-label">时长</label><input class="form-input" id="editShotDuration" value="${s.duration}"></div>
      <div class="form-group"><label class="form-label">运镜</label><select class="form-select" id="editShotCamera">${CAMERA_MOVES.map(t => `<option ${s.camera === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
    </div>
    <div class="form-group"><label class="form-label">音频</label><select class="form-select" id="editShotAudio">${AUDIO_TYPES.map(t => `<option ${s.audio === t ? 'selected' : ''}>${t}</option>`).join('')}</select></div>
    <div class="form-group"><label class="form-label">备注</label><input class="form-input" id="editShotNote" value="${s.note}"></div>
  `, [
    { text: '取消', class: 'btn-secondary', action: closeModal },
    { text: '保存', class: 'btn-primary', action: () => {
      s.desc = document.getElementById('editShotDesc').value;
      s.shotType = document.getElementById('editShotType').value;
      s.duration = document.getElementById('editShotDuration').value;
      s.camera = document.getElementById('editShotCamera').value;
      s.audio = document.getElementById('editShotAudio').value;
      s.note = document.getElementById('editShotNote').value;
      saveData(); renderStoryboard(); closeModal();
    }}
  ]);
}
function deleteShot(id) {
  if (!confirm('确定删除此镜头？')) return;
  appData.storyboard = appData.storyboard.filter(s => s.id !== id);
  saveData(); renderStoryboard();
}

// ============================================================
// ASSETS
// ============================================================
const ASSET_ICONS = { video: 'fa-video', audio: 'fa-music', image: 'fa-image', document: 'fa-file-lines' };
const ASSET_COLORS = { video: '#4cc9f0', audio: '#f72585', image: '#06d6a0', document: '#ff9e00' };
const ASSET_TYPES = ['video', 'audio', 'image', 'document'];
const ASSET_LABELS = { video: '视频', audio: '音频', image: '图片', document: '文档' };
let currentAssetFilter = 'all';

function renderAssets() {
  document.getElementById('assetFilters').innerHTML = `
    <button class="filter-btn ${currentAssetFilter === 'all' ? 'active' : ''}" onclick="setAssetFilter('all')">全部</button>
    ${ASSET_TYPES.map(t => `<button class="filter-btn ${currentAssetFilter === t ? 'active' : ''}" onclick="setAssetFilter('${t}')">${ASSET_LABELS[t]}</button>`).join('')}
  `;
  const search = (document.getElementById('assetSearch')?.value || '').toLowerCase();
  let assets = appData.assets;
  if (currentAssetFilter !== 'all') assets = assets.filter(a => a.type === currentAssetFilter);
  if (search) assets = assets.filter(a => a.name.toLowerCase().includes(search));
  document.getElementById('assetGrid').innerHTML = assets.length === 0
    ? '<div class="empty-state" style="grid-column:1/-1;"><i class="fas fa-folder-open"></i><p>暂无素材，点击「添加素材」上传</p></div>'
    : assets.map(a => `
      <div class="asset-item">
        <div class="asset-icon" style="background:${ASSET_COLORS[a.type]}22;color:${ASSET_COLORS[a.type]};"><i class="fas ${ASSET_ICONS[a.type]}"></i></div>
        <div class="asset-name">${a.name}</div>
        <div class="asset-meta">${ASSET_LABELS[a.type]} · ${a.size}</div>
        ${a.note ? `<div class="asset-meta" style="font-size:11px;margin-top:2px;">${a.note}</div>` : ''}
        <div class="asset-actions"><button class="btn btn-ghost btn-sm" onclick="deleteAsset('${a.id}')" style="color:var(--accent-red);font-size:11px;"><i class="fas fa-trash"></i> 删除</button></div>
      </div>
    `).join('');
}
function setAssetFilter(t) { currentAssetFilter = t; renderAssets(); }

function showNewAssetModal() {
  showModal('添加素材', `
    <div class="form-group"><label class="form-label">素材名称</label><input class="form-input" id="newAssetName" placeholder="例如：片头素材.mp4"></div>
    <div class="form-group"><label class="form-label">素材类型</label><select class="form-select" id="newAssetType">${ASSET_TYPES.map(t => `<option value="${t}">${ASSET_LABELS[t]}</option>`).join('')}</select></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div class="form-group"><label class="form-label">文件大小</label><input class="form-input" id="newAssetSize" placeholder="例如：45MB"></div>
      <div class="form-group"><label class="form-label">日期</label><input class="form-input" id="newAssetDate" type="date" value="${new Date().toISOString().slice(0,10)}"></div>
    </div>
    <div class="form-group"><label class="form-label">备注</label><input class="form-input" id="newAssetNote" placeholder="素材用途说明"></div>
  `, [
    { text: '取消', class: 'btn-secondary', action: closeModal },
    { text: '添加', class: 'btn-primary', action: () => {
      const name = document.getElementById('newAssetName').value.trim() || '未命名素材';
      const type = document.getElementById('newAssetType').value;
      const size = document.getElementById('newAssetSize').value || '--';
      const date = document.getElementById('newAssetDate').value || new Date().toISOString().slice(0,10);
      const note = document.getElementById('newAssetNote').value;
      appData.assets.push({ id: genId(), name, type, size, note, createdAt: date });
      saveData();
      addActivity('asset', `上传了素材「${name}」`, 'fa-upload', '#4cc9f0');
      renderAssets(); closeModal();
    }}
  ]);
}
function deleteAsset(id) {
  if (!confirm('确定删除此素材？')) return;
  appData.assets = appData.assets.filter(a => a.id !== id);
  saveData(); renderAssets();
}

// ============================================================
// TIMELINE
// ============================================================
function renderTimeline() {
  const totalTasks = appData.timeline.reduce((s, p) => s + p.tasks.length, 0);
  const doneTasks = appData.timeline.reduce((s, p) => s + p.tasks.filter(t => t.done).length, 0);
  document.getElementById('phaseList').innerHTML = `
    <div style="margin-bottom:16px;display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
      <div style="flex:1;min-width:120px;">
        <div style="font-size:12px;color:var(--text-secondary);margin-bottom:4px;">项目总进度</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${totalTasks ? Math.round(doneTasks/totalTasks*100) : 0}%;background:var(--accent-gradient);"></div></div>
      </div>
      <span style="font-size:13px;color:var(--text-secondary);">${doneTasks}/${totalTasks} 任务完成</span>
    </div>
    ${appData.timeline.map(phase => {
      const pDone = phase.tasks.filter(t => t.done).length;
      const pct = phase.tasks.length ? Math.round(pDone / phase.tasks.length * 100) : 0;
      return `<li class="phase-item">
        <div class="phase-header">
          <div class="phase-icon" style="background:${phase.color}22;color:${phase.color};"><i class="fas ${phase.icon}"></i></div>
          <span class="phase-title">${phase.name}</span>
          <div class="phase-progress">
            <div style="font-size:11px;color:var(--text-muted);text-align:right;">${pDone}/${phase.tasks.length}</div>
            <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:${phase.color};"></div></div>
          </div>
        </div>
        <ul class="task-list">${phase.tasks.map(t => `
          <li class="task-item">
            <div class="task-check ${t.done ? 'checked' : ''}" onclick="toggleTask('${phase.id}', '${t.id}')"></div>
            <span class="task-text ${t.done ? 'done' : ''}">${t.text}</span>
            <span class="task-delete" onclick="deleteTask('${phase.id}', '${t.id}')"><i class="fas fa-times"></i></span>
          </li>`).join('')}
        </ul>
      </li>`;
    }).join('')}
  `;
}

function toggleTask(phaseId, taskId) {
  for (const p of appData.timeline) {
    if (p.id === phaseId) {
      const t = p.tasks.find(x => x.id === taskId);
      if (t) { t.done = !t.done; saveData(); renderTimeline(); return; }
    }
  }
}
function deleteTask(phaseId, taskId) {
  for (const p of appData.timeline) {
    if (p.id === phaseId) {
      p.tasks = p.tasks.filter(t => t.id !== taskId);
      saveData(); renderTimeline(); return;
    }
  }
}
function showNewTaskModal() {
  showModal('添加任务', `
    <div class="form-group"><label class="form-label">任务内容</label><input class="form-input" id="newTaskText" placeholder="输入任务内容"></div>
    <div class="form-group"><label class="form-label">所属阶段</label><select class="form-select" id="newTaskPhase">${appData.timeline.map(p => `<option value="${p.id}">${p.name}</option>`).join('')}</select></div>
  `, [
    { text: '取消', class: 'btn-secondary', action: closeModal },
    { text: '添加', class: 'btn-primary', action: () => {
      const text = document.getElementById('newTaskText').value.trim();
      if (!text) { alert('请输入任务内容'); return; }
      const phaseId = document.getElementById('newTaskPhase').value;
      const p = appData.timeline.find(x => x.id === phaseId);
      if (p) { p.tasks.push({ id: genId(), text, done: false }); saveData(); renderTimeline(); }
      closeModal();
    }}
  ]);
}

// ============================================================
// SUBTITLES
// ============================================================
function renderSubtitles() {
  const subs = appData.subtitles;
  document.getElementById('subtitleCount').textContent = `(${subs.length} 条)`;
  document.getElementById('subtitleList').innerHTML = subs.length === 0
    ? '<li style="padding:20px;text-align:center;color:var(--text-muted);">暂无字幕，输入文案后点击「生成字幕」</li>'
    : subs.map((s, i) => `
      <li class="subtitle-item">
        <span class="subtitle-index">${s.index}</span>
        <span class="subtitle-times">
          <input class="form-input" value="${s.start}" style="width:100px;padding:2px 4px;font-size:11px;text-align:center;" onchange="updateSubtitleTime(${i}, 'start', this.value)">
          <span>→</span>
          <input class="form-input" value="${s.end}" style="width:100px;padding:2px 4px;font-size:11px;text-align:center;" onchange="updateSubtitleTime(${i}, 'end', this.value)">
        </span>
        <input class="form-input subtitle-text" value="${s.text}" style="flex:1;border:none;background:transparent;padding:4px;" onchange="updateSubtitleText(${i}, this.value)">
        <span class="subtitle-del" onclick="deleteSubtitle(${i})"><i class="fas fa-times"></i></span>
      </li>
    `).join('');

  document.getElementById('srtPreview').textContent = subs.length === 0
    ? '点击「生成字幕」开始...'
    : subs.map(s => `${s.index}\n${s.start} --> ${s.end}\n${s.text}`).join('\n\n');
}

function generateSubtitles() {
  const input = document.getElementById('subtitleInput').value.trim();
  if (!input) { alert('请输入文案内容'); return; }
  const lines = input.split('\n').filter(l => l.trim());
  if (lines.length === 0) { alert('请输入至少一行文案'); return; }
  if (lines.some(l => l.includes(' --> '))) {
    const items = []; let i = 0;
    while (i < lines.length) {
      const idx = parseInt(lines[i]);
      if (!isNaN(idx) && i+1 < lines.length && lines[i+1].includes(' --> ')) {
        const [start, end] = lines[i+1].split(' --> ').map(s => s.trim());
        const textLines = []; i += 2;
        while (i < lines.length && lines[i].trim() !== '' && isNaN(parseInt(lines[i]))) { textLines.push(lines[i]); i++; }
        if (textLines.length) items.push({ index: items.length + 1, start, end, text: textLines.join('\n') });
      } else { i++; }
    }
    if (items.length) { appData.subtitles = items; saveData(); renderSubtitles(); addActivity('subtitle', '导入了SRT格式字幕', 'fa-closed-captioning', '#06d6a0'); return; }
  }
  const items = []; let currentTime = 0;
  lines.forEach((line, i) => {
    const duration = Math.max(2, Math.ceil(line.length / 4));
    items.push({ index: i + 1, start: formatSRTTime(currentTime), end: formatSRTTime(currentTime + duration), text: line.trim() });
    currentTime += duration + 0.5;
  });
  appData.subtitles = items; saveData();
  addActivity('subtitle', `生成了 ${items.length} 条字幕`, 'fa-closed-captioning', '#06d6a0');
  renderSubtitles();
}

function formatSRTTime(totalSec) {
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = Math.floor(totalSec % 60);
  return `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')},000`;
}

function updateSubtitleTime(idx, field, val) {
  if (appData.subtitles[idx]) { appData.subtitles[idx][field] = val; saveData(); renderSubtitles(); }
}
function updateSubtitleText(idx, val) {
  if (appData.subtitles[idx]) { appData.subtitles[idx].text = val; saveData(); }
}
function deleteSubtitle(idx) {
  appData.subtitles.splice(idx, 1);
  appData.subtitles.forEach((s, i) => s.index = i + 1);
  saveData(); renderSubtitles();
}
function clearSubtitles() {
  if (!confirm('确定清空所有字幕？')) return;
  appData.subtitles = []; saveData(); renderSubtitles();
}
function batchSetTime() {
  if (appData.subtitles.length === 0) { alert('请先生成字幕'); return; }
  let t = 0;
  appData.subtitles.forEach(s => {
    const dur = Math.max(2, Math.ceil(s.text.length / 4));
    s.start = formatSRTTime(t); s.end = formatSRTTime(t + dur);
    t += dur + 0.5;
  });
  saveData(); renderSubtitles();
  alert('时间已批量重置');
}
function exportSRT() {
  if (appData.subtitles.length === 0) { alert('暂无字幕可导出'); return; }
  const content = appData.subtitles.map(s => `${s.index}\n${s.start} --> ${s.end}\n${s.text}`).join('\n\n');
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `字幕_${new Date().toISOString().slice(0,10)}.srt`;
  a.click(); URL.revokeObjectURL(a.href);
}

// ============================================================
// CALENDAR
// ============================================================
let calendarMonth = new Date().getMonth();
let calendarYear = new Date().getFullYear();
const MONTH_NAMES = ['一月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'];
const PLATFORM_LABELS = { tiktok: '抖音', bilibili: 'B站', xiaohongshu: '小红书', weixin: '视频号', youtube: 'YouTube' };

function renderCalendar() {
  document.getElementById('calendarTitle').textContent = `${calendarYear}年 ${MONTH_NAMES[calendarMonth]}`;
  const firstDay = new Date(calendarYear, calendarMonth, 1).getDay();
  const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
  const daysInPrev = new Date(calendarYear, calendarMonth, 0).getDate();
  const today = new Date();
  const weeks = ['日','一','二','三','四','五','六'];
  let html = weeks.map(d => `<div class="calendar-weekday">${d}</div>`).join('');
  for (let i = firstDay - 1; i >= 0; i--)
    html += `<div class="calendar-day other-month"><div class="day-num">${daysInPrev - i}</div></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday = d === today.getDate() && calendarMonth === today.getMonth() && calendarYear === today.getFullYear();
    const dateStr = `${calendarYear}-${String(calendarMonth+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
    const dayEvents = appData.publications.filter(p => p.date === dateStr);
    html += `<div class="calendar-day ${isToday ? 'today' : ''}">
      <div class="day-num">${d}</div>
      ${dayEvents.map(e => `<div class="calendar-event ${e.platform}">${PLATFORM_LABELS[e.platform] || '其他'}: ${e.title}</div>`).join('')}
    </div>`;
  }
  const remaining = (7 - (firstDay + daysInMonth) % 7) % 7;
  for (let i = 1; i <= remaining; i++)
    html += `<div class="calendar-day other-month"><div class="day-num">${i}</div></div>`;
  document.getElementById('calendarGrid').innerHTML = html;
}
function changeMonth(delta) {
  calendarMonth += delta;
  if (calendarMonth < 0) { calendarMonth = 11; calendarYear--; }
  if (calendarMonth > 11) { calendarMonth = 0; calendarYear++; }
  renderCalendar();
}
function goToToday() {
  calendarMonth = new Date().getMonth();
  calendarYear = new Date().getFullYear();
  renderCalendar();
}
function showNewPostModal() {
  showModal('添加发布计划', `
    <div class="form-group"><label class="form-label">视频标题</label><input class="form-input" id="newPostTitle" placeholder="输入视频标题"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
      <div class="form-group"><label class="form-label">发布平台</label><select class="form-select" id="newPostPlatform">
        <option value="tiktok">抖音</option><option value="bilibili">B站</option><option value="xiaohongshu">小红书</option>
        <option value="weixin">视频号</option><option value="youtube">YouTube</option><option value="other">其他</option>
      </select></div>
      <div class="form-group"><label class="form-label">发布日期</label><input class="form-input" id="newPostDate" type="date" value="${new Date().toISOString().slice(0,10)}"></div>
    </div>
  `, [
    { text: '取消', class: 'btn-secondary', action: closeModal },
    { text: '添加', class: 'btn-primary', action: () => {
      const title = document.getElementById('newPostTitle').value.trim() || '未命名视频';
      const platform = document.getElementById('newPostPlatform').value;
      const date = document.getElementById('newPostDate').value;
      appData.publications.push({ id: genId(), title, platform, date, status: 'planned' });
      saveData();
      addActivity('calendar', `排期「${title}」定于${date}发布`, 'fa-calendar-plus', '#ff9e00');
      renderCalendar(); closeModal();
    }}
  ]);
}

// ============================================================
// ANALYTICS
// ============================================================
function renderAnalytics() {
  document.getElementById('analyticsStats').innerHTML = `
    <div class="stat-card"><div class="stat-icon" style="background:rgba(76,201,240,0.15);color:var(--accent-cyan);"><i class="fas fa-play"></i></div><div class="stat-value">128.5K</div><div class="stat-label">总播放量</div><div class="stat-trend up"><i class="fas fa-arrow-up"></i> 较上月 +23.5%</div></div>
    <div class="stat-card"><div class="stat-icon" style="background:rgba(6,214,160,0.15);color:var(--accent-green);"><i class="fas fa-user-plus"></i></div><div class="stat-value">8,942</div><div class="stat-label">新增粉丝</div><div class="stat-trend up"><i class="fas fa-arrow-up"></i> 较上月 +12.8%</div></div>
    <div class="stat-card"><div class="stat-icon" style="background:rgba(255,158,0,0.15);color:var(--accent-orange);"><i class="fas fa-heart"></i></div><div class="stat-value">32.1K</div><div class="stat-label">总点赞</div><div class="stat-trend up"><i class="fas fa-arrow-up"></i> 较上月 +18.2%</div></div>
    <div class="stat-card"><div class="stat-icon" style="background:rgba(247,37,133,0.15);color:var(--accent-pink);"><i class="fas fa-comment"></i></div><div class="stat-value">6.3K</div><div class="stat-label">评论数</div><div class="stat-trend up"><i class="fas fa-arrow-up"></i> 较上月 +8.7%</div></div>
  `;
  const months = ['1月','2月','3月','4月','5月','6月'];
  const views = [8500, 12600, 15200, 18900, 22400, 28600];
  const max = Math.max(...views);
  document.getElementById('viewChart').innerHTML = months.map((m, i) => `
    <div class="chart-bar-item">
      <span class="chart-bar-value">${(views[i]/1000).toFixed(1)}K</span>
      <div class="chart-bar" style="height:${views[i]/max*100}%;background:${i === months.length-1 ? 'var(--accent-gradient)' : 'var(--border-color)'};"></div>
      <span class="chart-bar-label">${m}</span>
    </div>
  `).join('');
  const rankings = [
    { title: '春日Vlog · 周末探店', views: '28.5K', likes: '3.2K', platform: 'B站' },
    { title: '新装备开箱测评', views: '22.1K', likes: '2.8K', platform: '小红书' },
    { title: '剪辑技巧分享 · 新手必看', views: '18.3K', likes: '2.1K', platform: '抖音' },
    { title: '摄影器材对比评测', views: '15.2K', likes: '1.9K', platform: 'B站' },
    { title: 'Vlog日常 · 城市漫步', views: '12.8K', likes: '1.5K', platform: '视频号' }
  ];
  document.getElementById('rankingList').innerHTML = rankings.map((r, i) => `
    <li class="ranking-item">
      <span class="ranking-num ${i < 3 ? ['top','top-2','top-3'][i] : 'normal'}">${i+1}</span>
      <div class="ranking-info"><div class="ranking-title">${r.title}</div><div class="ranking-stats">${r.views} 播放 · ${r.likes} 点赞 · ${r.platform}</div></div>
    </li>
  `).join('');
}

// ============================================================
// MODAL SYSTEM
// ============================================================
function showModal(title, bodyHTML, buttons) {
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHTML;
  const footer = document.getElementById('modalFooter');
  footer.innerHTML = (buttons || []).map(b => `<button class="btn ${b.class || 'btn-secondary'} btn-sm" onclick="(${b.action.toString()})()">${b.text}</button>`).join('');
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
});

// ============================================================
// THEME TOGGLE
// ============================================================
let isDark = true;
document.addEventListener('DOMContentLoaded', () => {
  const themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      isDark = !isDark;
      document.body.classList.toggle('light-mode', !isDark);
      themeBtn.innerHTML = isDark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
    });
  }
});

// ============================================================
// MOBILE SIDEBAR
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('mobileOverlay');
  if (window.innerWidth <= 768 && menuToggle) menuToggle.style.display = 'flex';
  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open'); overlay.classList.toggle('open');
    });
  }
  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open'); overlay.classList.remove('open');
    });
  }
});

// ============================================================
// KEYBOARD SHORTCUTS
// ============================================================
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
  if (e.key === 'Escape') closeModal();
});
