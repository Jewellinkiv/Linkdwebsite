SELECT day, page, source, campaign, metric, SUM(total) AS total
FROM daily_counts
WHERE day >= date('now', '-7 days')
GROUP BY day, page, source, campaign, metric
ORDER BY day DESC, campaign, page, source, metric;
