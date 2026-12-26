(function () {
  'use strict';

  const I18N = {
    en: {
      skip: 'Skip to resources',
      brand: 'Open Learning Atlas',
      brandSub: 'Open textbooks & self-learning links',
      navTopics: 'Topics',
      navSubjects: 'Subjects',
      backHome: 'Home',
      navBrowse: 'Browse',
      navLicenses: 'Licenses',
      eyebrow: 'CC BY · CC BY-SA · OER · Free Courses',
      heroTitle: 'Every great open book and course, in one beautiful index.',
      heroLead: 'Over 3,100 curated links to open textbooks, OER repositories, university courses and self-learning roadmaps — organized by subject with clear license labels.',
      searchHeroPh: 'Search calculus, Python, nursing, Chinese...',
      searchMainPh: 'Filter by keyword, author, subject or URL...',
      searchBtn: 'Search',
      statLinks: 'curated links',
      statSubjects: 'subject areas',
      floatVerified: 'License-checked links',
      floatBilingual: 'English & Chinese',
      subjectsTitle: 'Browse by subject',
      subjectsSub: 'Pick a topic to jump straight into its open books, courses and tools.',
      showAll: 'Show all subjects',
      explorerTitle: 'Explore all resources',
      viewGrid: 'Cards',
      viewList: 'Compact',
      sortLabel: 'Sort',
      sortFeatured: 'Featured',
      sortAZ: 'Name A–Z',
      licAll: 'All licenses',
      licFree: 'Free access',
      licPD: 'Public domain',
      sourceCaption: 'Source:',
      srcAll: 'All sources',
      srcWeb: 'Learning sites',
      loadMore: 'Load more resources',
      licGuideTitle: 'Understand the license before you use a book',
      licGuideSub: 'Free to read does not always mean free to modify or resell. Here is the quick guide.',
      licCardByT: 'Creative Commons Attribution',
      licCardByD: 'Share, adapt, translate and use commercially — just give credit to the authors and link to the license.',
      licCardBySaT: 'Attribution + ShareAlike',
      licCardBySaD: 'Commercial use and adaptation are allowed, but modified versions must carry the same CC BY-SA license.',
      licCardFreeT: 'Free to learn, not always open',
      licCardFreeD: 'Platforms marked Free access or OER may mix licenses. Check the specific book or course page before redistributing.',
      footerNote: 'Curated from official OpenStax, Pressbooks Directory, Open Textbook Library and verified open-source learning indexes. Linked materials remain under their own licenses.',
      illCreditLabel: 'Illustrations by',
      illModNote: 'Resized for web use',
      creditsSummary: 'View individual illustration credits (CC BY 4.0)',
      showing: (shown, total) => `Showing ${shown.toLocaleString()} of ${total.toLocaleString()} matching resources`,
      resultsTotal: (total) => `${total.toLocaleString()} curated resources`,
      openSite: 'Open site',
      pdf: 'PDF',
      emptyTitle: 'No matching resources found',
      emptyDesc: 'Try a broader keyword or clear some filters.',
      resetFilters: 'Reset all filters',
      filterCategory: 'Subject',
      filterLicense: 'License',
      filterSource: 'Source',
      filterQuery: 'Keyword',
      clearAll: 'Clear filters',
      loadingFailed: 'Could not load resource data. Please check your network and try again.',
      retry: 'Retry',
      mooc: 'MOOC',
      freemium: 'Freemium',
      publicDomain: 'Public domain',
      tools: 'Tools',
      catUnit: 'links',
      sourceUrl: 'Source page',
      topicsEyebrow: 'Exam prep, skills & curiosity',
      topicsTitle: 'Topics & learning paths',
      topicsSub: '16 dedicated topic pages: 10 exam prep packs plus 6 self-learning packs. Open a topic page or click a track tag to jump straight to a sub-track.',
      examGroupTitle: 'Exam & certification',
      examGroupSub: 'Focused prep packs with past papers, notes, question banks and official portals.',
      growthGroupTitle: 'Learning & growth',
      growthGroupSub: 'Self-study packs for skills, languages, subjects and hobbies — built for curious learners, not just test-takers.',
      examBannerEyebrow: 'Exam & certification pack',
      growthBannerEyebrow: 'Learning & growth pack',
      topicResourcesTitle: 'Topic resources',
      topicSearchPh: 'Search within this topic...',
      allTracks: 'All tracks',
      webApp: 'Web app',
      topicItemCount: (n) => `${n.toLocaleString()} curated resources`,
      trackUnit: (n) => `${n} sub-tracks`,
      topicLicNote: 'GitHub repos show their CC license where verified, otherwise star count. “Free access” means free to use on the website. Check each source’s terms before redistributing.',
      topicEmptyTitle: 'No matching items in this topic',
      topicAllTitle: (t) => `${t} resources`,
    },
    zh: {
      skip: '跳到资源列表',
      brand: '开放学习图鉴',
      brandSub: '开放教材与自学资源精选',
      navTopics: '专题',
      navSubjects: '学科分类',
      backHome: '首页',
      navBrowse: '浏览资源',
      navLicenses: '许可说明',
      eyebrow: 'CC BY · CC BY-SA · OER · 免费课程',
      heroTitle: '开放教材与好课，尽在这一页。',
      heroLead: '收录 3,100+ 条开放教材、OER 平台、大学公开课与自学路线链接，按学科整理，并清晰标注版权许可类型。',
      searchHeroPh: '搜索微积分、Python、护理、中文……',
      searchMainPh: '按关键词、作者、学科或网址筛选……',
      searchBtn: '搜索',
      statLinks: '精选资源链接',
      statSubjects: '学科分类',
      floatVerified: '许可逐条核实',
      floatBilingual: '中英双语对照',
      subjectsTitle: '按学科浏览',
      subjectsSub: '点击感兴趣的学科，直达该领域的开放教材、课程与工具。',
      showAll: '显示全部学科',
      explorerTitle: '浏览全部资源',
      viewGrid: '卡片视图',
      viewList: '紧凑列表',
      sortLabel: '排序',
      sortFeatured: '推荐优先',
      sortAZ: '名称 A–Z',
      licAll: '全部许可',
      licFree: '免费访问',
      licPD: '公有领域',
      sourceCaption: '来源：',
      srcAll: '全部来源',
      srcWeb: '学习网站',
      loadMore: '加载更多资源',
      licGuideTitle: '使用教材前，先看清许可协议',
      licGuideSub: '“免费看”不一定等于“可以修改或商用”。这里有简单的判断指南。',
      licCardByT: '知识共享署名许可',
      licCardByD: '可以分享、改编、翻译和商用——只需署名原作者并附上许可协议链接。',
      licCardBySaT: '署名 + 相同方式共享',
      licCardBySaD: '允许商用和改编，但改编后的作品必须采用相同的 CC BY-SA 许可发布。',
      licCardFreeT: '免费学习，不等于开放版权',
      licCardFreeD: '标注“免费访问”或 OER 的平台内部可能混合多种许可，转载或再分发前请到具体书页确认。',
      footerNote: '精选自 OpenStax、Pressbooks Directory、Open Textbook Library 官方数据及经过可达性验证的开源学习索引。所有链接内容的版权归原权利人所有。',
      illCreditLabel: '插图作者',
      illModNote: '已缩放用于网页展示',
      creditsSummary: '查看每张插画的署名信息（CC BY 4.0）',
      showing: (shown, total) => `当前显示 ${shown.toLocaleString()} 条，共匹配 ${total.toLocaleString()} 条资源`,
      resultsTotal: (total) => `共 ${total.toLocaleString()} 条精选资源`,
      openSite: '访问网站',
      pdf: 'PDF',
      emptyTitle: '没有找到匹配的资源',
      emptyDesc: '试试更宽泛的关键词，或者清除部分筛选条件。',
      resetFilters: '重置全部筛选',
      filterCategory: '学科',
      filterLicense: '许可',
      filterSource: '来源',
      filterQuery: '关键词',
      clearAll: '清除筛选',
      loadingFailed: '资源数据加载失败，请检查网络后重试。',
      retry: '重新加载',
      mooc: 'MOOC',
      freemium: '部分免费',
      publicDomain: '公有领域',
      tools: '工具',
      catUnit: '条',
      sourceUrl: '作品原页',
      topicsEyebrow: '考试备考与自我成长',
      topicsTitle: '专题广场',
      topicsSub: '共 16 个独立专题：10 个考试考证专题专注备考冲刺，6 个学习成长专题聚焦自学技能与兴趣。点击卡片进入专题页，点击标签直达子方向。',
      examGroupTitle: '考试考证',
      examGroupSub: '专注备考冲刺：真题试卷、笔记讲义、题库工具与官方报名入口。',
      growthGroupTitle: '学习成长',
      growthGroupSub: '面向好奇心与自我提升：编程 AI、语言、学习方法、学科拓展与兴趣技能。',
      examBannerEyebrow: '考试与考证专题',
      growthBannerEyebrow: '学习成长专题',
      topicResourcesTitle: '本专题资料',
      topicSearchPh: '在本专题内搜索关键词……',
      allTracks: '全部方向',
      webApp: '在线版',
      topicItemCount: (n) => `共 ${n.toLocaleString()} 条专题精选资料`,
      trackUnit: (n) => `${n} 个子方向`,
      topicLicNote: 'GitHub 仓库仅在核实到 CC 许可时标注许可类型，否则标注星标数；“免费访问”指网站可免费使用。转载或二次分发前请查看原始链接的具体条款。',
      topicEmptyTitle: '本专题下没有找到匹配资料',
      topicAllTitle: (t) => `${t}精选资源`,
    },
  };

  const PAGE_SIZE = 60;
  const LS_LANG = 'ola_lang';
  const LS_THEME = 'ola_theme';

  const state = {
    lang: localStorage.getItem(LS_LANG) === 'zh' ? 'zh' : 'en',
    theme: localStorage.getItem(LS_THEME) === 'dark' ? 'dark' : 'light',
    cat: 'all',
    q: '',
    lic: 'all',
    src: 'all',
    sort: 'featured',
    view: 'grid',
    shown: PAGE_SIZE,
  };

  let DATA = { categories: [], items: [], credits: [], total_unique: 0 };
  let catMap = {};
  let filtered = [];
  let searchTimer = null;
  let currentView = 'home';
  let topicMap = {};
  let topicFiltered = [];
  let topicTimer = null;
  const tState = { topicId: null, track: 'all', q: '', src: 'all', shown: PAGE_SIZE, renderedKey: '' };

  const $ = (id) => document.getElementById(id);

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(u) {
    return /^https?:\/\//i.test(String(u || '')) ? String(u) : '#';
  }

  function highlight(text, terms) {
    const s = String(text || '');
    if (!terms.length) return esc(s);
    const lower = s.toLowerCase();
    const ranges = [];
    for (const term of terms) {
      if (!term) continue;
      let pos = 0;
      while ((pos = lower.indexOf(term, pos)) !== -1) {
        ranges.push([pos, pos + term.length]);
        pos += term.length;
      }
    }
    if (!ranges.length) return esc(s);
    ranges.sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const r of ranges) {
      const last = merged[merged.length - 1];
      if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]);
      else merged.push([r[0], r[1]]);
    }
    let out = '';
    let cur = 0;
    for (const [a, b] of merged) {
      out += esc(s.slice(cur, a)) + '<mark>' + esc(s.slice(a, b)) + '</mark>';
      cur = b;
    }
    out += esc(s.slice(cur));
    return out;
  }

  function badgeInfo(t) {
    const d = I18N[state.lang];
    if (t.startsWith('CC BY-SA')) return { label: t, cls: 'badge--ccsa' };
    if (t.startsWith('CC BY') || t === 'cc-by') return { label: t === 'cc-by' ? 'CC BY' : t, cls: 'badge--ccby' };
    if (t === 'free') return { label: d.licFree, cls: 'badge--free' };
    if (t === 'mooc') return { label: d.mooc, cls: 'badge--free' };
    if (t === 'oer') return { label: 'OER', cls: 'badge--oer' };
    if (t === 'freemium') return { label: d.freemium, cls: 'badge--oer' };
    if (t === 'public-domain') return { label: d.publicDomain, cls: 'badge--ccby' };
    if (t === 'tools') return { label: d.tools, cls: 'badge--star' };
    if (t.includes('★')) return { label: t, cls: 'badge--star' };
    return { label: t, cls: 'badge--star' };
  }

  function matchesLic(item, lic) {
    if (lic === 'all') return true;
    const t = item.t;
    if (lic === 'cc-by') return t === 'cc-by' || (t.startsWith('CC BY') && !t.startsWith('CC BY-SA'));
    if (lic === 'cc-by-sa') return t.startsWith('CC BY-SA');
    if (lic === 'free') return t === 'free' || t === 'mooc';
    if (lic === 'oer') return t === 'oer';
    if (lic === 'public-domain') return t === 'public-domain';
    return true;
  }

  function applyFilters() {
    const rawTerms = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    filtered = DATA.items.filter((it) => {
      if (state.cat !== 'all' && !it.c.includes(state.cat)) return false;
      if (state.lic !== 'all' && !matchesLic(it, state.lic)) return false;
      if (state.src !== 'all' && it.s !== state.src) return false;
      if (rawTerms.length) {
        for (const term of rawTerms) {
          if (!it._hay.includes(term)) return false;
        }
      }
      return true;
    });

    if (state.sort === 'az') {
      const key = state.lang === 'zh' ? 'nz' : 'n';
      filtered.sort((a, b) => (a[key] || a.n).localeCompare(b[key] || b.n, state.lang === 'zh' ? 'zh-Hans-CN' : 'en'));
    }
    state.shown = PAGE_SIZE;
    renderActiveFilters();
    renderResults(rawTerms);
  }

  function renderActiveFilters() {
    const wrap = $('activeFilters');
    const d = I18N[state.lang];
    const tags = [];
    if (state.cat !== 'all' && catMap[state.cat]) {
      tags.push({ type: 'cat', label: `${d.filterCategory}: ${state.lang === 'zh' ? catMap[state.cat].zh : catMap[state.cat].en}` });
    }
    if (state.lic !== 'all') {
      const chip = document.querySelector(`#licenseChips [data-lic="${state.lic}"]`);
      tags.push({ type: 'lic', label: `${d.filterLicense}: ${chip ? chip.textContent.trim() : state.lic}` });
    }
    if (state.src !== 'all') tags.push({ type: 'src', label: `${d.filterSource}: ${state.src}` });
    if (state.q.trim()) tags.push({ type: 'q', label: `${d.filterQuery}: “${state.q.trim()}”` });

    if (!tags.length) {
      wrap.hidden = true;
      wrap.innerHTML = '';
      return;
    }
    wrap.hidden = false;
    wrap.innerHTML = tags.map((t) =>
      `<span class="filter-tag">${esc(t.label)}<button type="button" data-clear="${t.type}" aria-label="Remove filter">×</button></span>`
    ).join('') + `<button type="button" class="text-btn" data-clear="all">${esc(d.clearAll)}</button>`;

    wrap.querySelectorAll('[data-clear]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const k = btn.getAttribute('data-clear');
        if (k === 'cat' || k === 'all') setCategory('all', false);
        if (k === 'lic' || k === 'all') setChipGroup('licenseChips', 'data-lic', 'lic', 'all');
        if (k === 'src' || k === 'all') setChipGroup('sourceChips', 'data-src', 'src', 'all');
        if (k === 'q' || k === 'all') {
          state.q = '';
          $('mainSearch').value = '';
          $('heroSearchInput').value = '';
          $('clearSearchBtn').hidden = true;
          applyFilters();
        }
      });
    });
  }

  function renderResults(terms) {
    const d = I18N[state.lang];
    const grid = $('resultsGrid');
    const total = filtered.length;
    const shown = Math.min(state.shown, total);

    $('resultCount').textContent = total === DATA.items.length && state.cat === 'all'
      ? d.resultsTotal(total)
      : d.showing(Math.min(shown, total), total);

    $('loadMoreBtn').hidden = shown >= total;
    if (shown < total) {
      $('loadMoreBtn').textContent = state.lang === 'zh'
        ? `加载更多（还有 ${(total - shown).toLocaleString()} 条）`
        : `Load more (${(total - shown).toLocaleString()} remaining)`;
    }

    grid.classList.toggle('list-view', state.view === 'list');

    if (total === 0) {
      grid.innerHTML = `<div class="empty-state">
        <img src="./assets/illustrations/empty.webp" alt="" loading="lazy">
        <h3>${esc(d.emptyTitle)}</h3>
        <p>${esc(d.emptyDesc)}</p>
        <button type="button" class="btn btn--primary" id="emptyResetBtn">${esc(d.resetFilters)}</button>
      </div>`;
      $('emptyResetBtn').addEventListener('click', resetAllFilters);
      return;
    }

    renderCardItems(grid, filtered.slice(0, shown), terms);
  }

  function buildCardHtml(it, terms, tagsHtml) {
    const d = I18N[state.lang];
    const name = state.lang === 'zh' && it.nz ? it.nz : it.n;
    const desc = state.lang === 'zh' ? (it.dz || it.d) : (it.d || it.dz);
    const b = badgeInfo(it.t);
    const url = safeUrl(it.u);
    const pdfUrl = it.p ? safeUrl(it.p) : null;
    const webUrl = it.w ? safeUrl(it.w) : null;
    return `<article class="res-card">
      <div class="res-card__top">
        <div class="res-badges">
          <span class="badge ${b.cls}">${esc(b.label)}</span>
          <span class="badge badge--src">${esc(it.s)}</span>
        </div>
      </div>
      <h3><a href="${esc(url)}" target="_blank" rel="noopener">${highlight(name, terms)}</a></h3>
      <p class="res-card__desc">${highlight(desc, terms)}</p>
      <div class="res-card__foot">
        <div class="res-card__cats">${tagsHtml || ''}</div>
        <div class="res-links">
          ${webUrl ? `<a class="res-webapp" href="${esc(webUrl)}" target="_blank" rel="noopener">${esc(d.webApp)} ↗</a>` : ''}
          ${pdfUrl ? `<a class="res-pdf" href="${esc(pdfUrl)}" target="_blank" rel="noopener">${esc(d.pdf)}</a>` : ''}
          <a class="res-open" href="${esc(url)}" target="_blank" rel="noopener">${esc(d.openSite)} ↗</a>
        </div>
      </div>
    </article>`;
  }

  function renderCardItems(grid, items, terms) {
    grid.innerHTML = items.map((it) => {
      const catLinks = (it.c || []).slice(0, 2).map((cid) => {
        const c = catMap[cid];
        if (!c) return '';
        const label = state.lang === 'zh' ? c.zh : c.en;
        return `<button type="button" class="cat-mini-link" data-cat="${esc(cid)}">${esc(label)}</button>`;
      }).filter(Boolean).join('');
      return buildCardHtml(it, terms, catLinks);
    }).join('');

    grid.querySelectorAll('.cat-mini-link').forEach((btn) => {
      btn.addEventListener('click', () => {
        setCategory(btn.getAttribute('data-cat'), true);
      });
    });
  }

  function renderCategories() {
    const grid = $('catGrid');
    const lang = state.lang;
    grid.innerHTML = DATA.categories.map((c) => {
      const active = state.cat === c.id ? ' active' : '';
      const title = lang === 'zh' ? c.zh : c.en;
      const desc = lang === 'zh' ? c.desc_zh : c.desc_en;
      return `<button type="button" class="cat-card${active}" data-cat="${esc(c.id)}">
        <div class="cat-card__art"><img src="./${esc(c.img)}" alt="" loading="lazy" width="360" height="240"></div>
        <div class="cat-card__title-row">
          <h3>${esc(title)}</h3>
          <span class="cat-card__count">${Number(c.count).toLocaleString()}</span>
        </div>
        <p>${esc(desc)}</p>
      </button>`;
    }).join('');

    grid.querySelectorAll('.cat-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-cat');
        setCategory(state.cat === id ? 'all' : id, true);
      });
    });
  }

  function trackLabel(tr) {
    return state.lang === 'zh' ? tr.zh : tr.en;
  }

  function renderTopicsPlaza() {
    const topics = DATA.topics || [];
    const examGrid = $('topicGrid');
    const growthGrid = $('growthTopicGrid');
    if (examGrid) examGrid.innerHTML = topics.filter((t) => (t.group || 'exam') === 'exam').map(topicCardHtml).join('');
    if (growthGrid) growthGrid.innerHTML = topics.filter((t) => t.group === 'growth').map(topicCardHtml).join('');
  }

  function topicCardHtml(t) {
      const title = state.lang === 'zh' ? t.zh : t.en;
      const desc = state.lang === 'zh' ? t.desc_zh : t.desc_en;
      const count = (DATA.topic_items || []).filter((it) => it.tp && it.tp[t.id]).length;
      const tags = t.tracks.map((tr) => `<a class="topic-tag" href="#topic/${esc(t.id)}/${esc(tr.id)}">${esc(trackLabel(tr))}</a>`).join('');
      return `<article class="topic-card" data-topic-card="${esc(t.id)}">
        <a class="topic-card__art" href="#topic/${esc(t.id)}" tabindex="-1" aria-hidden="true">
          <img src="./${esc(t.img)}" alt="" loading="lazy" width="360" height="240">
        </a>
        <div class="topic-card__body">
          <div class="topic-card__title-row">
            <h3><a href="#topic/${esc(t.id)}" data-topic-open="${esc(t.id)}">${esc(title)}</a></h3>
            <span class="cat-card__count">${count.toLocaleString()}</span>
          </div>
          <p class="topic-card__desc">${esc(desc)}</p>
          <div class="topic-card__tracks">${tags}</div>
        </div>
      </article>`;
  }

  function topicTrackHref(tid, trackId) {
    return trackId && trackId !== 'all' ? `#topic/${encodeURIComponent(tid)}/${encodeURIComponent(trackId)}` : `#topic/${encodeURIComponent(tid)}`;
  }

  function renderTopicBanner(topic) {
    const d = I18N[state.lang];
    const title = state.lang === 'zh' ? topic.zh : topic.en;
    const desc = state.lang === 'zh' ? topic.desc_zh : topic.desc_en;
    const count = (DATA.topic_items || []).filter((it) => it.tp && it.tp[topic.id]).length;
    $('topicCrumbCurrent').textContent = title;
    $('topicBanner').innerHTML = `<div class="topic-banner__copy">
      <span class="eyebrow">${esc(topic.group === 'growth' ? d.growthBannerEyebrow : d.examBannerEyebrow)}</span>
      <h1 id="topicDetailHeading">${esc(title)}</h1>
      <p>${esc(desc)}</p>
      <div class="topic-banner__stats">
        <span>${esc(d.topicItemCount(count))}</span>
        <span>${esc(d.trackUnit(topic.tracks.length))}</span>
      </div>
    </div>
    <div class="topic-banner__art">
      <img src="./${esc(topic.img)}" alt="${esc(title)}" width="380" height="253">
    </div>`;
  }

  function renderTopicTrackChips(topic) {
    const d = I18N[state.lang];
    const pool = (DATA.topic_items || []).filter((it) => it.tp && it.tp[topic.id]);
    const chips = [{ id: 'all', label: d.allTracks, count: pool.length }].concat(
      topic.tracks.map((tr) => ({ id: tr.id, label: trackLabel(tr), count: pool.filter((it) => it.tp[topic.id].includes(tr.id)).length }))
    );
    $('topicTrackChips').innerHTML = chips.map((c) => {
      const active = tState.track === c.id ? ' active' : '';
      return `<a class="chip${active}" href="${esc(topicTrackHref(topic.id, c.id))}" data-ttrack="${esc(c.id)}" aria-current="${tState.track === c.id ? 'page' : 'false'}">${esc(c.label)}<span class="chip-count">${c.count}</span></a>`;
    }).join('');
  }

  function applyTopicFilters() {
    const topic = topicMap[tState.topicId];
    if (!topic) return;
    const rawTerms = tState.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    topicFiltered = (DATA.topic_items || []).filter((it) => {
      const trs = it.tp && it.tp[tState.topicId];
      if (!trs || !trs.length) return false;
      if (tState.track !== 'all' && !trs.includes(tState.track)) return false;
      if (tState.src !== 'all' && it.s !== tState.src) return false;
      for (const term of rawTerms) {
        if (!it._hay.includes(term)) return false;
      }
      return true;
    });
    tState.shown = PAGE_SIZE;
    renderTopicResults(rawTerms);
  }

  function renderTopicResults(terms) {
    const topic = topicMap[tState.topicId];
    if (!topic) return;
    const d = I18N[state.lang];
    const grid = $('topicResultsGrid');
    const total = topicFiltered.length;
    const shown = Math.min(tState.shown, total);

    $('topicResultCount').textContent = total === (DATA.topic_items || []).filter((it) => it.tp && it.tp[topic.id]).length && tState.track === 'all' && tState.src === 'all' && !tState.q.trim()
      ? d.topicItemCount(total)
      : d.showing(shown, total);

    $('topicLoadMoreBtn').hidden = shown >= total;
    if (shown < total) {
      $('topicLoadMoreBtn').textContent = state.lang === 'zh'
        ? `加载更多（还有 ${(total - shown).toLocaleString()} 条）`
        : `Load more (${(total - shown).toLocaleString()} remaining)`;
    }

    grid.classList.toggle('list-view', state.view === 'list');

    if (total === 0) {
      grid.innerHTML = `<div class="empty-state">
        <img src="./assets/illustrations/empty.webp" alt="" loading="lazy">
        <h3>${esc(d.topicEmptyTitle)}</h3>
        <p>${esc(d.emptyDesc)}</p>
        <button type="button" class="btn btn--primary" id="topicEmptyResetBtn">${esc(d.resetFilters)}</button>
      </div>`;
      $('topicEmptyResetBtn').addEventListener('click', () => {
        tState.q = ''; tState.src = 'all';
        $('topicSearch').value = ''; $('topicClearSearchBtn').hidden = true;
        document.querySelectorAll('#topicSourceChips [data-tsrc]').forEach((b) => b.classList.toggle('active', b.getAttribute('data-tsrc') === 'all'));
        if (tState.track !== 'all') location.hash = topicTrackHref(topic.id, 'all');
        else applyTopicFilters();
      });
      return;
    }

    grid.innerHTML = topicFiltered.slice(0, shown).map((it) => {
      const trs = (it.tp[topic.id] || []).slice(0, 2).map((trId) => {
        const tr = topic.tracks.find((x) => x.id === trId);
        if (!tr) return '';
        return `<a class="cat-mini-link" href="${esc(topicTrackHref(topic.id, tr.id))}"># ${esc(trackLabel(tr))}</a>`;
      }).filter(Boolean).join('');
      return buildCardHtml(it, terms, trs);
    }).join('');
  }

  function updateTopicViewButtons() {
    const isGrid = state.view !== 'list';
    $('topicViewGridBtn').classList.toggle('active', isGrid);
    $('topicViewListBtn').classList.toggle('active', !isGrid);
    $('topicViewGridBtn').setAttribute('aria-pressed', String(isGrid));
    $('topicViewListBtn').setAttribute('aria-pressed', String(!isGrid));
  }

  function showOnlyView(view) {
    currentView = view;
    $('homeView').hidden = view !== 'home';
    $('topicsView').hidden = view !== 'topics';
    $('topicDetailView').hidden = view !== 'topic';
    document.querySelectorAll('.topnav a.nav-topics').forEach((a) => a.classList.toggle('active', view === 'topics'));
    document.querySelectorAll('.topnav a.nav-home').forEach((a) => a.classList.remove('active'));
  }

  function parseHash() {
    const raw = window.location.hash.replace(/^#/, '');
    let decoded = raw;
    try { decoded = decodeURIComponent(raw); } catch (e) { decoded = raw; }
    const parts = decoded.split('/').filter(Boolean);
    return { raw: decoded, parts };
  }

  function route(keepScroll = false) {
    if (!DATA.topics || !DATA.topics.length) return;
    topicMap = {};
    DATA.topics.forEach((t) => { topicMap[t.id] = t; });
    const { parts } = parseHash();
    const d = I18N[state.lang];
    const defaultTitle = state.lang === 'zh'
      ? '开放学习图鉴 · 开放教材与自学资源导航'
      : 'Open Learning Atlas · Open Textbooks & Learning Resources';

    if (parts[0] === 'topics' && parts.length === 1) {
      tState.topicId = null;
      showOnlyView('topics');
      renderTopicsPlaza();
      document.title = `${d.topicsTitle} · ${d.brand}`;
      if (!keepScroll) window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    if (parts[0] === 'topic' && parts[1] && topicMap[parts[1]]) {
      const topic = topicMap[parts[1]];
      const changedTopic = tState.topicId !== topic.id;
      tState.topicId = topic.id;
      const validTrack = topic.tracks.some((tr) => tr.id === parts[2]) ? parts[2] : 'all';
      tState.track = validTrack;
      if (changedTopic) {
        tState.q = ''; tState.src = 'all'; tState.renderedKey = '';
        $('topicSearch').value = '';
        $('topicClearSearchBtn').hidden = true;
        document.querySelectorAll('#topicSourceChips [data-tsrc]').forEach((b) => b.classList.toggle('active', b.getAttribute('data-tsrc') === 'all'));
      }
      showOnlyView('topic');
      renderTopicBanner(topic);
      renderTopicTrackChips(topic);
      updateTopicViewButtons();
      applyTopicFilters();
      const title = state.lang === 'zh' ? topic.zh : topic.en;
      document.title = `${title} · ${d.brand}`;
      if (!keepScroll) window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const prevView = currentView;
    tState.topicId = null;
    showOnlyView('home');
    document.title = defaultTitle;
    if (!keepScroll && prevView !== 'home') {
      if (parts.length === 1 && ['subjects', 'explorer', 'licenses'].includes(parts[0])) {
        const target = document.getElementById(parts[0]);
        if (target) requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }));
      }
    }
  }

  function renderCredits() {
    const ul = $('creditsList');
    ul.innerHTML = DATA.credits.map((c) =>
      `<li>“${esc(c.title)}” by ${esc(c.author)}, <a href="${esc(safeUrl(c.source_url))}" target="_blank" rel="noopener">${esc(I18N[state.lang].sourceUrl)}</a>, ${esc(c.license)}. <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">https://creativecommons.org/licenses/by/4.0/</a></li>`
    ).join('');
  }

  function applyStaticI18n() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = state.lang === 'zh'
      ? '开放学习图鉴 · 开放教材与自学资源导航'
      : 'Open Learning Atlas · Open Textbooks & Learning Resources';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (typeof dict[k] === 'string') el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const k = el.getAttribute('data-i18n-ph');
      if (typeof dict[k] === 'string') el.setAttribute('placeholder', dict[k]);
    });

    const compact = window.innerWidth <= 520;
    $('langToggle').textContent = compact
      ? (state.lang === 'zh' ? 'EN' : '中文')
      : (state.lang === 'zh' ? 'English' : '简体中文');
    $('heroImg').src = `./assets/illustrations/hero.webp`;
    $('statTotal').textContent = (DATA.total_unique || 3130).toLocaleString();
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.theme === 'dark' ? '#11151c' : '#f7f3ea');
    $('themeIcon').textContent = state.theme === 'dark' ? '☀' : '☾';
  }

  function setCategory(id, scroll) {
    state.cat = id || 'all';
    renderCategories();
    applyFilters();
    if (scroll) {
      document.getElementById('explorer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function setChipGroup(containerId, attr, stateKey, value) {
    state[stateKey] = value;
    document.querySelectorAll(`#${containerId} [${attr}]`).forEach((b) => {
      b.classList.toggle('active', b.getAttribute(attr) === value);
    });
    applyFilters();
  }

  function resetAllFilters() {
    state.q = '';
    state.lic = 'all';
    state.src = 'all';
    state.sort = 'featured';
    $('mainSearch').value = '';
    $('heroSearchInput').value = '';
    $('sortSelect').value = 'featured';
    $('clearSearchBtn').hidden = true;
    document.querySelectorAll('#licenseChips [data-lic]').forEach((b) => b.classList.toggle('active', b.getAttribute('data-lic') === 'all'));
    document.querySelectorAll('#sourceChips [data-src]').forEach((b) => b.classList.toggle('active', b.getAttribute('data-src') === 'all'));
    setCategory('all', false);
  }

  function bindEvents() {
    $('langToggle').addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'zh' : 'en';
      localStorage.setItem(LS_LANG, state.lang);
      applyStaticI18n();
      renderCategories();
      renderCredits();
      applyFilters();
      route(true);
    });

    $('themeToggle').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem(LS_THEME, state.theme);
      applyTheme();
    });

    $('heroSearchForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.q = $('heroSearchInput').value;
      $('mainSearch').value = state.q;
      $('clearSearchBtn').hidden = !state.q;
      applyFilters();
      document.getElementById('explorer').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    $('mainSearch').addEventListener('input', () => {
      $('clearSearchBtn').hidden = !$('mainSearch').value;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.q = $('mainSearch').value;
        applyFilters();
      }, 120);
    });

    $('clearSearchBtn').addEventListener('click', () => {
      $('mainSearch').value = '';
      $('heroSearchInput').value = '';
      state.q = '';
      $('clearSearchBtn').hidden = true;
      applyFilters();
    });

    $('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      applyFilters();
    });

    $('licenseChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lic]');
      if (btn) setChipGroup('licenseChips', 'data-lic', 'lic', btn.getAttribute('data-lic'));
    });

    $('sourceChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-src]');
      if (btn) setChipGroup('sourceChips', 'data-src', 'src', btn.getAttribute('data-src'));
    });

    $('viewGridBtn').addEventListener('click', () => {
      state.view = 'grid';
      $('viewGridBtn').classList.add('active');
      $('viewListBtn').classList.remove('active');
      $('viewGridBtn').setAttribute('aria-pressed', 'true');
      $('viewListBtn').setAttribute('aria-pressed', 'false');
      applyFilters();
    });

    $('viewListBtn').addEventListener('click', () => {
      state.view = 'list';
      $('viewListBtn').classList.add('active');
      $('viewGridBtn').classList.remove('active');
      $('viewListBtn').setAttribute('aria-pressed', 'true');
      $('viewGridBtn').setAttribute('aria-pressed', 'false');
      applyFilters();
    });

    $('clearCatTop').addEventListener('click', () => setCategory('all', true));

    $('loadMoreBtn').addEventListener('click', () => {
      state.shown += PAGE_SIZE;
      const rawTerms = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
      renderResults(rawTerms);
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (currentView !== 'home') location.hash = '#explorer';
        setTimeout(() => {
          document.getElementById('explorer').scrollIntoView({ behavior: 'smooth', block: 'start' });
          $('mainSearch').focus();
        }, 80);
      }
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        if (currentView !== 'home') location.hash = '#explorer';
        setTimeout(() => $('mainSearch').focus(), 80);
      }
    });

    let lastCompact = window.innerWidth <= 520;
    window.addEventListener('resize', () => {
      const c = window.innerWidth <= 520;
      if (c !== lastCompact) { lastCompact = c; applyStaticI18n(); }
    });

    window.addEventListener('scroll', () => {
      $('backTop').hidden = window.scrollY < 600;
    }, { passive: true });

    $('backTop').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('hashchange', () => route(false));

    $('topicSearch').addEventListener('input', () => {
      $('topicClearSearchBtn').hidden = !$('topicSearch').value;
      clearTimeout(topicTimer);
      topicTimer = setTimeout(() => {
        tState.q = $('topicSearch').value;
        applyTopicFilters();
      }, 120);
    });

    $('topicClearSearchBtn').addEventListener('click', () => {
      $('topicSearch').value = '';
      tState.q = '';
      $('topicClearSearchBtn').hidden = true;
      applyTopicFilters();
    });

    $('topicSourceChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tsrc]');
      if (!btn) return;
      tState.src = btn.getAttribute('data-tsrc');
      document.querySelectorAll('#topicSourceChips [data-tsrc]').forEach((b) => b.classList.toggle('active', b === btn));
      applyTopicFilters();
    });

    $('topicViewGridBtn').addEventListener('click', () => {
      state.view = 'grid';
      $('viewGridBtn').classList.add('active'); $('viewListBtn').classList.remove('active');
      $('viewGridBtn').setAttribute('aria-pressed', 'true'); $('viewListBtn').setAttribute('aria-pressed', 'false');
      updateTopicViewButtons();
      renderResults(state.q.trim().toLowerCase().split(/\s+/).filter(Boolean));
      applyTopicFilters();
    });

    $('topicViewListBtn').addEventListener('click', () => {
      state.view = 'list';
      $('viewListBtn').classList.add('active'); $('viewGridBtn').classList.remove('active');
      $('viewListBtn').setAttribute('aria-pressed', 'true'); $('viewGridBtn').setAttribute('aria-pressed', 'false');
      updateTopicViewButtons();
      renderResults(state.q.trim().toLowerCase().split(/\s+/).filter(Boolean));
      applyTopicFilters();
    });

    $('topicLoadMoreBtn').addEventListener('click', () => {
      tState.shown += PAGE_SIZE;
      renderTopicResults(tState.q.trim().toLowerCase().split(/\s+/).filter(Boolean));
    });
  }

  function readInitialParams() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('lang') === 'zh') state.lang = 'zh';
    if (params.get('cat')) state.cat = params.get('cat');
    if (params.get('q')) state.q = params.get('q');
    if (params.get('lic')) state.lic = params.get('lic');
  }

  async function loadData() {
    applyTheme();
    applyStaticI18n();
    $('resultsGrid').innerHTML = `<div class="skeleton-grid">${'<div class="skeleton-card"></div>'.repeat(6)}</div>`;
    try {
      const res = await fetch('./data/resources.json', { cache: 'force-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      DATA = await res.json();
      catMap = {};
      DATA.categories.forEach((c) => { catMap[c.id] = c; });
      DATA.items.forEach((it) => {
        it._hay = `${it.n} ${it.nz || ''} ${it.d || ''} ${it.dz || ''} ${it.u} ${it.t} ${it.s}`.toLowerCase();
      });
      (DATA.topic_items || []).forEach((it) => {
        const trNames = [];
        (DATA.topics || []).forEach((t) => {
          (it.tp && it.tp[t.id] ? it.tp[t.id] : []).forEach((trId) => {
            const tr = t.tracks.find((x) => x.id === trId);
            if (tr) trNames.push(tr.en, tr.zh);
          });
        });
        it._hay = `${it.n} ${it.nz || ''} ${it.d || ''} ${it.dz || ''} ${it.u} ${it.t} ${it.s} ${trNames.join(' ')}`.toLowerCase();
      });
      if (!catMap[state.cat]) state.cat = 'all';
      $('mainSearch').value = state.q;
      $('heroSearchInput').value = state.q;
      $('clearSearchBtn').hidden = !state.q;
      document.querySelectorAll('#licenseChips [data-lic]').forEach((b) => b.classList.toggle('active', b.getAttribute('data-lic') === state.lic));
      applyStaticI18n();
      renderCategories();
      renderCredits();
      applyFilters();
      route(false);
    } catch (err) {
      const d = I18N[state.lang];
      $('resultsGrid').innerHTML = `<div class="empty-state"><h3>${esc(d.loadingFailed)}</h3><button type="button" class="btn btn--primary" onclick="location.reload()">${esc(d.retry)}</button></div>`;
      $('resultCount').textContent = 'Error';
    }
  }

  readInitialParams();
  bindEvents();
  loadData();

  window.__OLA__ = {
    state, tState, get view() { return currentView; },
    get filtered() { return filtered; }, get topicFiltered() { return topicFiltered; },
    get data() { return DATA; }, applyFilters, route,
  };
})();
