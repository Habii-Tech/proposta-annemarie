document.getElementById('slides-container').insertAdjacentHTML('beforeend', `
<!-- S1 — CAPA -->
<section class="slide w-full min-h-screen relative overflow-hidden flex flex-col" id="s1" data-i="0" style="background:linear-gradient(120deg,#16221B 0%,#1A2620 42%,#1B2C4A 100%)">
  <div class="bg-grid"></div>
  <div class="absolute right-0 top-0 w-[65%] h-full pointer-events-none" style="background:radial-gradient(ellipse 60% 70% at 78% 42%, rgba(43,74,130,.42) 0%, transparent 70%)"></div>
  <div class="absolute right-0 top-0 w-[60%] h-full pointer-events-none" style="background:radial-gradient(ellipse 55% 65% at 82% 40%, rgba(29,185,84,.08) 0%, transparent 68%)"></div>
  <!-- bar -->
  <div class="absolute top-0 left-0 right-0 h-[72px] flex items-center justify-between px-[34px] z-10 overflow-visible">
    <a class="flex items-center no-underline" href="#">
      <img src="assets/images/logo.png" alt="Habii.tech" style="height:28px;width:auto;display:block;margin-left:30px">
    </a>
    <span class="text-[11px] font-bold tracking-[.1em] uppercase text-white/30">Proposta Comercial · 2026</span>
  </div>
  <!-- body -->
  <div class="relative z-[5] flex-1 grid grid-cols-2 gap-0 items-center pt-[88px] px-16 pb-8">
    <div>
      <div class="inline-flex items-center gap-[7px] bg-[rgba(29,185,84,.12)] border border-[rgba(29,185,84,.28)] text-[#1DB954] text-[11px] font-bold px-[14px] py-[6px] rounded-full tracking-[.08em] uppercase mb-7">
        <span class="w-[5px] h-[5px] bg-[#1DB954] rounded-full block"></span>Proposta Comercial · 2026
      </div>
      <h1 class="text-[clamp(52px,6vw,82px)] font-black leading-[.95] tracking-[-0.04em] text-white mb-6">Proposta<br><em class="text-[#1DB954] not-italic">Comercial</em><br><span class="text-white/20"> Dra. Anne Marie</span></h1>
      <p class="text-[17px] text-white/45 leading-[1.72] max-w-[460px] mb-[52px]">Desenvolvimento de <strong class="text-white/75 font-semibold">plataforma web de gestão de pacientes</strong> para os alunos da mentoria da <strong class="text-white/75 font-semibold">Dra. Anne Marie</strong> — anamnese guiada, exames e prescrições.</p>
    </div>
    <!-- Web app mockup — real screenshot -->
    <div style="display:flex; justify-content:center; align-items:center; position:relative; z-index:5;">
      <div style="position:relative; width:560px; max-width:100%;">
        <div style="position:relative; border-radius:18px; overflow:hidden; background:#1c1c1e; border:1px solid rgba(255,255,255,.1); box-shadow:0 40px 90px rgba(0,0,0,.55), 0 0 0 1px rgba(255,255,255,.06);">
          <!-- browser chrome -->
          <div style="height:42px; display:flex; align-items:center; gap:8px; padding:0 16px; background:linear-gradient(180deg,#2d2d2f,#222224); border-bottom:1px solid rgba(0,0,0,.4);">
            <div style="display:flex; gap:7px;">
              <span style="width:11px;height:11px;border-radius:50%;background:#FF5F57;display:block;"></span>
              <span style="width:11px;height:11px;border-radius:50%;background:#FFBD2E;display:block;"></span>
              <span style="width:11px;height:11px;border-radius:50%;background:#28C840;display:block;"></span>
            </div>
            <div style="flex:1; margin:0 12px; height:22px; background:rgba(0,0,0,.35); border-radius:7px; display:flex; align-items:center; padding:0 12px;">
              <span style="font-family:'Work Sans',sans-serif; font-size:10.5px; color:rgba(255,255,255,.4);">app.annemarie.com.br/pacientes</span>
            </div>
          </div>
          <!-- app screen -->
          <img src="assets/images/mockup_anne.png" alt="Plataforma Dra. Anne Marie" style="display:block; width:100%; height:auto;">
          <div style="position:absolute; inset:0; background:linear-gradient(130deg, rgba(255,255,255,.08) 0%, transparent 40%); pointer-events:none; border-radius:18px;"></div>
        </div>
      </div>
    </div>
  </div>
</section>
`);
