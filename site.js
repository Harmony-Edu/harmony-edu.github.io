(() => {
  const EMAIL = "yougki99@hanmail.net";
  const PAGES = [
    ["index.html", "홈", "home"],
    ["about.html", "소개", "about"],
    ["programs.html", "교육 프로그램", "programs"],
    ["ceo.html", "대표 소개", "ceo"],
  ];
  const cur = document.body.dataset.page;

  const nav = document.getElementById("gnav");
  if (nav) nav.innerHTML = `
    <div class="wrap in">
      <a class="logo" href="index.html" aria-label="하모니에듀 홈"><img src="logo.png" alt="하모니에듀 HARMONY EDU"></a>
      <nav aria-label="주 메뉴">
        ${PAGES.slice(1).map(([h, t, k]) => `<a href="${h}"${k === cur ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
        <a class="cta" href="contact.html"${cur === "contact" ? ' aria-current="page"' : ""}>교육 문의</a>
      </nav>
      <button class="burger" aria-label="메뉴" aria-expanded="false"><span></span><span></span></button>
    </div>`;
  const b = document.querySelector(".burger");
  if (b) b.addEventListener("click", () => { const o = document.body.classList.toggle("menu"); b.setAttribute("aria-expanded", o); });

  const foot = document.getElementById("gfoot");
  if (foot) foot.innerHTML = `
    <div class="wrap">
      <div class="top">
        <img src="logo.png" alt="하모니에듀">
        <nav>${PAGES.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="contact.html">교육 문의</a></nav>
      </div>
      <div class="biz">
        <span><b>상호</b>하모니에듀</span><span><b>대표</b>윤은숙</span>
        <span><b>업태</b>교육서비스업</span><span><b>업종</b>교육관련 자문 및 강사활동</span>
        <span><b>이메일</b>${EMAIL}</span>
      </div>
      <div class="copy">Copyright © ${new Date().getFullYear()} HARMONY EDU. All rights reserved.</div>
    </div>`;

  // reveal on scroll
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
  document.querySelectorAll(".rv").forEach((el) => io.observe(el));

  // segmented program selector
  const seg = document.querySelector(".seg");
  if (seg) {
    const tabs = [...seg.querySelectorAll("button")];
    const show = (id, push) => {
      tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.p === id));
      document.querySelectorAll(".panel").forEach((p) => p.classList.toggle("on", p.id === id));
      if (push) history.replaceState(null, "", "#" + id);
    };
    tabs.forEach((t) => t.addEventListener("click", () => show(t.dataset.p, true)));
    const h = location.hash.slice(1);
    show(tabs.some((t) => t.dataset.p === h) ? h : tabs[0].dataset.p, false);
  }

  // copy email
  document.querySelectorAll("[data-copy]").forEach((btn) => btn.addEventListener("click", async () => {
    const t = btn.textContent;
    try { await navigator.clipboard.writeText(EMAIL); btn.textContent = "복사했습니다"; } catch (e) { btn.textContent = EMAIL; }
    setTimeout(() => (btn.textContent = t), 1800);
  }));

  // inquiry form -> opens the visitor's mail app
  const f = document.getElementById("inq");
  if (f) f.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const v = (n) => (f.elements[n].value || "").trim();
    const subject = `[교육 문의] ${v("org") || "기관"} · ${v("topic")}`;
    const body = [
      `기관명: ${v("org")}`, `담당자: ${v("name")}`, `연락처: ${v("contact")}`,
      `교육 분야: ${v("topic")}`, `교육 대상·인원: ${v("target")}`, `희망 일정: ${v("when")}`, "", v("msg"),
    ].join("\n");
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
