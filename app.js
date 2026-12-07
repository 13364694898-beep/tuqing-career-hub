const jobs = [
  {title:'阅读推广与活动运营实习生',org:'杭州市公共图书馆',kind:'图书馆',type:'library',place:'杭州',time:'实习  ·  3个月+',tag:'可留用'},
  {title:'数字资源运营实习生',org:'某知识服务平台',kind:'数字资源',type:'digital',place:'北京 / 远程',time:'实习  ·  尽快到岗',tag:'接受应届'},
  {title:'行业信息分析助理',org:'长三角产业研究院',kind:'信息分析',type:'analysis',place:'上海',time:'实习  ·  4个月',tag:'专业相关'},
  {title:'古籍数字化项目助理',org:'华东师范大学图书馆',kind:'图书馆',type:'library',place:'上海',time:'实习  ·  暑期',tag:'可开证明'},
  {title:'内容编辑 / 知识运营实习生',org:'知研文化传媒',kind:'出版传媒',type:'content',place:'广州 / 远程',time:'实习  ·  3个月',tag:'接受应届'},
  {title:'竞争情报研究实习生',org:'某科技咨询公司',kind:'信息分析',type:'analysis',place:'深圳',time:'实习  ·  4天/周',tag:'留用机会'}
];
const interview = [
  {num:'01 / 基础问题',title:'为什么选择图书情报专业？',desc:'用专业选择、能力积累和职业目标组成有逻辑的回答。'},
  {num:'02 / 岗位问题',title:'你如何完成一次信息检索？',desc:'从需求澄清到结果验证，展示你的方法和判断。'},
  {num:'03 / 项目问题',title:'介绍一个你最有成就感的项目',desc:'用 STAR 结构讲清楚你做了什么，产生了什么结果。'}
];
const jobList = document.querySelector('#jobList');
const emptyJobs = document.querySelector('#emptyJobs');
let currentFilter = 'all';
let currentQuery = '';
function renderJobs() {
  const visible = jobs.filter(function(job) {
    const matchFilter = currentFilter === 'all' || job.type === currentFilter;
    const query = currentQuery.trim().toLowerCase();
    const matchQuery = !query || (job.title + job.org + job.kind + job.place).toLowerCase().includes(query);
    return matchFilter && matchQuery;
  });
  emptyJobs.hidden = visible.length > 0;
  jobList.innerHTML = visible.map(function(job) {
    return '<article class="job-card"><div class="job-top"><span class="job-kind">' + job.kind + '</span><button class="save" aria-label="收藏岗位" data-index="' + jobs.indexOf(job) + '">♡</button></div><h3>' + job.title + '</h3><p class="job-org">' + job.org + '</p><div class="job-meta"><span>◷ ' + job.time + '</span><span>⌖ ' + job.place + '</span><span class="job-arrow">→</span></div></article>';
  }).join('');
  document.querySelectorAll('.save').forEach(function(button) { button.addEventListener('click', function() { button.classList.toggle('saved'); button.textContent = button.classList.contains('saved') ? '♥' : '♡'; }); });
}
document.querySelectorAll('.filter').forEach(function(button) { button.addEventListener('click', function() { document.querySelectorAll('.filter').forEach(function(item) { item.classList.remove('active'); }); button.classList.add('active'); currentFilter = button.dataset.filter; renderJobs(); }); });
document.querySelector('#globalSearch').addEventListener('submit', function(event) { event.preventDefault(); currentQuery = document.querySelector('#searchInput').value; document.querySelector('#jobs').scrollIntoView({behavior:'smooth'}); renderJobs(); });
document.querySelectorAll('[data-search]').forEach(function(button) { button.addEventListener('click', function() { document.querySelector('#searchInput').value = button.dataset.search; currentQuery = button.dataset.search; document.querySelector('#jobs').scrollIntoView({behavior:'smooth'}); renderJobs(); }); });
document.querySelector('#interviewList').innerHTML = interview.map(function(item) { return '<article class="interview-card"><span class="q-num">' + item.num + '</span><h3>' + item.title + '</h3><p>' + item.desc + '</p><span class="more">查看回答框架　→</span></article>'; }).join('');
document.querySelector('#resumeForm').addEventListener('submit', function(event) {
  event.preventDefault();
  const role = document.querySelector('#targetRole');
  const resumeText = document.querySelector('#resumeText').value.trim();
  const result = document.querySelector('#resumeResult');
  const roleNames = {library:'图书馆 / 参考咨询',digital:'数字资源 / 数据运营',analysis:'信息分析 / 知识管理',content:'出版 / 内容编辑'};
  const keywords = {library:'阅读推广、读者服务、资源编目',digital:'数据库、数据清洗、数字资源',analysis:'信息检索、行业研究、可视化',content:'选题策划、内容编辑、用户运营'};
  result.hidden = false;
  result.innerHTML = resumeText ? '<strong>针对「' + roleNames[role.value] + '」的建议</strong>建议补充可量化结果，并突出这些关键词：' + keywords[role.value] + '。当前经历长度合适，可以继续把“负责”改成“完成了什么”。' : '<strong>先粘贴一段经历</strong>例如：参与数据库资源整理，负责字段清洗与检索测试。';
});
renderJobs();
