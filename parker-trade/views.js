(async () => {
  const target = document.getElementById('views');
  const page = 'https://littleturtle0935.github.io/parker-pedia-radar/parker-trade/';
  if (location.origin !== new URL(page).origin) return;
  const query = new URLSearchParams({output:'json', url:page, tz:'Asia/Taipei'});
  try {
    const response = await fetch('https://hitscounter.dev/api/hit?' + query, {
      credentials:'omit', referrerPolicy:'no-referrer', cache:'no-store',
      redirect:'error', signal:AbortSignal.timeout(8000)
    });
    if (!response.ok) throw Error();
    const {total_hits:total, today_hits:today} = await response.json();
    if (![total,today].every(Number.isSafeInteger) || today < 0 || total < today) throw Error();
    const fmt = new Intl.NumberFormat('zh-TW');
    target.textContent = '累計瀏覽 ' + fmt.format(total) + ' 次　·　今日瀏覽 ' + fmt.format(today) + ' 次';
  } catch {
    target.textContent = '瀏覽次數暫時無法取得';
  }
})();
