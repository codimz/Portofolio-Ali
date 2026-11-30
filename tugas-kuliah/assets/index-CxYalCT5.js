(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e,t){try{let n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function t(e,t){localStorage.setItem(e,JSON.stringify(t))}function n(e,t){return e.find(e=>e.id===t)}var r=`tugas-kuliah-v1`,i=`Daftar Tugas Kuliah`,a=`1.0.0`,o=`Muhammad Ali Khadim`;document.title=i;var s=e(r,[{id:1,title:`Tugas Pertemuan 6: Git, npm, TypeScript, Vite`,course:`Pengembangan Aplikasi Web`,deadline:``,priority:`tinggi`,status:`belum`,done:!1}]),c=`semua`,l=null,u={rendah:`Rendah`,sedang:`Sedang`,tinggi:`Tinggi`},d={belum:`Belum Selesai`,selesai:`Selesai`};function f(e){return e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}function p(e){if(!e)return`Tanpa deadline`;let[t,n,r]=e.split(`-`).map(Number);return new Date(t,n-1,r).toLocaleDateString(`id-ID`,{day:`numeric`,month:`short`,year:`numeric`})}function m(){t(r,s)}function h(e){let t=s.length?Math.max(...s.map(e=>e.id))+1:1;s.push({id:t,...e,status:`belum`,done:!1}),m()}function g(e,t){let r=n(s,e);r&&Object.assign(r,t),m()}function _(e){s=s.filter(t=>t.id!==e),m()}function v(e){let t=n(s,e);t&&(t.done=!t.done,t.status=t.done?`selesai`:`belum`,m())}var y=document.querySelector(`#app`);function b(){let e=s.filter(e=>c===`semua`||e.status===c),t=s.length,r=s.filter(e=>e.done).length,p=l===null?void 0:n(s,l);y.innerHTML=`
    <header class="top">
      <p class="prompt">${f(o)}@tugas:~$</p>
      <h1>${f(i)}</h1>
      <p class="stats"><strong>${r}</strong> dari <strong>${t}</strong> tugas selesai</p>
    </header>

    <main class="layout">
      <section class="panel" aria-labelledby="form-title">
        <h2 id="form-title">${p?`Edit tugas`:`Tambah tugas`}</h2>
        <form id="task-form" autocomplete="off">
          <label>Judul tugas
            <input name="title" required maxlength="100" value="${f(p?.title??``)}" />
          </label>
          <label>Mata kuliah
            <input name="course" required maxlength="60" value="${f(p?.course??``)}" />
          </label>
          <div class="row">
            <label>Deadline
              <input type="date" name="deadline" value="${p?.deadline??``}" />
            </label>
            <label>Prioritas
              <select name="priority">
                ${[`rendah`,`sedang`,`tinggi`].map(e=>`<option value="${e}" ${(p?.priority??`sedang`)===e?`selected`:``}>${u[e]}</option>`).join(``)}
              </select>
            </label>
          </div>
          <div class="actions">
            <button type="submit" class="btn primary">${p?`Simpan perubahan`:`Tambah tugas`}</button>
            ${p?`<button type="button" class="btn" id="cancel-edit">Batal</button>`:``}
          </div>
        </form>
      </section>

      <section class="panel" aria-labelledby="list-title">
        <div class="list-head">
          <h2 id="list-title">Daftar tugas</h2>
          <div class="filters" role="group" aria-label="Filter status">
            ${[`semua`,`belum`,`selesai`].map(e=>`<button class="chip ${c===e?`active`:``}" data-filter="${e}">${e===`semua`?`Semua`:d[e]}</button>`).join(``)}
          </div>
        </div>
        ${e.length===0?`<p class="empty">Belum ada tugas di sini. Tambahkan lewat formulir.</p>`:`<ul class="tasks">${e.map(x).join(``)}</ul>`}
      </section>
    </main>

    <footer class="foot">v${f(a)} · dibuat dengan TypeScript + Vite</footer>
  `}function x(e){return`
    <li class="task ${e.done?`is-done`:``}" data-id="${e.id}">
      <input type="checkbox" class="check" aria-label="Tandai selesai" ${e.done?`checked`:``} data-action="toggle" />
      <div class="task-body">
        <p class="task-title">${f(e.title)}</p>
        <p class="task-meta">${f(e.course)} · ${p(e.deadline)}</p>
        <p class="tags">
          <span class="tag status-${e.status}">${d[e.status]}</span>
          <span class="tag prio-${e.priority}">Prioritas ${u[e.priority]}</span>
        </p>
      </div>
      <div class="task-actions">
        <button class="btn small" data-action="edit">Edit</button>
        <button class="btn small danger" data-action="delete">Hapus</button>
      </div>
    </li>`}y.addEventListener(`submit`,e=>{let t=e.target;if(t.id!==`task-form`)return;e.preventDefault();let n=new FormData(t),r={title:String(n.get(`title`)).trim(),course:String(n.get(`course`)).trim(),deadline:String(n.get(`deadline`)??``),priority:n.get(`priority`)};r.title&&r.course&&(l===null?h(r):g(l,r),l=null,b())}),y.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-filter]`);if(n)return c=n.dataset.filter,b();if(t.id===`cancel-edit`)return l=null,b();let r=t.closest(`[data-action]`),i=t.closest(`.task`);if(!r||!i)return;let a=Number(i.dataset.id);switch(r.dataset.action){case`toggle`:v(a);break;case`edit`:l=a;break;case`delete`:if(!confirm(`Hapus tugas ini?`))return;_(a),l===a&&(l=null)}b()}),b();