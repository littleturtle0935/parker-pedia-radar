(async () => {
  const target = document.getElementById('views');
  const page = 'https://littleturtle0935.github.io/parker-pedia-radar/parker-trade/';
  if (location.origin !== new URL(page).origin) return;
  const current = new URL(location.href);
  const mode = current.searchParams.get('count');
  const key = 'parker-trade:exclude-my-views';
  let excluded = mode === 'off';
  try {
    if (mode === 'off') localStorage.setItem(key, '1');
    if (mode === 'on') localStorage.removeItem(key);
    excluded = mode !== 'on' && (excluded || localStorage.getItem(key) === '1');
  } catch {
    // The current visit still respects the explicit setting.
  }
  if (mode === 'off' || mode === 'on') {
    current.searchParams.delete('count');
    history.replaceState(history.state, '', current);
  }

  const endpoint = excluded ? 'history' : 'hit';
  const query = new URLSearchParams({output:'json', url:page, tz:'Asia/Taipei'});
  try {
    const response = await fetch('https://hitscounter.dev/api/' + endpoint + '?' + query, {
      credentials:'omit', referrerPolicy:'no-referrer', cache:'no-store',
      redirect:'error', signal:AbortSignal.timeout(8000)
    });
    if (!response.ok) throw Error();
    const stats = await response.json();
    const total = stats.total_hits;
    const taipeiDate = new Intl.DateTimeFormat('sv-SE', {timeZone:'Asia/Taipei'}).format(new Date());
    const today = excluded
      ? (stats.history.find(day => day.hit_date === taipeiDate)?.hit_count ?? 0)
      : stats.today_hits;
    if (![total,today].every(Number.isSafeInteger) || today < 0 || total < today) throw Error();
    const fmt = new Intl.NumberFormat('zh-TW');
    target.textContent = '累計瀏覽 ' + fmt.format(total) + ' 次　·　今日瀏覽 ' + fmt.format(today) + ' 次';
  } catch {
    target.textContent = '瀏覽次數暫時無法取得';
  }
})();
