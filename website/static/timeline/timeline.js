/* Identity Timeline. Renders history.json as three hash-routed views: an era-grouped,
   filterable timeline (#timeline), the retirement ledger (#retired), and per-family
   vulnerabilities and implementation challenges (#pitfalls/<family-id>). Self-contained. */
(function () {
  "use strict";
  var app = document.getElementById("app");
  var H = null, TITLES = {};
  var KINDS = { origin: "Origin", standard: "Standard", milestone: "Milestone", incident: "Incident", deprecation: "Deprecation" };
  var RSTATUS = { deprecated: "⛔ Deprecated", legacy: "🟡 Legacy", "in-diagram": "🟡 Legacy variant", context: "🗄️ Retired · not diagrammed" };
  var RGROUP = [
    ["deprecated", "Deprecated diagrams"], ["legacy", "Legacy diagrams"],
    ["in-diagram", "Legacy variants inside current diagrams"], ["context", "Retired elsewhere (context)"]
  ];
  // Filter state survives view switches within a visit.
  var F = { q: "", family: "", kinds: { origin: true, standard: true, milestone: true, incident: true, deprecation: true } };

  // Follow the Docusaurus site's saved colour mode when present.
  try { var t = localStorage.getItem("theme"); if (t === "dark" || t === "light") document.documentElement.setAttribute("data-theme", t); } catch (e) {}

  function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  function fam(id){ for (var i = 0; i < H.families.length; i++) if (H.families[i].id === id) return H.families[i]; return null; }
  // Diagram pages live at <baseUrl>/<path>/ and this page at <baseUrl>/timeline/.
  function dhref(p){ return "../" + p + "/"; }
  function dname(p){ if (TITLES[p]) return TITLES[p]; var s = p.split("/").pop().replace(/-/g, " "); return s.charAt(0).toUpperCase() + s.slice(1); }
  function dlinks(ps){ return '<ul class="links">' + ps.map(function(p){ return '<li><a href="' + dhref(p) + '">' + esc(dname(p)) + "</a></li>"; }).join("") + "</ul>"; }

  function shell(view, inner){
    var tabs = [["timeline", "Timeline"], ["retired", "Retired & deprecated"], ["pitfalls", "Vulnerabilities & challenges"]];
    return '<header class="top"><div class="eyebrow"><a href="../">Security &amp; Identity Diagrams</a></div>' +
      "<h1>" + esc(H.title) + '</h1><div class="sub">' + esc(H.subtitle) + "</div></header>" +
      '<nav class="tabs" aria-label="Views">' + tabs.map(function(t){
        return '<a href="#' + t[0] + '"' + (t[0] === view ? ' aria-current="page"' : "") + ">" + t[1] + "</a>";
      }).join("") + "</nav>" + inner +
      '<footer class="foot"><span>Also as Markdown: <a href="../HISTORY">History &amp; Timeline</a> · ' +
      '<a href="../VULNERABILITIES">Vulnerabilities &amp; Challenges</a></span>' +
      "<span>" + H.events.length + " events · " + H.families.length + " families · " + H.retirements.length + " retirements</span></footer>";
  }

  // ---------- Timeline ----------
  function matches(e){
    if (!F.kinds[e.kind]) return false;
    if (F.family && e.family !== F.family) return false;
    if (!F.q) return true;
    var f = fam(e.family);
    var hay = (e.year + " " + e.title + " " + e.detail + " " + (f ? f.name : "")).toLowerCase();
    return F.q.toLowerCase().split(/\s+/).every(function(w){ return hay.indexOf(w) !== -1; });
  }
  function eventHtml(e){
    var f = fam(e.family);
    return '<details class="ev k-' + e.kind + '"><summary><span class="t">' + esc(e.title) + "</span>" +
      '<span class="kind">' + KINDS[e.kind] + '</span><span class="fam">' + esc(f.name) + "</span></summary>" +
      '<div class="body"><p>' + esc(e.detail) + "</p>" +
      (e.diagrams && e.diagrams.length ? dlinks(e.diagrams) : "") +
      '<p style="margin:8px 0 0"><a href="#pitfalls/' + f.id + '">' + esc(f.name) + ": origins, vulnerabilities &amp; challenges →</a></p></div></details>";
  }
  function timelineList(){
    var shown = 0, html = "";
    H.eras.forEach(function(era, i){
      var evs = H.events.filter(function(e){ return e.year >= era.from && e.year <= era.to && matches(e); })
        .sort(function(a, b){ return a.year - b.year; });
      if (!evs.length) return;
      shown += evs.length;
      var years = [];
      evs.forEach(function(e){ if (years.indexOf(e.year) === -1) years.push(e.year); });
      html += '<section class="era"><h2>' + esc(era.label) + '<span class="span">' + era.from + "–" +
        (i === H.eras.length - 1 ? "present" : era.to) + "</span></h2><p>" + esc(era.summary) + '</p><ol class="years">' +
        years.map(function(y){
          return '<li class="year"><div class="y">' + y + '</div><div class="evs">' +
            evs.filter(function(e){ return e.year === y; }).map(eventHtml).join("") + "</div></li>";
        }).join("") + "</ol></section>";
    });
    document.getElementById("count").textContent = shown + " of " + H.events.length;
    document.getElementById("list").innerHTML = shown ? html : '<div class="empty">No events match these filters.</div>';
  }
  function renderTimeline(){
    var opts = '<option value="">All families</option>' + H.families.map(function(f){
      return '<option value="' + f.id + '"' + (F.family === f.id ? " selected" : "") + ">" + esc(f.name) + "</option>";
    }).join("");
    app.innerHTML = shell("timeline",
      '<div class="filters"><input type="search" id="q" placeholder="Search events (e.g. SAML, RFC 9700, Kerberos)" aria-label="Search events" value="' + esc(F.q) + '">' +
      '<select id="fam" aria-label="Family">' + opts + "</select>" +
      '<div class="chips" role="group" aria-label="Event types">' + Object.keys(KINDS).map(function(k){
        return '<button type="button" class="chip ' + k + '" data-kind="' + k + '" aria-pressed="' + !!F.kinds[k] + '">' + KINDS[k] + "</button>";
      }).join("") + '</div><span class="count" id="count" aria-live="polite"></span></div><div id="list"></div>');
    document.getElementById("q").addEventListener("input", function(e){ F.q = e.target.value.trim(); timelineList(); });
    document.getElementById("fam").addEventListener("change", function(e){ F.family = e.target.value; timelineList(); });
    Array.prototype.forEach.call(app.querySelectorAll("button.chip"), function(b){
      b.addEventListener("click", function(){
        var k = b.getAttribute("data-kind");
        F.kinds[k] = !F.kinds[k];
        b.setAttribute("aria-pressed", String(F.kinds[k]));
        timelineList();
      });
    });
    timelineList();
  }

  // ---------- Retirements ----------
  function renderRetired(){
    var html = RGROUP.map(function(g){
      var rs = H.retirements.filter(function(r){ return r.status === g[0]; });
      if (!rs.length) return "";
      return '<h2 class="group-title">' + g[1] + '</h2><div class="grid-cards">' + rs.map(function(r){
        return '<article class="card"><span class="badge ' + r.status + '">' + RSTATUS[r.status] + "</span>" +
          "<h3>" + (r.link ? '<a href="' + dhref(r.link) + '">' + esc(r.name) + "</a>" : esc(r.name)) + "</h3>" +
          '<div class="when">Introduced ' + esc(r.introduced) + " · Retired: " + esc(r.retired) + "</div>" +
          '<div class="lbl">Why</div><p>' + esc(r.why) + "</p>" +
          '<div class="lbl">Retired by</div><p>' + esc(r.authority) + "</p>" +
          '<div class="lbl">Use instead</div><p>' + (r.replacementLink ? '<a href="' + dhref(r.replacementLink) + '">' + esc(r.replacement) + "</a>" : esc(r.replacement)) + "</p>" +
          '<p><a href="#pitfalls/' + r.family + '">Family pitfalls →</a></p></article>';
      }).join("") + "</div>";
    }).join("");
    app.innerHTML = shell("retired", html);
  }

  // ---------- Pitfalls ----------
  function renderPitfalls(id){
    var f = fam(id) || H.families[0];
    var evs = H.events.filter(function(e){ return e.family === f.id; }).sort(function(a, b){ return a.year - b.year; });
    var list = '<nav class="famlist" aria-label="Families">' + H.families.map(function(x){
      return '<button type="button" data-fam="' + x.id + '"' + (x.id === f.id ? ' aria-current="true"' : "") + ">" + esc(x.name) + "</button>";
    }).join("") + "</nav>";
    var detail = "<div>" +
      '<div class="panel"><div class="head"><h2>' + esc(f.name) + ' — where it came from</h2></div><div class="body"><p>' + esc(f.origin) + "</p>" +
      (evs.length ? '<p class="note" style="margin-top:10px">Key dates: ' + evs.map(function(e){ return e.year + " " + esc(e.title); }).join(" · ") + "</p>" : "") + "</div></div>" +
      '<div class="panel"><div class="head"><h2>Common vulnerabilities</h2></div><div class="body">' + f.vulnerabilities.map(function(v){
        return '<div class="vuln"><h3>' + esc(v.title) + "</h3><p>" + esc(v.detail) + '</p><p class="fix"><b>Mitigation:</b> ' + esc(v.mitigation) +
          (v.link ? ' <a href="' + dhref(v.link) + '">See diagram →</a>' : "") + "</p></div>";
      }).join("") + "</div></div>" +
      '<div class="panel"><div class="head"><h2>Implementation challenges</h2></div><div class="body"><ul class="plain">' +
        f.challenges.map(function(c){ return "<li>" + esc(c) + "</li>"; }).join("") + "</ul></div></div>" +
      '<div class="panel"><div class="head"><h2>Diagrams in this family</h2></div><div class="body">' + dlinks(f.diagrams) +
      '<p style="margin-top:10px"><a href="#timeline" data-showfam="' + f.id + '">Show this family on the timeline →</a></p></div></div></div>';
    app.innerHTML = shell("pitfalls", '<div class="split">' + list + detail + "</div>");
    Array.prototype.forEach.call(app.querySelectorAll("[data-fam]"), function(b){
      b.addEventListener("click", function(){ location.hash = "pitfalls/" + b.getAttribute("data-fam"); });
    });
    var sf = app.querySelector("[data-showfam]");
    sf.addEventListener("click", function(){ F.family = sf.getAttribute("data-showfam"); F.q = ""; });
  }

  function route(){
    var h = location.hash.replace(/^#/, "").split("/");
    if (h[0] === "retired") renderRetired();
    else if (h[0] === "pitfalls") renderPitfalls(h[1]);
    else renderTimeline();
  }
  window.addEventListener("hashchange", function(){ route(); window.scrollTo(0, 0); });

  function j(u){ return fetch(u).then(function(r){ if (!r.ok) throw new Error(u + " " + r.status); return r.json(); }); }
  Promise.all([j("history.json"), j("titles.json").catch(function(){ return {}; })])
    .then(function(d){ H = d[0]; TITLES = d[1]; route(); })
    .catch(function(e){ app.innerHTML = '<p class="note">Could not load the timeline data (' + esc(e.message) + ").</p>"; });
})();
