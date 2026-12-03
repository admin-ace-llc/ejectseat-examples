# Employer layoff risk badge

Shows a small coloured badge (clear, watch, likely, active) next to an employer on a job board or careers tool.

The badge comes from a tiny server so your RapidAPI key never reaches the browser.

```bash
RAPIDAPI_KEY=... node badge.mjs
```

Then on your page:

```html
<span data-ticker="INTC"></span>
<script>
  document.querySelectorAll('[data-ticker]').forEach(async (el) => {
    el.innerHTML = await (await fetch('https://your-server/badge?ticker=' + el.dataset.ticker)).text();
  });
</script>
```

Get a key on the [EjectSeat API page](https://rapidapi.com/adminacellc/api/ejectseat-layoff-risk-api?utm_source=github&utm_medium=examples&utm_campaign=badge). Risk scores are estimates, not statements of fact; the badge links to the evidence.
