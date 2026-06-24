document.getElementById('slides-container').insertAdjacentHTML('beforeend', `
<!-- S6B — BÔNUS / LANDING PAGE -->
<section class="slide w-full min-h-screen relative overflow-hidden flex flex-col bg-white" id="s6b" data-i="9">

  <!-- glows decorativos de fundo -->
  <div class="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full pointer-events-none" style="background:radial-gradient(circle,rgba(29,185,84,.10) 0%,transparent 70%);"></div>
  <div class="absolute bottom-0 left-[5%] w-[320px] h-[320px] rounded-full pointer-events-none" style="background:radial-gradient(circle,rgba(29,185,84,.06) 0%,transparent 70%);"></div>

  <!-- header bar -->
  <div class="absolute top-0 left-0 right-0 h-[72px] flex items-center justify-between px-[34px] z-10 overflow-visible">
    <img src="assets/images/logotipo_branco.png" alt="Habii.tech" style="height:150px;width:auto;display:block;padding-left:0;">
    <span class="text-eyebrow uppercase text-ink-soft">Oferta Exclusiva</span>
  </div>

  <div class="flex-1 grid grid-cols-2 gap-0 pt-20">

    <!-- coluna esquerda -->
    <div class="px-14 py-12 flex flex-col justify-center border-r border-surface-line">
      <div class="text-eyebrow uppercase text-brand-dark mb-[14px]">Bônus de fechamento</div>
      <h2 class="text-h2 text-ink mb-5">O que você ganha<br><em class="text-brand-soft not-italic">fechando agora.</em></h2>
      <p class="text-body text-ink-muted mb-10 max-w-[400px]">Contratos assinados dentro da validade da proposta levam uma <strong class="text-ink-body font-semibold">landing page profissional</strong> para divulgar a mentoria e captar novos alunos — sem custo adicional, no ar em até 30 dias.</p>

      <!-- lista de benefícios -->
      <div class="flex flex-col gap-3 mt-2">
        <div class="flex items-center gap-[14px] px-[18px] py-[14px] bg-brand-bg border border-[#BBF7D0] rounded-[14px]">
          <div class="w-[38px] h-[38px] flex-shrink-0 bg-gradient-to-br from-[#4CAF50] to-[#1B5E20] rounded-[10px] flex items-center justify-center shadow-[0_4px_12px_rgba(27,94,32,.25)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"/></svg>
          </div>
          <div>
            <div class="text-body-sm font-bold text-[#1B5E20]">Captação de novos alunos</div>
            <div class="text-micro text-ink-muted mt-[2px] leading-[1.4]">Apresenta o método e converte visitantes em alunos</div>
          </div>
        </div>
        <div class="flex items-center gap-[14px] px-[18px] py-[14px] bg-brand-bg border border-[#BBF7D0] rounded-[14px]">
          <div class="w-[38px] h-[38px] flex-shrink-0 bg-gradient-to-br from-[#4CAF50] to-[#1B5E20] rounded-[10px] flex items-center justify-center shadow-[0_4px_12px_rgba(27,94,32,.25)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          </div>
          <div>
            <div class="text-body-sm font-bold text-[#1B5E20]">No ar em até 30 dias</div>
            <div class="text-micro text-ink-muted mt-[2px] leading-[1.4]">Presença digital antes mesmo da plataforma ficar pronta</div>
          </div>
        </div>
        <div class="flex items-center gap-[14px] px-[18px] py-[14px] bg-brand-bg border border-[#BBF7D0] rounded-[14px]">
          <div class="w-[38px] h-[38px] flex-shrink-0 bg-gradient-to-br from-[#4CAF50] to-[#1B5E20] rounded-[10px] flex items-center justify-center shadow-[0_4px_12px_rgba(27,94,32,.25)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          </div>
          <div>
            <div class="text-body-sm font-bold text-[#1B5E20]">Sem custo adicional</div>
            <div class="text-micro text-ink-muted mt-[2px] leading-[1.4]">Economia de <strong class="text-brand-dark font-bold">R$ 4.000</strong> no seu investimento</div>
          </div>
        </div>
      </div>
    </div>

    <!-- coluna direita -->
    <div class="h-full flex flex-col gap-3 px-8 py-8" style="background:linear-gradient(160deg,#F0FDF4 0%,#DCFCE7 100%);">

      <!-- topo: só o badge -->
      <div class="flex-shrink-0 flex items-center gap-3">
        <div class="inline-flex items-center gap-[6px] bg-brand text-white text-eyebrow-sm uppercase px-3 py-[5px] rounded-full">
          <span class="relative flex h-[8px] w-[8px]">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-40"></span>
            <span class="relative inline-flex h-[8px] w-[8px] rounded-full bg-white"></span>
          </span>
          Bônus exclusivo · 2026
        </div>
        <span class="text-eyebrow-sm uppercase text-[#158A3E]/60">Landing Page</span>
      </div>

      <!-- mockup landing page (CSS) -->
      <div class="select-none pointer-events-none relative flex-1 flex items-center justify-center" style="max-height:300px;">
        <div class="rounded-[14px] overflow-hidden border border-surface-line shadow-[0_24px_64px_rgba(27,94,32,.18)] w-[82%] bg-white">
          <!-- barra do browser -->
          <div class="flex items-center gap-1.5 px-3 py-[9px] bg-surface-page border-b border-surface-line">
            <div class="w-[8px] h-[8px] rounded-full bg-[#FF5F57]/75"></div>
            <div class="w-[8px] h-[8px] rounded-full bg-[#FFBD2E]/75"></div>
            <div class="w-[8px] h-[8px] rounded-full bg-[#28C840]/75"></div>
            <div class="flex-1 mx-2 bg-surface-line rounded-full h-[14px] flex items-center px-2.5">
              <span style="font-size:7px;color:#8FA398;font-family:monospace;white-space:nowrap;overflow:hidden;">annemarie.com.br</span>
            </div>
          </div>
          <!-- conteúdo da landing -->
          <div style="height:220px;overflow:hidden;background:linear-gradient(165deg,#0C1410 0%,#15281B 100%);position:relative;padding:20px 22px;display:flex;flex-direction:column;">
            <div style="position:absolute;top:-30px;right:-30px;width:140px;height:140px;border-radius:50%;background:radial-gradient(circle,rgba(29,185,84,.22) 0%,transparent 70%);"></div>
            <!-- navbar fake -->
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;">
              <div style="display:flex;align-items:center;gap:6px;">
                <div style="width:14px;height:14px;border-radius:50%;background:#1DB954;"></div>
                <span style="font-size:8px;font-weight:800;color:#fff;letter-spacing:-.01em;">Dra. Anne Marie</span>
              </div>
              <div style="display:flex;gap:9px;">
                <span style="font-size:6.5px;color:rgba(255,255,255,.45);">Método</span>
                <span style="font-size:6.5px;color:rgba(255,255,255,.45);">Mentoria</span>
                <span style="font-size:6.5px;color:rgba(255,255,255,.45);">Contato</span>
              </div>
            </div>
            <!-- hero -->
            <div style="flex:1;display:flex;flex-direction:column;justify-content:center;max-width:78%;">
              <span style="font-size:6px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#1DB954;margin-bottom:8px;">Mentoria clínica</span>
              <span style="font-size:17px;font-weight:900;color:#fff;letter-spacing:-.03em;line-height:1.05;">Transforme sua<br>prática clínica.</span>
              <span style="font-size:7px;color:rgba(255,255,255,.5);line-height:1.5;margin-top:8px;">Aprenda o método da Dra. Anne e atenda com mais segurança e resultado.</span>
              <div style="display:flex;gap:6px;margin-top:13px;align-items:center;">
                <div style="background:#1DB954;color:#fff;font-size:7px;font-weight:800;padding:6px 12px;border-radius:999px;">Quero fazer parte</div>
                <div style="border:1px solid rgba(255,255,255,.25);color:rgba(255,255,255,.7);font-size:7px;font-weight:600;padding:6px 11px;border-radius:999px;">Saiba mais</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- bloco de preço — inline -->
      <div class="flex-shrink-0 px-1">
        <div class="text-eyebrow-sm uppercase text-ink-soft mb-2">Landing Page</div>
        <div class="flex items-baseline gap-3">
          <span class="font-black leading-none tracking-[-0.03em] text-ink-soft line-through" style="font-size:clamp(22px,2.4vw,28px);">R$ 4.000</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#BBF7D0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
          <span class="font-black leading-none tracking-[-0.04em] text-brand" style="font-size:clamp(30px,3.2vw,40px);">GRÁTIS</span>
        </div>
        <div class="text-micro text-ink-soft mt-1.5">incluído no contrato</div>
      </div>

      <!-- rodapé: badges -->
      <div class="flex-shrink-0 flex items-center gap-2">
        <div class="flex items-center gap-1.5 bg-surface-page rounded-full px-3 py-[7px]">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#8FA398" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span class="text-micro text-ink-muted">No ar em <strong class="text-ink font-semibold">30 dias</strong></span>
        </div>
        <div class="flex items-center gap-1.5 bg-[#FFFBEB] rounded-full px-3 py-[7px]">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#D97706" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span class="text-micro text-[#92400E]">Enquanto a proposta for válida</span>
        </div>
      </div>

    </div>
  </div>
</section>
`);
