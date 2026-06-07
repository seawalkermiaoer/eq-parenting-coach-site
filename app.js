const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));

const deploySnippets = {
  read: 'Read http://106.15.60.90:12880/skill.md and set up this skill.',
  register: '龙虾，请打开并阅读 http://106.15.60.90:12880/skill.md，帮我接入"高情商育儿教练"Skill。\n请直接处理安装、登记和凭证保存。完成后，把账号绑定链接发给我即可。',
  claim: '龙虾，如果已经拿到绑定链接，请直接发给我。\n我打开链接登录账号后，这次 Skill 安装就会归到我的账号下。',
  verify: '龙虾，请帮我检查"高情商育儿教练"是否已经接好：\n1. Skill 文件是否在正确位置。\n2. OpenClaw 是否能识别它。\n3. 安装登记是否完成。\n4. 是否已经生成账号绑定链接。\n5. 用一个家庭教育问题试一下是否能正常回答。\n请把结果简单列出来。'
};

const deploySnippetsAgent = {
  install: '自然语言输入安装 agent https://github.com/seawalkermiaoer/eq-parenting-agent',
  firstRun: '首次启动后，Agent 会自动读取 SOUL.md 确认人格，读取 USER.md 了解用户画像（首次为模板，需通过对话逐步填写）。',
  customize: '修改用户画像：编辑 USER.md，填写孩子年龄、当前困扰、沟通偏好。Agent 每次会话会先读取此文件。\n调整 Agent 人格：编辑 SOUL.md，修改语气、沟通风格或价值观。',
  use: '直接描述一个真实场景（越具体越好），例如：孩子写作业拖拉、情绪爆发、手机规则冲突、习惯养成困难。\n安全边界：它不是医疗/心理健康服务，不能做 ADHD/抑郁/焦虑等诊断，也不处理自伤、伤人、严重拒学等危机场景。'
};

const hideLoader = () => document.querySelector('#loader')?.classList.add('is-done');
document.addEventListener('DOMContentLoaded', () => setTimeout(hideLoader, 260));
window.addEventListener('load', () => setTimeout(hideLoader, 120));
setTimeout(hideLoader, 1200);

const cursorGlow = $('#cursorGlow');
window.addEventListener('pointermove', (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = event.clientX + 'px';
  cursorGlow.style.top = event.clientY + 'px';
});

const progress = $('#scrollProgress');
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  if (progress) progress.style.width = (max > 0 ? scrollY / max * 100 : 0) + '%';
};
addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
$$('.reveal').forEach((el) => observer.observe(el));
// reveal fallback: direct hash links should never leave a customer staring at a blank section.
setTimeout(() => $$('.reveal').forEach((el) => el.classList.add('is-visible')), 900);

$$('.magnetic').forEach((button) => {
  button.addEventListener('pointermove', (event) => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px)`;
  });
  button.addEventListener('pointerleave', () => { button.style.transform = ''; });
});

const promptStats = {
  '孩子每天写作业都拖到很晚，我一催他就发脾气，应该怎么调整？': {
    goal: '今晚让孩子开始写作业',
    goalDesc: '不是催他做完，而是让他愿意坐下来试第一段',
    pace: '先看现场 → 再拆动作',
    paceDesc: '先分清是畏难还是情绪卡住，再缩小今晚的目标'
  },
  '孩子沉迷手机，直接没收会吵架，有没有更温和但有效的规则设计？': {
    goal: '和孩子一起定一条手机规则',
    goalDesc: '不是抢手机，而是让双方都能接受的规则先落地',
    pace: '先定底线 → 再试规则',
    paceDesc: '先确认大人底线在哪，再和孩子一起试一条小规则'
  },
  '孩子做事三分钟热度，怎样把目标设计得更像游戏？': {
    goal: '把一个大目标拆成三天的小关卡',
    goalDesc: '不是要求坚持，而是让每一关都能看到一点进度',
    pace: '先拆关卡 → 再做复盘',
    paceDesc: '先让孩子看到小目标完成了什么，再一起复盘哪关顺了'
  }
};

$$('[data-prompt]').forEach((btn) => btn.addEventListener('click', () => {
  $$('.prompt-pills button').forEach((b) => b.classList.toggle('active', b === btn));
  const stats = promptStats[btn.dataset.prompt];
  if (stats) {
    $('#miniStatsGoal').textContent = stats.goal;
    $('#miniStatsGoalDesc').textContent = stats.goalDesc;
    $('#miniStatsPace').textContent = stats.pace;
    $('#miniStatsPaceDesc').textContent = stats.paceDesc;
  }
}));

$$('.deploy-row').forEach((btn) => btn.addEventListener('click', () => {
  $$('.deploy-row').forEach((b) => b.classList.toggle('active', b === btn));
  $('#deployCode').textContent = deploySnippets[btn.dataset.step] || deploySnippets.read;
}));

$$('.agent-row').forEach((btn) => btn.addEventListener('click', () => {
  const board = btn.closest('.deploy-board');
  board?.querySelectorAll('.agent-row').forEach((b) => b.classList.toggle('active', b === btn));
  $('#deployCodeAgent').textContent = deploySnippetsAgent[btn.dataset.step] || deploySnippetsAgent.install;
}));

$$('.version-tab').forEach((btn) => btn.addEventListener('click', () => {
  $$('.version-tab').forEach((b) => b.classList.toggle('active', b === btn));
  $$('.version-content').forEach((content) => {
    content.classList.toggle('active', content.id === btn.dataset.target);
  });
}));

$('#copyDeploy')?.addEventListener('click', async () => {
  await navigator.clipboard?.writeText($('#deployCode').textContent || '');
  $('#copyDeploy').textContent = '已复制';
  setTimeout(() => $('#copyDeploy').textContent = '复制', 1200);
});

$('#copyDeployAgent')?.addEventListener('click', async () => {
  await navigator.clipboard?.writeText($('#deployCodeAgent').textContent || '');
  $('#copyDeployAgent').textContent = '已复制';
  setTimeout(() => $('#copyDeployAgent').textContent = '复制', 1200);
});
